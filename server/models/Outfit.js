const mongoose = require('mongoose');
const outfitSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    image: {type: String, required: true},
    pricePerDay: {type: Number, required: true},
    isAvailable: {type: Boolean, default: true},
    size: {type: String, required: true},
});

const Outfit = mongoose.model('Outfit', outfitSchema);
module.exports = Outfit;
