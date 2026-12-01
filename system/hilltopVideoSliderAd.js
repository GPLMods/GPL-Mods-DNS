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
        default: '//shameful-farm.com/b.X_VMspdtGblT0xYyW/c_/Peumy9/u/ZHUnlukbPGTWcJ2TOFDXA/4jMQTkM/tvNSzSY/4WMiDyg/xANWwF'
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
    scriptSrc: '//shameful-farm.com/b.X_VMspdtGblT0xYyW/c_/Peumy9/u/ZHUnlukbPGTWcJ2TOFDXA/4jMQTkM/tvNSzSY/4WMiDyg/xANWwF',
    referrerPolicy: 'no-referrer-when-downgrade',
    enabled: true
};
