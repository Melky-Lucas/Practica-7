const mongoose = require('mongoose')

// Schema del producto: define los campos y sus validaciones
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 }, // no se permiten precios negativos
    creadoEn: { type: Date, default: Date.now } // fecha de creación
})

module.exports = mongoose.model('Producto', productoSchema)
