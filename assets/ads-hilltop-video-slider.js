/**
 * HilltopAds Separate Model: MultiTag Video Slider
 * Zone Script: //shameful-farm.com/bjXRV/sFd.Galz0UYXWOck/gewmC9OusZyUblOkvPUTocJ2-ODDDAW4oM-TfM_t/NazGYm4ZMwDKgVxlNkwq
 */
(function (root) {
    'use strict';

    var AD_MODEL = {
        id: 'hilltopads-multitag-video-slider',
        name: 'HilltopAds MultiTag Video Slider',
        provider: 'HilltopAds',
        format: 'video-slider',
        scriptSrc: '//shameful-farm.com/bjXRV/sFd.Galz0UYXWOck/gewmC9OusZyUblOkvPUTocJ2-ODDDAW4oM-TfM_t/NazGYm4ZMwDKgVxlNkwq',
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

    function mountVideoSlider(customSettings) {
        if (mounted || isCrawler()) return false;
        mounted = true;

        (function (dyjry) {
            var d = document,
                s = d.createElement('script'),
                l = d.currentScript || d.scripts[d.scripts.length - 1];
            s.settings = dyjry || {};
            s.src = "\/\/shameful-farm.com\/bjXRV\/sFd.Galz0UYXWOck\/gewmC9OusZyUblOkvPUTocJ2-ODDDAW4oM-TfM_t\/NazGYm4ZMwDKgVxlNkwq";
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

    root.GplHilltopVideoSliderAd = {
        model: AD_MODEL,
        isMounted: function () { return mounted; },
        mount: mountVideoSlider
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            mountVideoSlider();
        });
    } else {
        mountVideoSlider();
    }
})(window);
