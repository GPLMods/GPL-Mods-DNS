/**
 * HilltopAds Separate Model: Popunder (Popup)
 * Zone Script: //expensive-pollution.com/c.Dv9/6Qbc2/5ll/SXWWQb9oNvzfY-4OMjDngy0ENgS/0-3zNAjcgCw/OmDsQE5B
 * Includes GPLMods modal guard so popunders do not fire over active security/VPN/AdBlock/DevTools overlays.
 */
(function (root) {
    'use strict';

    var AD_MODEL = {
        id: 'hilltopads-popunder-popup',
        name: 'HilltopAds Popunder (Popup)',
        provider: 'HilltopAds',
        format: 'popunder',
        scriptSrc: '//expensive-pollution.com/c.Dv9/6Qbc2/5ll/SXWWQb9oNvzfY-4OMjDngy0ENgS/0-3zNAjcgCw/OmDsQE5B',
        referrerPolicy: 'no-referrer-when-downgrade',
        settings: {}
    };

    var mounted = false;

    function isCrawler() {
        try {
            if (navigator.webdriver) return true;
            var ua = (navigator.userAgent || '').toLowerCase();
            return /bot|crawler|spider|headless|lighthouse|pagespeed|inspection|audit/i.test(ua);
        } catch (e) {
            return false;
        }
    }

    function isBlockingModalOpen() {
        if (window.GplModalCoordinator && typeof window.GplModalCoordinator.isAnyOpen === 'function') {
            if (window.GplModalCoordinator.isAnyOpen()) return true;
        }
        return Boolean(
            document.querySelector('#adblock-modal.show, #vpn-modal-container.show, #debuggerAccessModal.show')
        );
    }

    function installPopunderGuard() {
        if (window.__gplDnsPopunderGuardInstalled) return;
        window.__gplDnsPopunderGuardInstalled = true;

        var origWindowOpen = window.open;
        window.open = function () {
            if (isBlockingModalOpen()) {
                return null;
            }
            return origWindowOpen.apply(window, arguments);
        };
    }

    function mountPopunder(customSettings) {
        if (mounted || isCrawler()) return false;
        mounted = true;
        installPopunderGuard();

        (function (hqez) {
            var d = document,
                s = d.createElement('script'),
                l = d.currentScript || d.scripts[d.scripts.length - 1];
            s.settings = hqez || {};
            s.src = "\/\/expensive-pollution.com\/c.Dv9\/6Qbc2\/5ll\/SXWWQb9oNvzfY-4OMjDngy0ENgS\/0-3zNAjcgCw\/OmDsQE5B";
            s.async = true;
            s.referrerPolicy = 'no-referrer-when-downgrade';
            s.setAttribute('data-ad-model', AD_MODEL.id);
            if (l && l.parentNode) {
                l.parentNode.insertBefore(s, l);
            } else {
                (d.body || d.head || d.documentElement).appendChild(s);
            }
        })(customSettings || AD_MODEL.settings);

        return true;
    }

    root.GplHilltopPopunderAd = {
        model: AD_MODEL,
        isMounted: function () { return mounted; },
        mount: mountPopunder
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            mountPopunder();
        });
    } else {
        mountPopunder();
    }
})(window);
