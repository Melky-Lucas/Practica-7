const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un usuario nuevo
const registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que lleguen los tres campos (y que sean texto, para evitar objetos raros en la consulta)
        if (!nombre || !email || !password ||
            typeof nombre !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Verificar que el email no esté registrado
        const usuarioExistente = await Usuario.findOne({ email: email.toLowerCase().trim() })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Encriptar la contraseña antes de guardarla (10 = rondas de salt)
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responder SIN la contraseña (ni siquiera encriptada)
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        // 11000 = error de índice único de MongoDB (email repetido)
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: error.message })
        }
        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// POST /auth/login - Iniciar sesión y recibir el token JWT
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que lleguen los dos campos (y que sean texto)
        if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Mismo mensaje para email inexistente y contraseña incorrecta,
        // así no se revela si un correo está registrado
        const usuario = await Usuario.findOne({ email: email.toLowerCase().trim() })
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar el token con el id del usuario; expira en 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesión' })
    }
}

module.exports = { registrar, login }
