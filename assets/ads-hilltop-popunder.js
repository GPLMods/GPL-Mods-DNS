/**
 * HilltopAds Separate Model: Popunder (Popup) Guard
 * The Popunder zone script itself is embedded inline directly before </body> per HilltopAds docs.
 * This module enforces the GPLMods modal guard so popunders cannot fire over security/VPN/AdBlock/DevTools modals.
 */
(function (root) {
    'use strict';

    var AD_MODEL = {
        id: 'hilltopads-popunder-popup',
        name: 'HilltopAds Popunder (Popup)',
        provider: 'HilltopAds',
        format: 'popunder',
        scriptSrc: '//expensive-pollution.com/c.Dv9/6Qbc2/5ll/SXWWQb9oNvzfY-4OMjDngy0ENgS/0-3zNAjcgCw/OmDsQE5B',
        referrerPolicy: 'no-referrer-when-downgrade'
    };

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

    installPopunderGuard();
    root.GplHilltopPopunderAd = {
        model: AD_MODEL,
        isBlockingModalOpen: isBlockingModalOpen
    };
})(window);
