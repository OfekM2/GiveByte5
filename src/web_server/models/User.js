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
});
module.exports = mongoose.model('User', userSchema);