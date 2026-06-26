const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username:    { type: String, required: true, unique: true },
    password:    { type: String, required: true },
    name:        { type: String, required: true },
    phoneNumber: { type: String, required: true },
    email:       { type: String, required: true },
    address: {
        x: { type: Number },
        y: { type: Number }
    },
    image: { type: String },
    role:  { type: String, default: 'customer' }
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
module.exports = mongoose.model('User', userSchema);