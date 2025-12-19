const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    about: {
        type: String,
        default: ''
    },
    profile_image: {
        type: String,
        required: true
    },
    isDelete: {
        type: Boolean,
        default: false
    },
    reset_otp: {
        type: String,
        default: ''
    },
    reset_otp_expire: {
        type: Date,
        default: null
    },
    attempt: {
        type: Number,
        default: 0
    },
    attempt_expire: {
        type: Date,
        default: null
    },
    verify_attempt: {
        type: Number,
        default: 0
    },
    verify_attempt_expire: {
        type: Date,
        default: null
    },
    create_at: String,
    update_at: String
});

module.exports = mongoose.models.Users || mongoose.model('Users', userSchema, 'Users');
