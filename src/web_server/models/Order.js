const mongoose = require('mongoose');
const itemSchema = new mongoose.Schema({
    productId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName:  { type: String },
    quantity:     { type: Number, default: 1 },
    productPrice: { type: Number },
    itemPrice:    { type: Number }
}, { _id: false });
const orderSchema = new mongoose.Schema({
    userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    date:         { type: String },
    items:        [itemSchema],
    totalPrice:   { type: Number, default: 0 }
}, {
    toJSON: {
        virtuals: true,
        transform: function (doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    }
});
module.exports = mongoose.model('Order', orderSchema);