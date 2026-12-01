const mongoose = require('mongoose');

const HilltopPopunderAdSchema = new mongoose.Schema({
    zoneKey: {
        type: String,
        required: true,
        unique: true,
        default: 'hilltopads-popunder-popup'
    },
    provider: {
        type: String,
        default: 'HilltopAds'
    },
    format: {
        type: String,
        default: 'Popunder (Popup)'
    },
    scriptSrc: {
        type: String,
        required: true,
        default: '//expensive-pollution.com/c.Dv9/6Qbc2/5ll/SXWWQb9oNvzfY-4OMjDngy0ENgS/0-3zNAjcgCw/OmDsQE5B'
    },
    referrerPolicy: {
        type: String,
        default: 'no-referrer-when-downgrade'
    },
    enabled: {
        type: Boolean,
        default: true
    },
    respectSecurityModals: {
        type: Boolean,
        default: true
    },
    settings: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
}, { timestamps: true });

const HilltopPopunderAd = mongoose.models.HilltopPopunderAd
    || mongoose.model('HilltopPopunderAd', HilltopPopunderAdSchema);

module.exports = HilltopPopunderAd;
module.exports.DEFAULT_CONFIG = {
    zoneKey: 'hilltopads-popunder-popup',
    provider: 'HilltopAds',
    format: 'Popunder (Popup)',
    scriptSrc: '//expensive-pollution.com/c.Dv9/6Qbc2/5ll/SXWWQb9oNvzfY-4OMjDngy0ENgS/0-3zNAjcgCw/OmDsQE5B',
    referrerPolicy: 'no-referrer-when-downgrade',
    enabled: true,
    respectSecurityModals: true
};
