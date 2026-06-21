const mongoose = require('mongoose');
const restaurantSchema = new mongoose.Schema({
    name:        { type: String, required: true },
    address: {
        x: { type: Number },
        y: { type: Number }
    },
    phoneNumber: { type: String, required: true },
    description: { type: String },
    category:    { type: String },
    rating:      { type: Number },
    deliveryFee: { type: Number, default: 0 },
    image:       { type: String }
});
module.exports = mongoose.model('Restaurant', restaurantSchema);