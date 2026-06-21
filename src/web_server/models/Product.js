const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    name:         { type: String, required: true },
    type:         { type: String, required: true },
    price:        { type: Number, required: true },
    description:  { type: String },
    image:        { type: String }
});
module.exports = mongoose.model('Product', productSchema);