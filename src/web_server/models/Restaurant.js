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
    image:       { type: String },
    creatorId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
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
module.exports = mongoose.model('Restaurant', restaurantSchema);