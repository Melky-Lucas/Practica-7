const express = require('express')
const router = express.Router()
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Las rutas solo asocian método + ruta con la función del controlador
router.get('/', listarProductos)
router.get('/:id', obtenerProducto)
router.post('/', crearProducto)
router.put('/:id', actualizarProducto)
router.delete('/:id', eliminarProducto)

module.exports = router
