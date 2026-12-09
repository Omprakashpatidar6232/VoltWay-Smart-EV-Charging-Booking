
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({

    // User's display name
    username: {
        type: String,
        required: true,
        trim: true
    },

    // User's email address
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Password is optional for Firebase/Google users
    password: {
        type: String,
        required: false
    },

    // Firebase UID connects Firebase account to MongoDB user
    firebaseUid: {
        type: String,
        unique: true,
        sparse: true
    }

}, { timestamps: true });


// Hash password only when it is modified
userSchema.pre('save', async function () {

    if (!this.isModified('password') || !this.password) {
        return;
    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);

});


// Compare entered password with stored hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {

    if (!this.password) {
        return false;
    }

    return await bcrypt.compare(enteredPassword, this.password);

};


// Create User model
const User = mongoose.model('User', userSchema);

module.exports = User;
