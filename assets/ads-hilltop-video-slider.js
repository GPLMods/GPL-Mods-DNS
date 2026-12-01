/**
 * HilltopAds Separate Model: MultiTag Video Slider
 * Zone Script: //shameful-farm.com/b.X_VMspdtGblT0xYyW/c_/Peumy9/u/ZHUnlukbPGTWcJ2TOFDXA/4jMQTkM/tvNSzSY/4WMiDyg/xANWwF
 */
(function (root) {
    'use strict';

    var AD_MODEL = {
        id: 'hilltopads-multitag-video-slider',
        name: 'HilltopAds MultiTag Video Slider',
        provider: 'HilltopAds',
        format: 'video-slider',
        scriptSrc: '//shameful-farm.com/b.X_VMspdtGblT0xYyW/c_/Peumy9/u/ZHUnlukbPGTWcJ2TOFDXA/4jMQTkM/tvNSzSY/4WMiDyg/xANWwF',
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

    function mountVideoSlider(tbfskn) {
        if (mounted || isCrawler()) return false;
        mounted = true;

        (function (tbfsknArg) {
            var d = document,
                s = d.createElement('script'),
                l = d.currentScript || d.scripts[d.scripts.length - 1];
            s.settings = tbfsknArg || {};
            s.src = "\/\/shameful-farm.com\/b.X_VMspdtGblT0xYyW\/c_\/Peumy9\/u\/ZHUnlukbPGTWcJ2TOFDXA\/4jMQTkM\/tvNSzSY\/4WMiDyg\/xANWwF";
            s.async = true;
            s.referrerPolicy = 'no-referrer-when-downgrade';
            s.setAttribute('data-ad-model', AD_MODEL.id);
            if (l && l.parentNode) {
                l.parentNode.insertBefore(s, l);
            } else {
                (d.body || d.head || d.documentElement).appendChild(s);
            }
        })(tbfskn || AD_MODEL.settings);

        return true;
    }

    root.GplHilltopVideoSliderAd = {
        model: AD_MODEL,
        isMounted: function () { return mounted; },
        mount: mountVideoSlider
    };

    // Execute immediately so document.currentScript / tail script insertion behaves identically to inline HilltopAds tag
    mountVideoSlider({});
})(window);
