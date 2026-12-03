const express = require('express')
const router = express.Router()
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')
const verificarToken = require('../middlewares/auth')

// Rutas públicas (consulta)
router.get('/', listarProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: requieren token JWT válido
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
