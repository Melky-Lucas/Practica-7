// Cargar variables de entorno desde el archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')
const app = express()

// Conexión a MongoDB (la URI viene del archivo .env, no del código)
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((error) => console.error('Error al conectar a MongoDB:', error.message))

app.use(express.json())

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const listaProductos = await Producto.find().sort({ creadoEn: -1 }) // más reciente primero
        res.json(listaProductos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // CastError: el id no tiene un formato válido de MongoDB
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


// ============================================================
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        // MongoDB genera el _id automáticamente
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: parseFloat(precio)
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Errores de validación del schema (por ejemplo, precio negativo)
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: error.message })
        }
        res.status(500).json({ mensaje: 'Error al crear el producto' })
    }
})

// PUT - Actualizar producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        // new: true devuelve el producto ya actualizado; runValidators aplica las reglas del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio: parseFloat(precio) },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: error.message })
        }
        res.status(500).json({ mensaje: 'Error al actualizar el producto' })
    }
})

// DELETE - Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
