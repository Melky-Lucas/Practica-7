const jwt = require('jsonwebtoken')

// Middleware: verifica el token JWT del encabezado Authorization
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Debe existir y tener el formato "Bearer TOKEN"
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    // Quitar la palabra "Bearer " para quedarnos solo con el token
    const token = encabezado.split(' ')[1]

    try {
        // Si el token es inválido o expiró, jwt.verify lanza un error
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        // Guardar los datos del usuario para usarlos en el controlador y continuar
        req.usuario = datos
        next()
    } catch (error) {
        res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken
