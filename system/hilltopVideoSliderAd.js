const mongoose = require('mongoose');

const HilltopVideoSliderAdSchema = new mongoose.Schema({
    zoneKey: {
        type: String,
        required: true,
        unique: true,
        default: 'hilltopads-multitag-video-slider'
    },
    provider: {
        type: String,
        default: 'HilltopAds'
    },
    format: {
        type: String,
        default: 'MultiTag: Video Slider'
    },
    scriptSrc: {
        type: String,
        required: true,
        default: '//shameful-farm.com/bjXRV/sFd.Galz0UYXWOck/gewmC9OusZyUblOkvPUTocJ2-ODDDAW4oM-TfM_t/NazGYm4ZMwDKgVxlNkwq'
    },
    referrerPolicy: {
        type: String,
        default: 'no-referrer-when-downgrade'
    },
    enabled: {
        type: Boolean,
        default: true
    },
    settings: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
}, { timestamps: true });

const HilltopVideoSliderAd = mongoose.models.HilltopVideoSliderAd
    || mongoose.model('HilltopVideoSliderAd', HilltopVideoSliderAdSchema);

module.exports = HilltopVideoSliderAd;
module.exports.DEFAULT_CONFIG = {
    zoneKey: 'hilltopads-multitag-video-slider',
    provider: 'HilltopAds',
    format: 'MultiTag: Video Slider',
    scriptSrc: '//shameful-farm.com/bjXRV/sFd.Galz0UYXWOck/gewmC9OusZyUblOkvPUTocJ2-ODDDAW4oM-TfM_t/NazGYm4ZMwDKgVxlNkwq',
    referrerPolicy: 'no-referrer-when-downgrade',
    enabled: true
};
