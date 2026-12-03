const mongoose = require('mongoose')

// Schema del usuario
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true }, // único, sin mayúsculas ni espacios
    password: { type: String, required: true } // aquí se guarda el hash, nunca la contraseña real
})

module.exports = mongoose.model('Usuario', usuarioSchema)
