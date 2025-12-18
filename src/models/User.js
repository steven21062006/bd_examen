const mongoose = require('mongoose');

// 1. Esquema de USUARIO (Simple, sin encriptación)
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true } 
});

// 2. Esquema de PERFIL
const ProfileSchema = new mongoose.Schema({
    user_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        unique: true, 
        required: true 
    },
    edad: Number,
    peso: Number,
    altura: Number,
    objetivo: String
});

module.exports = {
    User: mongoose.model('User', UserSchema),
    Profile: mongoose.model('Profile', ProfileSchema)
};