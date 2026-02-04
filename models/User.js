const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    freshdeskDomain: { type: String },
    freshdeskApiKey: { type: String },
    hubspotAccessToken: { type: String }
});
module.exports = mongoose.model('User', UserSchema);