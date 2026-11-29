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

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const listaProductos = await Producto.find()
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
app.post('/productos', (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que lleguen los tres campos (se compara con undefined para aceptar valores como 0)
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    // Convertir el precio a número
    const precioNumero = parseFloat(precio)

    // Reto opcional: el precio debe ser un número mayor que cero
    if (isNaN(precioNumero) || precioNumero <= 0) {
        return res.status(400).json({ mensaje: 'El precio debe ser un número mayor que cero' })
    }

    // Generar un id que no se repita: el mayor id existente + 1
    // (usar productos.length + 1 podría repetir ids después de eliminar productos)
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1

    const nuevoProducto = {
        id: nuevoId,
        nombre,
        descripcion,
        precio: precioNumero
    }

    productos.push(nuevoProducto)
    res.status(201).json(nuevoProducto)
})

// PUT - Actualizar producto
app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const indice = productos.findIndex(p => p.id === id)

    // Si no existe, devolver 404
    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    const { nombre, descripcion, precio } = req.body

    // Validar que lleguen los tres campos
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    const precioNumero = parseFloat(precio)

    // Reto opcional: el precio debe ser un número mayor que cero
    if (isNaN(precioNumero) || precioNumero <= 0) {
        return res.status(400).json({ mensaje: 'El precio debe ser un número mayor que cero' })
    }

    // Reemplazar los datos conservando el mismo id
    productos[indice] = {
        id: id,
        nombre,
        descripcion,
        precio: precioNumero
    }

    res.status(200).json(productos[indice])
})

// DELETE - Eliminar producto
app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const indice = productos.findIndex(p => p.id === id)

    // Si no existe, devolver 404
    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    // splice devuelve un arreglo con los elementos eliminados; tomamos el primero
    const eliminado = productos.splice(indice, 1)[0]

    res.json({ mensaje: 'Producto eliminado', producto: eliminado })
})


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
