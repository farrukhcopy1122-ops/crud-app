const mongoose = require('mongoose');

// CREATING A SCHEMA OBJECT
const userSchema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    } 
}, {
    timestamps: true
});


// CREATE A MODEL
const User = mongoose.model('User', userSchema);
module.exports = User;