/**
 * GPLMods Anti-Revoke DNS Archive & iOS Signer Server
 * Scoped standalone server containing only the required routes and models for GPL-Mods-DNS:
 *  - Static archive hosting (.mobileconfig, .ipa, .wasm, .plist MIME headers)
 *  - CORS configuration (gplmods.freeddns.org & gplmods.webredirect.org)
 *  - /api/ios-store (DNS profiles + certificates)
 *  - /api/check-vpn (vpnapi.io + MongoDB VpnCache, fail-open)
 *  - /api/devtool/log & /api/devtool/verify-key (DevTools telemetry + key check)
 *  - /api/ads/hilltop (HilltopAds Video Slider & Popunder models)
 *  - Native signer / OCSP router (./system/ipaSigner)
 */

if (process.env.NODE_ENV !== 'production') {
    try { require('dotenv').config(); } catch (_) {}
}

const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const mongoose = require('mongoose');
const { Types } = mongoose;

const IosDns = require('./system/iosDns');
const IosCert = require('./system/iosCert');
const VpnCache = require('./system/vpnCache');
const DevtoolLog = require('./system/devtoolLog');
const HilltopVideoSliderAd = require('./system/hilltopVideoSliderAd');
const HilltopPopunderAd = require('./system/hilltopPopunderAd');
const ipaSignerRouter = require('./system/ipaSigner');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', 1);
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '2mb' }));

// CORS
const allowedOrigins = [
    `http://localhost:${PORT}`,
    'http://localhost:3000',
    'https://gplmods.webredirect.org',
    'http://gplmods.webredirect.org',
    'https://gplmods.freeddns.org',
    'http://gplmods.freeddns.org',
    ...(process.env.RENDER_EXTERNAL_URL ? [process.env.RENDER_EXTERNAL_URL] : []),
    ...(process.env.BASE_URL ? [process.env.BASE_URL] : [])
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        try {
            const host = new URL(origin).hostname.toLowerCase();
            if (
                host === 'localhost' ||
                host === '127.0.0.1' ||
                host.endsWith('.onrender.com') ||
                host.endsWith('.webredirect.org') ||
                host.endsWith('.freeddns.org')
            ) {
                return callback(null, true);
            }
        } catch (_) {}
        return callback(null, false);
    },
    credentials: true
}));

// Static files with proper iOS & WASM MIME headers
app.use(express.static(__dirname, {
    setHeaders: (res, filePath) => {
        if (/\.mobileconfig$/i.test(filePath)) {
            res.setHeader('Content-Type', 'application/x-apple-aspen-config');
        } else if (/\.wasm$/i.test(filePath)) {
            res.setHeader('Content-Type', 'application/wasm');
        } else if (/\.plist$/i.test(filePath)) {
            res.setHeader('Content-Type', 'application/xml');
        }
    }
}));

function isDbReady() {
    return mongoose.connection && mongoose.connection.readyState === 1;
}

// Optional MongoDB connection
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || '';
if (mongoUri) {
    mongoose.connect(mongoUri).then(() => {
        console.log('[DB] Connected to MongoDB.');
    }).catch((err) => {
        console.warn('[DB] MongoDB unavailable, running with local fail-safe fallbacks:', err.message);
    });
}

// ===============================
// 1. iOS STORE API (/api/ios-store)
// ===============================
app.options('/api/ios-store', (req, res) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.set('Access-Control-Max-Age', '86400');
    res.status(204).end();
});

app.get('/api/ios-store', async (req, res) => {
    try {
        res.set('Access-Control-Allow-Origin', '*');
        res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
        res.set('Cache-Control', 'no-cache, no-store, must-revalidate');

        if (!isDbReady()) {
            return res.json({ dns: [], certificates: [], source: 'static-archive' });
        }

        const [dnsProfiles, certificates] = await Promise.all([
            IosDns.find().sort({ isRecommended: -1, createdAt: -1 }).lean(),
            IosCert.find().sort({ createdAt: -1 }).lean()
        ]);

        return res.json({ dns: dnsProfiles, certificates });
    } catch (error) {
        console.error('iOS Store API Error:', error);
        return res.status(500).json({ error: 'Server error' });
    }
});

// ===============================
// 2. VPN DETECTION API (/api/check-vpn)
// ===============================
app.get('/api/check-vpn', async (req, res) => {
    try {
        let clientIp = req.headers['x-forwarded-for']
            ? String(req.headers['x-forwarded-for']).split(',')[0].trim()
            : (req.socket.remoteAddress || req.ip || '');

        if (clientIp.startsWith('::ffff:')) {
            clientIp = clientIp.replace('::ffff:', '');
        }
        if (req.query.ip && typeof req.query.ip === 'string') {
            clientIp = req.query.ip.trim();
        }

        const isLocalhost = !clientIp || clientIp === '127.0.0.1' || clientIp === '::1' ||
            clientIp === 'localhost' || clientIp.startsWith('192.168.') || clientIp.startsWith('10.');

        if (isLocalhost && !req.query.ip) {
            return res.json({
                success: true,
                ip: clientIp || '127.0.0.1',
                isVpn: false,
                security: { vpn: false, proxy: false, tor: false, relay: false },
                cached: false,
                note: 'Local/Internal IP address detected'
            });
        }

        if (isDbReady()) {
            const existingCache = await VpnCache.findOneAndUpdate(
                { ip: clientIp },
                { $inc: { visitCount: 1 }, $set: { lastVisitedAt: new Date() } },
                { new: true }
            );
            if (existingCache) {
                return res.json({
                    success: true,
                    ip: existingCache.ip,
                    isVpn: existingCache.isVpn,
                    security: existingCache.security,
                    location: existingCache.location,
                    network: existingCache.network,
                    visitCount: existingCache.visitCount,
                    cached: true
                });
            }
        }

        const apiKey = process.env.VPNAPI_KEY || '58919de8ab5d4a5cbdb0604e31efc9bd';
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        let data = {};
        try {
            const upstream = await fetch(`https://vpnapi.io/api/${encodeURIComponent(clientIp)}?key=${encodeURIComponent(apiKey)}`, {
                signal: controller.signal
            });
            clearTimeout(timer);
            data = await upstream.json();
        } catch (err) {
            clearTimeout(timer);
            throw err;
        }

        const security = data.security || {};
        const isVpn = Boolean(security.vpn || security.proxy || security.tor || security.relay);

        if (isDbReady()) {
            try {
                await new VpnCache({
                    ip: clientIp,
                    isVpn,
                    visitCount: 1,
                    firstSeenAt: new Date(),
                    lastVisitedAt: new Date(),
                    security: {
                        vpn: Boolean(security.vpn),
                        proxy: Boolean(security.proxy),
                        tor: Boolean(security.tor),
                        relay: Boolean(security.relay)
                    },
                    location: data.location || {},
                    network: data.network || {},
                    rawResponse: data
                }).save();
            } catch (_) {}
        }

        return res.json({
            success: true,
            ip: clientIp,
            isVpn,
            security,
            location: data.location || {},
            network: data.network || {},
            cached: false
        });
    } catch (error) {
        return res.json({
            success: true,
            isVpn: false,
            error: 'Fail-open: unable to verify VPN status'
        });
    }
});

// ===============================
// 3. DEVTOOLS PROTECTION TELEMETRY & VERIFICATION
// ===============================
let hourlyKeyState = {
    key: String(Math.floor(10000000000 + Math.random() * 89999999999)),
    expiresAt: Date.now() + 60 * 60 * 1000
};

function getCurrentHourlyKey(forceRotate = false) {
    if (forceRotate || Date.now() >= hourlyKeyState.expiresAt) {
        hourlyKeyState = {
            key: String(Math.floor(10000000000 + Math.random() * 89999999999)),
            expiresAt: Date.now() + 60 * 60 * 1000
        };
    }
    return hourlyKeyState.key;
}

app.post('/api/devtool/log', async (req, res) => {
    try {
        const { triggerType, url, screenDetails } = req.body || {};
        const clientIp = (req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
        const userAgent = req.get('User-Agent') || '';

        let pathOnly = '/';
        if (url) {
            try { pathOnly = new URL(url).pathname; } catch (_) { pathOnly = String(url).slice(0, 100); }
        }

        if (!isDbReady()) {
            return res.json({ success: true, logId: `mem-${Date.now()}` });
        }

        const logEntry = new DevtoolLog({
            ip: clientIp,
            userAgent,
            username: 'Guest',
            url: url || '',
            path: pathOnly,
            triggerType: triggerType || 'devtool-detected',
            status: 'blocked',
            screenDetails: screenDetails || null
        });
        await logEntry.save();
        return res.json({ success: true, logId: logEntry._id });
    } catch (e) {
        return res.status(500).json({ success: false, error: e.message });
    }
});

app.post('/api/devtool/verify-key', async (req, res) => {
    try {
        const { code, logId } = req.body || {};
        if (!code || typeof code !== 'string') {
            return res.status(400).json({ success: false, message: 'Access code required.' });
        }

        const trimmedCode = code.trim();
        const masterB64 = process.env.DEBUGGER_MASTER_KEY || 'T1BBZG1pbkAyMDI2';
        let decodedMaster = 'OPAdmin@2026';
        try { decodedMaster = Buffer.from(masterB64, 'base64').toString('utf8'); } catch (_) {}

        let isMasterMatch = (trimmedCode === masterB64 || trimmedCode === decodedMaster);
        if (!isMasterMatch) {
            try {
                isMasterMatch = Buffer.from(trimmedCode, 'base64').toString('utf8') === decodedMaster;
            } catch (_) {}
        }

        if (isMasterMatch) {
            if (isDbReady() && logId && Types.ObjectId.isValid(logId)) {
                await DevtoolLog.findByIdAndUpdate(logId, {
                    status: 'authorized-by-master-key',
                    accessCodeUsed: 'MASTER_KEY',
                    resolvedAt: new Date()
                });
            }
            return res.json({ success: true, authorizedBy: 'master-key' });
        }

        if (trimmedCode === getCurrentHourlyKey(false)) {
            if (isDbReady() && logId && Types.ObjectId.isValid(logId)) {
                await DevtoolLog.findByIdAndUpdate(logId, {
                    status: 'authorized-by-code',
                    accessCodeUsed: 'HOURLY_KEY',
                    resolvedAt: new Date()
                });
            }
            getCurrentHourlyKey(true);
            return res.json({ success: true, authorizedBy: 'hourly-key', keyRegenerated: true });
        }

        return res.status(401).json({
            success: false,
            message: 'Invalid 10-12 digit debugger access code or master key.'
        });
    } catch (e) {
        return res.status(500).json({ success: false, message: 'Verification error.' });
    }
});

// ===============================
// 4. HILLTOPADS ZONE MODELS API
// ===============================
app.get('/api/ads/hilltop', async (req, res) => {
    try {
        if (!isDbReady()) {
            return res.json({
                success: true,
                videoSlider: HilltopVideoSliderAd.DEFAULT_CONFIG,
                popunder: HilltopPopunderAd.DEFAULT_CONFIG
            });
        }
        const [videoSlider, popunder] = await Promise.all([
            HilltopVideoSliderAd.findOne({ enabled: true }).lean(),
            HilltopPopunderAd.findOne({ enabled: true }).lean()
        ]);
        return res.json({
            success: true,
            videoSlider: videoSlider || HilltopVideoSliderAd.DEFAULT_CONFIG,
            popunder: popunder || HilltopPopunderAd.DEFAULT_CONFIG
        });
    } catch (e) {
        return res.json({
            success: true,
            videoSlider: HilltopVideoSliderAd.DEFAULT_CONFIG,
            popunder: HilltopPopunderAd.DEFAULT_CONFIG
        });
    }
});

// ===============================
// 5. SIGNER & OCSP ROUTER
// ===============================
app.use('/', ipaSignerRouter);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'GPLMods-DNS', dbConnected: isDbReady() });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`[GPLMods-DNS] Server running on http://localhost:${PORT}`);
    });
}

module.exports = app;
