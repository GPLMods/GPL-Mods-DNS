/**
 * GPL Mods Unified Security & Traffic Protections
 * Ported from main GPLMods platform:
 *  1. Modal Coordinator (prevents modal collisions)
 *  2. VPN / Proxy Detector (uses backend /api/check-vpn on Node/Render, fail-safe public check on static hosts)
 *  3. Ad Blocker Detector (uses AdBlockChecker + modal prompt)
 *  4. DevTools & Debugger Protection (bot-immune DisableDevtool + telemetry + access key verification)
 */
(function () {
    'use strict';

    if (window.__GPL_PROTECTIONS_INITIALIZED__) return;
    window.__GPL_PROTECTIONS_INITIALIZED__ = true;

    // ---------------------------------------------------------
    // 1. MODAL COORDINATOR
    // ---------------------------------------------------------
    if (!window.GplModalCoordinator) {
        window.GplModalCoordinator = (function () {
            var activeModal = null;
            var queuedModals = [];

            function showNext() {
                if (activeModal || queuedModals.length === 0) return;
                var nextModal = queuedModals.shift();
                activeModal = nextModal.type;
                nextModal.show();
            }

            return {
                show: function (type, showFn) {
                    queuedModals.push({ type: type, show: showFn });
                    showNext();
                },
                complete: function (type) {
                    if (activeModal === type) {
                        activeModal = null;
                        showNext();
                    }
                },
                isAnyOpen: function () {
                    return Boolean(activeModal) || Boolean(
                        document.querySelector('#adblock-modal.show, #vpn-modal-container.show, #debuggerAccessModal.show')
                    );
                }
            };
        })();
    }

    function ensureProtectionStylesheet() {
        if (document.querySelector('link[data-gpl-protections-css="1"]')) return;
        var existing = Array.prototype.slice.call(document.querySelectorAll('link[rel="stylesheet"]')).some(function (l) {
            return /gpl-protections\.css/i.test(l.getAttribute('href') || '');
        });
        if (existing) return;
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = './assets/gpl-protections.css';
        link.setAttribute('data-gpl-protections-css', '1');
        document.head.appendChild(link);
    }

    function isClientCrawler() {
        try {
            if (navigator.webdriver) return true;
            if (window._phantom || window.__nightmare || window.callPhantom || window.__selenium_evaluate || window.__webdriver_evaluate || window.domAutomation) return true;
            var ua = (navigator.userAgent || '').toLowerCase();
            var botPattern = /bot|crawler|spider|crawling|headless|lighthouse|pagespeed|inspection|audit|google|bing|yahoo|baidu|yandex|duckduck|applebot|slurp|facebook|twitter|discord|whatsapp|telegram|preview|prerender/i;
            if (botPattern.test(ua)) return true;
            if (document.visibilityState === 'prerender') return true;
            if (window.screen && (window.screen.width === 0 || window.screen.height === 0)) return true;
        } catch (e) { }
        return false;
    }

    // ---------------------------------------------------------
    // 2. VPN DETECTION (matches GPLMods main.js + footer.ejs)
    // ---------------------------------------------------------
    function ensureVpnModalDOM() {
        var existing = document.getElementById('vpn-modal-container');
        if (existing) return existing;

        var modal = document.createElement('div');
        modal.id = 'vpn-modal-container';
        modal.className = 'gpl-policy-modal gpl-policy-modal-vpn';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'gpl-vpn-title');

        modal.innerHTML = [
            '<div class="gpl-policy-modal-content">',
            '  <div class="gpl-shield-badge gpl-shield-badge-blue">',
            '    <i class="fa-solid fa-globe"></i>',
            '  </div>',
            '  <h2 id="gpl-vpn-title">VPN Detected!</h2>',
            '  <p>',
            '    It looks like you are using a VPN. It is recommended to disable it, otherwise it will slow down the IPA download and profile speed.<br><br>',
            '    <span style="font-size: 0.88rem; opacity: 0.85;">Otherwise, if the site is blocked in your country, you can continue to use it.</span>',
            '  </p>',
            '  <button type="button" id="understoodVpnBtn" class="gpl-policy-cta-btn">Understood!</button>',
            '</div>'
        ].join('');

        document.body.appendChild(modal);
        return modal;
    }

    async function checkVpnStatus() {
        var host = (window.location.hostname || '').toLowerCase();
        var hasLocalBackend = (
            host === 'localhost' ||
            host === '127.0.0.1' ||
            host === 'gplmods.webredirect.org' ||
            host.endsWith('.webredirect.org') ||
            host.endsWith('.onrender.com')
        );

        if (hasLocalBackend && window.location.protocol !== 'file:') {
            try {
                var apiRes = await fetch('/api/check-vpn', { cache: 'no-store' });
                if (apiRes.ok) {
                    var apiData = await apiRes.json();
                    if (apiData && apiData.success) {
                        return { isVpn: Boolean(apiData.isVpn), source: 'gplmods-api' };
                    }
                }
            } catch (e) { }
        }

        // Static-host fail-safe fallback (e.g. GitHub Pages gplmods.freeddns.org)
        try {
            var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            var timer = controller ? setTimeout(function () { controller.abort(); }, 6000) : null;
            var fallbackRes = await fetch('https://freeipapi.com/api/json', {
                method: 'GET',
                signal: controller ? controller.signal : undefined
            });
            if (timer) clearTimeout(timer);
            if (fallbackRes.ok) {
                var fallbackData = await fallbackRes.json();
                return {
                    isVpn: Boolean(fallbackData && fallbackData.isProxy === true),
                    source: 'freeipapi'
                };
            }
        } catch (err) { }

        return { isVpn: false, source: 'fail-open' };
    }

    async function initializeVpnDetector() {
        if (isClientCrawler()) return;
        try {
            if (localStorage.getItem('gplmods_vpn_dismissed') === 'true') {
                return;
            }
        } catch (e) { }

        var vpnModal = ensureVpnModalDOM();
        var understoodBtn = document.getElementById('understoodVpnBtn');

        if (understoodBtn && !understoodBtn.dataset.gplBound) {
            understoodBtn.dataset.gplBound = '1';
            understoodBtn.addEventListener('click', function () {
                try {
                    localStorage.setItem('gplmods_vpn_dismissed', 'true');
                } catch (e) { }
                vpnModal.classList.remove('show');
                vpnModal.style.display = 'none';
                document.body.style.overflow = '';
                window.GplModalCoordinator.complete('vpn');
            });
        }

        try {
            var checkPromise = checkVpnStatus();
            window.GplVpnCheckPromise = checkPromise;
            var status = await checkPromise;
            if (status && status.isVpn) {
                window.GplModalCoordinator.show('vpn', function () {
                    vpnModal.style.display = 'flex';
                    setTimeout(function () { vpnModal.classList.add('show'); }, 10);
                    document.body.style.overflow = 'hidden';
                });
            }
        } catch (err) {
            console.warn('[GPL Protections] VPN check skipped:', err);
        }
    }

    // ---------------------------------------------------------
    // 3. AD BLOCKER DETECTION (matches GPLMods footer.ejs)
    // ---------------------------------------------------------
    function ensureAdblockModalDOM() {
        var existing = document.getElementById('adblock-modal');
        if (existing) return existing;

        var modal = document.createElement('div');
        modal.id = 'adblock-modal';
        modal.className = 'gpl-policy-modal gpl-policy-modal-adblock';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'gpl-adblock-title');

        modal.innerHTML = [
            '<div class="gpl-policy-modal-content">',
            '  <div class="gpl-shield-badge gpl-shield-badge-red">',
            '    <i class="fa-solid fa-shield-halved"></i>',
            '  </div>',
            '  <h2 id="gpl-adblock-title">Ad Blocker Detected</h2>',
            '  <p>',
            '    It looks like an ad blocker or privacy shield is enabled. This can include a browser extension, an ad-blocking DNS service such as AdGuard DNS, or another privacy filter.',
            '  </p>',
            '  <p style="margin-bottom: 24px;">',
            '    Please allow ads for GPL Mods, disable the ad-blocking DNS or privacy filter for this domain, or ',
            '    <a href="https://gplmods.webredirect.org/membership" target="_blank" rel="noopener noreferrer">upgrade to Premium</a> for an ad-free experience.',
            '  </p>',
            '  <button type="button" id="close-adblock-modal" class="gpl-policy-cta-btn">I have disabled my Ad Blocker</button>',
            '</div>'
        ].join('');

        document.body.appendChild(modal);
        return modal;
    }

    function loadAdBlockCheckerScript() {
        return new Promise(function (resolve) {
            if (window.AdBlockChecker && typeof window.AdBlockChecker.checkAdBlock === 'function') {
                return resolve(window.AdBlockChecker);
            }
            var s = document.createElement('script');
            s.src = './assets/adblock-checker.min.js';
            s.async = true;
            s.onload = function () { resolve(window.AdBlockChecker || null); };
            s.onerror = function () { resolve(null); };
            document.head.appendChild(s);
        });
    }

    function runDomBaitAdblockCheck() {
        return new Promise(function (resolve) {
            try {
                var bait = document.createElement('div');
                bait.className = 'pub_300x250 pub_300x250m pub_728x90 text-ad textAd text_ad text_ads text-ads ad-banner adsbox';
                bait.setAttribute('style', 'width:1px!important;height:1px!important;position:absolute!important;left:-9999px!important;top:-9999px!important;pointer-events:none!important;');
                bait.innerHTML = '&nbsp;';
                document.body.appendChild(bait);
                setTimeout(function () {
                    var blocked = false;
                    try {
                        var cs = window.getComputedStyle(bait);
                        if (
                            bait.offsetParent === null ||
                            bait.offsetHeight === 0 ||
                            bait.offsetLeft === 0 ||
                            bait.offsetWidth === 0 ||
                            (cs && (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0'))
                        ) {
                            blocked = true;
                        }
                    } catch (e) { }
                    if (bait.parentNode) bait.parentNode.removeChild(bait);
                    resolve(blocked);
                }, 80);
            } catch (e) {
                resolve(false);
            }
        });
    }

    async function checkUserAdblockStatus() {
        if (isClientCrawler()) return;
        var abModal = ensureAdblockModalDOM();
        var closeBtn = document.getElementById('close-adblock-modal');

        if (closeBtn && !closeBtn.dataset.gplBound) {
            closeBtn.dataset.gplBound = '1';
            closeBtn.addEventListener('click', function () {
                abModal.classList.remove('show');
                abModal.style.display = 'none';
                document.body.style.overflow = '';
                window.GplModalCoordinator.complete('adblock');
            });
        }

        try {
            if (window.GplVpnCheckPromise) {
                await window.GplVpnCheckPromise;
            }

            var checker = await loadAdBlockCheckerScript();
            var isEnabled = false;
            if (checker && typeof checker.checkAdBlock === 'function') {
                isEnabled = await checker.checkAdBlock();
            }
            if (!isEnabled) {
                isEnabled = await runDomBaitAdblockCheck();
            }

            if (isEnabled) {
                window.GplModalCoordinator.show('adblock', function () {
                    abModal.style.display = 'flex';
                    setTimeout(function () { abModal.classList.add('show'); }, 10);
                    document.body.style.overflow = 'hidden';
                });
            }
        } catch (err) {
            console.warn('[GPL Protections] AdBlock checker error:', err);
        }
    }

    // ---------------------------------------------------------
    // 4. DEVTOOLS PROTECTION (matches GPLMods header.ejs)
    // ---------------------------------------------------------
    function initDevtoolsProtection() {
        if (sessionStorage.getItem('gpl_devtool_authorized') === 'true' || isClientCrawler()) {
            return;
        }

        var currentLogId = null;
        var isModalOpen = false;
        var MASTER_SHA256 = '0dc7d5ca1da604708b267d5518f3b754a7593e1d5415511d3d80f1a0de92ec7e';

        async function sha256Hex(str) {
            if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
                var buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
                return Array.prototype.map.call(new Uint8Array(buf), function (b) {
                    return b.toString(16).padStart(2, '0');
                }).join('');
            }
            return '';
        }

        function ensureDebuggerModalDOM() {
            var existing = document.getElementById('debuggerAccessModal');
            if (existing) return existing;

            var modal = document.createElement('div');
            modal.id = 'debuggerAccessModal';
            modal.className = 'gpl-debugger-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('data-nosnippet', 'true');
            modal.setAttribute('aria-hidden', 'true');

            modal.innerHTML = [
                '<div class="gpl-debugger-card">',
                '  <button type="button" id="btnCopyDebuggerLog" class="btn-debugger-copy" onclick="copyDebuggerTelemetryLog()" title="Copy Debug Incident Telemetry">',
                '    <i class="fas fa-copy"></i> <span>Copy Log</span>',
                '  </button>',
                '  <div class="gpl-debugger-icon"><i class="fas fa-shield-alt"></i></div>',
                '  <h2>Debugger Access Restricted</h2>',
                '  <p>Developer tools inspection has been detected. Enter your <strong>10–12 digit access code</strong> or <strong>Master Key</strong> to unlock developer mode.</p>',
                '  <div class="gpl-debugger-input-wrap">',
                '    <input type="text" id="debuggerAccessCodeInput" class="gpl-debugger-input" placeholder="Enter Access Code / Master Key" autocomplete="off" maxlength="25">',
                '  </div>',
                '  <div id="debuggerModalError" class="gpl-debugger-error"></div>',
                '  <div class="gpl-debugger-actions">',
                '    <button type="button" class="btn-debugger-back" onclick="handleDebuggerExit()"><i class="fas fa-arrow-left"></i> Leave Page</button>',
                '    <button type="button" class="btn-debugger-verify" id="btnSubmitDebuggerCode" onclick="submitDebuggerCode()"><i class="fas fa-key"></i> Unlock Debugger</button>',
                '  </div>',
                '</div>'
            ].join('');

            document.body.appendChild(modal);
            return modal;
        }

        window.copyDebuggerTelemetryLog = function () {
            var btn = document.getElementById('btnCopyDebuggerLog');
            var telemetry = [
                '=== GPLMODS GLOBAL DEBUGGER TELEMETRY ===',
                'Incident ID: ' + (currentLogId || 'DBG-' + Date.now()),
                'Timestamp: ' + new Date().toISOString(),
                'Page URL: ' + window.location.href,
                'User Agent: ' + navigator.userAgent,
                'Screen Resolution: ' + window.screen.width + 'x' + window.screen.height + ' (Viewport: ' + window.innerWidth + 'x' + window.innerHeight + ')',
                'Platform: ' + navigator.platform,
                'Connection: ' + (navigator.connection ? (navigator.connection.effectiveType || navigator.connection.type || 'online') : 'online'),
                'Event Trigger: DevTools inspection detected'
            ].join('\n');

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(telemetry).then(function () {
                    if (btn) {
                        var orig = btn.innerHTML;
                        btn.innerHTML = '<i class="fas fa-check" style="color: #4CAF50;"></i> <span>Copied!</span>';
                        btn.style.borderColor = '#4CAF50';
                        setTimeout(function () {
                            btn.innerHTML = orig;
                            btn.style.borderColor = 'rgba(255,255,255,0.16)';
                        }, 2000);
                    }
                }).catch(function () {
                    window.prompt('Copy Debugger Telemetry Log:', telemetry);
                });
            } else {
                window.prompt('Copy Debugger Telemetry Log:', telemetry);
            }
        };

        function clearBrowserConsole() {
            try { console.clear(); } catch (e) { }
        }

        function unlockDebuggerSession() {
            sessionStorage.setItem('gpl_devtool_authorized', 'true');
            clearBrowserConsole();

            var modal = document.getElementById('debuggerAccessModal');
            if (modal) {
                modal.classList.remove('show');
                modal.setAttribute('aria-hidden', 'true');
            }
            isModalOpen = false;
            document.body.style.overflow = '';

            if (window.DisableDevtool && typeof window.DisableDevtool.stop === 'function') {
                window.DisableDevtool.stop();
            }
        }

        function triggerDevtoolBlock(triggerType) {
            if (sessionStorage.getItem('gpl_devtool_authorized') === 'true' || isClientCrawler()) {
                return;
            }

            clearBrowserConsole();

            var modal = ensureDebuggerModalDOM();
            if (modal && !isModalOpen) {
                isModalOpen = true;
                modal.setAttribute('aria-hidden', 'false');
                modal.classList.add('show');
                var input = document.getElementById('debuggerAccessCodeInput');
                if (input) {
                    input.value = '';
                    setTimeout(function () { input.focus(); }, 100);
                }
            }

            if (!currentLogId && window.location.protocol !== 'file:') {
                var host = (window.location.hostname || '').toLowerCase();
                var hasServer = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.webredirect.org') || host.endsWith('.onrender.com');
                if (hasServer) {
                    fetch('/api/devtool/log', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            triggerType: triggerType || 'devtools-opened',
                            url: window.location.href,
                            screenDetails: {
                                width: window.screen ? window.screen.width : null,
                                height: window.screen ? window.screen.height : null,
                                innerWidth: window.innerWidth,
                                innerHeight: window.innerHeight
                            }
                        })
                    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
                        if (data && data.logId) {
                            currentLogId = data.logId;
                        }
                    }).catch(function () { });
                }
            }
        }

        window.handleDebuggerExit = function () {
            if (typeof window.smartGoBack === 'function') {
                window.smartGoBack('./index.html');
            } else if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = './index.html';
            }
        };

        window.submitDebuggerCode = async function () {
            var input = document.getElementById('debuggerAccessCodeInput');
            var errEl = document.getElementById('debuggerModalError');
            var btn = document.getElementById('btnSubmitDebuggerCode');
            if (!input || !errEl || !btn) return;

            var code = (input.value || '').trim();
            if (!code) {
                errEl.textContent = 'Please enter an access code or master key.';
                errEl.style.display = 'block';
                input.focus();
                return;
            }

            errEl.style.display = 'none';
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';

            var verified = false;
            var errorMessage = 'Invalid 10–12 digit code or master key. Attempt logged.';

            try {
                var host = (window.location.hostname || '').toLowerCase();
                var hasServer = window.location.protocol !== 'file:' && (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.webredirect.org') || host.endsWith('.onrender.com'));
                if (hasServer) {
                    var res = await fetch('/api/devtool/verify-key', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ code: code, logId: currentLogId })
                    });
                    if (res.ok) {
                        var data = await res.json();
                        if (data && data.success) verified = true;
                    } else if (res.status === 401) {
                        var denyData = await res.json().catch(function () { return {}; });
                        errorMessage = denyData.message || errorMessage;
                    }
                }
            } catch (e) { }

            // Static hosting fallback (GitHub Pages / offline PWA)
            if (!verified) {
                try {
                    var digest = await sha256Hex(code);
                    if (digest && digest === MASTER_SHA256) {
                        verified = true;
                    } else {
                        try {
                            var decoded = atob(code);
                            var decodedDigest = await sha256Hex(decoded);
                            if (decodedDigest && decodedDigest === MASTER_SHA256) verified = true;
                        } catch (b64Err) { }
                    }
                } catch (hErr) { }
            }

            if (verified) {
                unlockDebuggerSession();
            } else {
                clearBrowserConsole();
                errEl.textContent = errorMessage;
                errEl.style.display = 'block';
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-key"></i> Unlock Debugger';
                input.value = '';
                input.focus();
            }
        };

        document.addEventListener('keydown', function (e) {
            if (isModalOpen && e.key === 'Enter') {
                window.submitDebuggerCode();
            }
        });

        function attachDisableDevtool() {
            if (sessionStorage.getItem('gpl_devtool_authorized') === 'true' || isClientCrawler()) {
                return;
            }

            // Desktop sessions only (touch-only mobile iOS/iPadOS sessions are skipped just like GPLMods)
            if (!('ontouchstart' in window && window.innerWidth < 768)) {
                var startEngine = function () {
                    if (window.DisableDevtool) {
                        try {
                            window.DisableDevtool({
                                ondevtoolopen: function (type) {
                                    triggerDevtoolBlock(type);
                                },
                                ignore: ['resize', 'zoom'],
                                disableMenu: false,
                                disableCopy: false,
                                disableSelect: false,
                                interval: 500
                            });
                        } catch (e) { }
                    }
                };

                if (window.DisableDevtool) {
                    startEngine();
                } else {
                    var ddScript = document.createElement('script');
                    ddScript.src = 'https://cdn.jsdelivr.net/npm/disable-devtool';
                    ddScript.async = true;
                    ddScript.onload = startEngine;
                    ddScript.onerror = function () { };
                    document.head.appendChild(ddScript);
                }
            }

            window.addEventListener('keydown', function (e) {
                if (sessionStorage.getItem('gpl_devtool_authorized') === 'true' || isClientCrawler()) return;
                if (
                    e.key === 'F12' ||
                    (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
                    (e.metaKey && e.altKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
                    (e.ctrlKey && (e.key === 'U' || e.key === 'u'))
                ) {
                    e.preventDefault();
                    triggerDevtoolBlock('keyboard-shortcut');
                }
            }, true);
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', attachDisableDevtool);
        } else {
            attachDisableDevtool();
        }
    }

    // ---------------------------------------------------------
    // 5. BOOTSTRAP
    // ---------------------------------------------------------
    ensureProtectionStylesheet();
    initDevtoolsProtection();

    window.addEventListener('DOMContentLoaded', function () {
        initializeVpnDetector();
    });

    window.addEventListener('load', function () {
        checkUserAdblockStatus();
    });
})();
