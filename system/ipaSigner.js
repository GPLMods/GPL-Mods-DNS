const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { execFile } = require('child_process');
const AdmZip = require('adm-zip');
const multer = require('multer');

const router = express.Router();

const ROOT_DIR = path.resolve(__dirname, '..');
const CERTS_DIR = path.join(ROOT_DIR, 'certs');
const IPAS_DIR = path.join(ROOT_DIR, 'ipas');
const WORK_DIR = path.join(ROOT_DIR, 'tmp', 'ipa-signer');
const SIGNED_DIR = path.join(WORK_DIR, 'signed');
const ZSIGN_BIN = process.env.ZSIGN_BIN || 'zsign';

fs.mkdirSync(WORK_DIR, { recursive: true });
fs.mkdirSync(SIGNED_DIR, { recursive: true });

const upload = multer({
    dest: path.join(WORK_DIR, 'uploads'),
    limits: { fileSize: 250 * 1024 * 1024 }
});

/**
 * Safely resolves a relative path inside an allowed base directory to prevent traversal.
 */
function resolveInside(baseDir, relPath) {
    const cleaned = String(relPath || '').replace(/^\.\//, '');
    const target = path.resolve(baseDir, cleaned);
    if (!target.startsWith(baseDir + path.sep) && target !== baseDir) {
        return null;
    }
    return target;
}

/**
 * Extracts team name and expiration date from a .mobileprovision buffer.
 */
function parseMobileProvision(buf) {
    const text = buf.toString('utf8');
    const start = text.indexOf('<?xml');
    const end = text.indexOf('</plist>');
    if (start === -1 || end === -1) return {};
    const xml = text.slice(start, end + 8);
    const teamMatch = xml.match(/<key>TeamName<\/key>\s*<string>([^<]+)<\/string>/);
    const expMatch = xml.match(/<key>ExpirationDate<\/key>\s*<date>([^<]+)<\/date>/);
    const nameMatch = xml.match(/<key>Name<\/key>\s*<string>([^<]+)<\/string>/);
    return {
        teamName: teamMatch ? teamMatch[1] : '',
        expirationDate: expMatch ? expMatch[1] : '',
        profileName: nameMatch ? nameMatch[1] : ''
    };
}

/**
 * Extracts .p12, .mobileprovision, and password from a certificate .zip archive.
 */
function extractCertZip(zipPath, destDir) {
    const zip = new AdmZip(zipPath);
    const entries = zip.getEntries();
    let p12Path = null;
    let mpPath = null;
    let password = '';

    for (const entry of entries) {
        if (entry.isDirectory || entry.entryName.includes('__MACOSX') || entry.name.startsWith('.')) {
            continue;
        }
        const lower = entry.name.toLowerCase();
        if (lower.endsWith('.p12') && !p12Path) {
            p12Path = path.join(destDir, 'cert.p12');
            fs.writeFileSync(p12Path, entry.getData());
        } else if (lower.endsWith('.mobileprovision') && !mpPath) {
            mpPath = path.join(destDir, 'profile.mobileprovision');
            fs.writeFileSync(mpPath, entry.getData());
        } else if (lower.endsWith('.txt') && !password) {
            const raw = entry.getData().toString('utf8');
            for (const line of raw.split(/\r?\n/)) {
                if (line.includes(':') || line.includes('：')) {
                    const cand = line.split(/[:：]/, 2)[1].trim();
                    if (cand && !cand.includes('http')) {
                        password = cand;
                        break;
                    }
                } else if (line.trim() && !line.includes('http')) {
                    password = line.trim();
                    break;
                }
            }
        }
    }

    if (!p12Path || !mpPath) {
        throw new Error('Certificate archive is missing .p12 or .mobileprovision');
    }
    return { p12Path, mpPath, password };
}

function escapeXml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function readIpaMetadata(ipaPath) {
    const zip = new AdmZip(ipaPath);
    for (const entry of zip.getEntries()) {
        if (/^Payload\/[^/]+\.app\/Info\.plist$/.test(entry.entryName)) {
            const txt = entry.getData().toString('utf8');
            const bid = (txt.match(/<key>CFBundleIdentifier<\/key>\s*<string>([^<]+)<\/string>/) || [])[1] || 'com.gplmods.app';
            const ver = (txt.match(/<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/) || [])[1] || '1.0';
            const name = (txt.match(/<key>CFBundleDisplayName<\/key>\s*<string>([^<]+)<\/string>/) ||
                          txt.match(/<key>CFBundleName<\/key>\s*<string>([^<]+)<\/string>/) || [])[1] || 'GPL Signed App';
            return { bundleId: bid, version: ver, appName: name };
        }
    }
    return { bundleId: 'com.gplmods.app', version: '1.0', appName: 'GPL Signed App' };
}

router.get('/api/signer/certs', (req, res) => {
    try {
        const list = [];
        for (const group of ['applejr', 'osign', 'nhutgg']) {
            const dir = path.join(CERTS_DIR, group);
            if (!fs.existsSync(dir)) continue;
            for (const file of fs.readdirSync(dir)) {
                if (!file.endsWith('.zip')) continue;
                const full = path.join(dir, file);
                try {
                    const zip = new AdmZip(full);
                    const mpEntry = zip.getEntries().find(e => e.name.endsWith('.mobileprovision') && !e.entryName.includes('__MACOSX'));
                    const meta = mpEntry ? parseMobileProvision(mpEntry.getData()) : {};
                    list.push({
                        id: `${group}/${file}`,
                        source: group,
                        fileName: file,
                        teamName: meta.teamName || file.replace(/\.zip$/, ''),
                        expirationDate: meta.expirationDate || ''
                    });
                } catch (_) {}
            }
        }
        res.json({ success: true, certs: list });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

router.post(
    '/api/signer/sign',
    upload.fields([
        { name: 'ipa_file', maxCount: 1 },
        { name: 'p12_file', maxCount: 1 },
        { name: 'mobileprovision_file', maxCount: 1 }
    ]),
    async (req, res) => {
        const jobId = crypto.randomBytes(8).toString('hex');
        const jobDir = path.join(WORK_DIR, `job-${jobId}`);
        fs.mkdirSync(jobDir, { recursive: true });

        try {
            let inputIpaPath = null;
            if (req.files && req.files.ipa_file && req.files.ipa_file[0]) {
                inputIpaPath = req.files.ipa_file[0].path;
            } else if (req.body.builtInIpa) {
                const candidate = resolveInside(IPAS_DIR, path.basename(req.body.builtInIpa));
                if (!candidate || !fs.existsSync(candidate)) {
                    return res.status(400).json({ success: false, error: 'Selected built-in IPA not found.' });
                }
                inputIpaPath = candidate;
            } else {
                return res.status(400).json({ success: false, error: 'No IPA file provided.' });
            }

            let p12Path = null;
            let mpPath = null;
            let p12Password = req.body.p12Password || '';
            let certName = 'Custom Certificate';

            if (req.files && req.files.p12_file && req.files.mobileprovision_file) {
                p12Path = req.files.p12_file[0].path;
                mpPath = req.files.mobileprovision_file[0].path;
            } else if (req.body.serverCert) {
                const rel = String(req.body.serverCert).replace(/^\.\/certs\//, '');
                const certZipPath = resolveInside(CERTS_DIR, rel);
                if (!certZipPath || !fs.existsSync(certZipPath)) {
                    return res.status(400).json({ success: false, error: 'Selected certificate archive not found.' });
                }
                const extracted = extractCertZip(certZipPath, jobDir);
                p12Path = extracted.p12Path;
                mpPath = extracted.mpPath;
                if (!p12Password) p12Password = extracted.password;
                const mpMeta = parseMobileProvision(fs.readFileSync(mpPath));
                certName = mpMeta.teamName || path.basename(certZipPath, '.zip');
            } else {
                return res.status(400).json({ success: false, error: 'No certificate selected or uploaded.' });
            }

            const outIpaPath = path.join(SIGNED_DIR, `${jobId}.ipa`);
            const args = ['-k', p12Path, '-m', mpPath, '-p', p12Password, '-o', outIpaPath, '-z', '9'];
            if (req.body.bundleId) args.push('-b', String(req.body.bundleId).trim());
            if (req.body.appName) args.push('-n', String(req.body.appName).trim());
            args.push(inputIpaPath);

            await new Promise((resolve, reject) => {
                execFile(ZSIGN_BIN, args, { timeout: 180000 }, (err, stdout, stderr) => {
                    if (err) return reject(new Error(stderr || stdout || err.message));
                    resolve();
                });
            });

            const meta = readIpaMetadata(outIpaPath);
            if (req.body.bundleId) meta.bundleId = String(req.body.bundleId).trim();
            if (req.body.appName) meta.appName = String(req.body.appName).trim();

            fs.writeFileSync(path.join(SIGNED_DIR, `${jobId}.json`), JSON.stringify(meta));

            const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
            const baseUrl = `${proto}://${req.get('host')}`;
            const downloadUrl = `${baseUrl}/api/signer/download/${jobId}.ipa`;
            const plistUrl = `${baseUrl}/ota/${jobId}.plist`;
            const installUrl = `itms-services://?action=download-manifest&url=${encodeURIComponent(plistUrl)}`;

            res.json({
                success: true,
                id: jobId,
                certName,
                downloadUrl,
                plistUrl,
                installUrl
            });
        } catch (err) {
            res.status(500).json({ success: false, error: err.message });
        } finally {
            fs.rm(jobDir, { recursive: true, force: true }, () => {});
            if (req.files) {
                Object.values(req.files).flat().forEach(f => fs.rm(f.path, { force: true }, () => {}));
            }
        }
    }
);

router.get('/api/signer/download/:id.ipa', (req, res) => {
    const id = String(req.params.id || '').replace(/[^a-f0-9]/gi, '');
    const filePath = path.join(SIGNED_DIR, `${id}.ipa`);
    if (!fs.existsSync(filePath)) return res.status(404).send('Signed IPA not found.');
    res.download(filePath, `gplmods-${id}.ipa`);
});

router.get('/ota/:id.plist', (req, res) => {
    const id = String(req.params.id || '').replace(/[^a-f0-9]/gi, '');
    const metaPath = path.join(SIGNED_DIR, `${id}.json`);
    if (!fs.existsSync(metaPath)) return res.status(404).send('Manifest not found.');
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const baseUrl = `${proto}://${req.get('host')}`;
    const ipaUrl = `${baseUrl}/api/signer/download/${id}.ipa`;

    const plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>items</key>
  <array>
    <dict>
      <key>assets</key>
      <array>
        <dict>
          <key>kind</key>
          <string>software-package</string>
          <key>url</key>
          <string>${escapeXml(ipaUrl)}</string>
        </dict>
        <dict>
          <key>kind</key>
          <string>display-image</string>
          <key>url</key>
          <string>${escapeXml(baseUrl + '/favicon.png')}</string>
        </dict>
      </array>
      <key>metadata</key>
      <dict>
        <key>bundle-identifier</key>
        <string>${escapeXml(meta.bundleId)}</string>
        <key>bundle-version</key>
        <string>${escapeXml(meta.version)}</string>
        <key>kind</key>
        <string>software</string>
        <key>title</key>
        <string>${escapeXml(meta.appName)}</string>
      </dict>
    </dict>
  </array>
</dict>
</plist>`;

    res.set('Content-Type', 'application/xml');
    res.send(plist);
});

router.post('/api/signer/check-ocsp', express.json({ limit: '512kb' }), async (req, res) => {
    const jobId = crypto.randomBytes(6).toString('hex');
    const jobDir = path.join(WORK_DIR, `ocsp-${jobId}`);
    fs.mkdirSync(jobDir, { recursive: true });
    try {
        const certPem = String(req.body?.certPem || '').trim();
        let issuerPem = String(req.body?.issuerPem || '').trim();
        if (!certPem.includes('BEGIN CERTIFICATE')) {
            return res.status(400).json({ success: false, error: 'Valid leaf certPem required.' });
        }
        const certPath = path.join(jobDir, 'leaf.pem');
        fs.writeFileSync(certPath, certPem);

        const ocspUrl = await new Promise((resolve, reject) => {
            execFile('openssl', ['x509', '-in', certPath, '-noout', '-ocsp_uri'], { timeout: 10000 }, (err, stdout, stderr) => {
                if (err) return reject(new Error(stderr || err.message));
                resolve(stdout.trim().split(/\r?\n/)[0] || '');
            });
        });
        if (!ocspUrl) {
            return res.json({ success: true, status: 'skipped', reason: 'Certificate has no OCSP URL.' });
        }

        if (!issuerPem) {
            // Try AIA CA Issuers URL from certificate
            const aiaUrl = await new Promise((resolve) => {
                execFile('openssl', ['x509', '-in', certPath, '-noout', '-text'], { timeout: 10000 }, (err, stdout) => {
                    if (err) return resolve('');
                    const m = stdout.match(/CA Issuers - URI:(https?:\/\/\S+)/i);
                    resolve(m ? m[1] : '');
                });
            });
            if (aiaUrl) {
                const resp = await fetch(aiaUrl);
                if (resp.ok) {
                    const derBuf = Buffer.from(await resp.arrayBuffer());
                    const derPath = path.join(jobDir, 'issuer.cer');
                    fs.writeFileSync(derPath, derBuf);
                    issuerPem = await new Promise((resolve, reject) => {
                        execFile('openssl', ['x509', '-inform', 'DER', '-in', derPath, '-outform', 'PEM'], (err, stdout) => {
                            if (err) return resolve(derBuf.toString('utf8'));
                            resolve(stdout);
                        });
                    });
                }
            }
        }
        if (!issuerPem.includes('BEGIN CERTIFICATE')) {
            return res.json({ success: true, status: 'skipped', ocspUrl, reason: 'Issuer CA certificate unavailable.' });
        }

        const issuerPath = path.join(jobDir, 'issuer.pem');
        fs.writeFileSync(issuerPath, issuerPem);

        const ocspOut = await new Promise((resolve) => {
            execFile('openssl', ['ocsp', '-issuer', issuerPath, '-cert', certPath, '-url', ocspUrl, '-noverify', '-resp_text'], { timeout: 12000 }, (err, stdout, stderr) => {
                resolve([stdout, stderr].filter(Boolean).join('\n'));
            });
        });

        let status = 'unknown';
        if (/:\s*good\b/i.test(ocspOut)) status = 'good';
        else if (/:\s*revoked\b/i.test(ocspOut)) status = 'revoked';
        const revMatch = ocspOut.match(/Revocation Time:\s*([^\r\n]+)/i);

        res.json({
            success: true,
            status,
            ocspUrl,
            revocationTime: revMatch ? revMatch[1].trim() : null,
            raw: ocspOut
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    } finally {
        fs.rm(jobDir, { recursive: true, force: true }, () => {});
    }
});

module.exports = router;
