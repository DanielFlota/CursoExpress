const { User } = require('../models/UserModel')
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const login = async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }

    try {
        // 1. Encontrar al usuario por su correo electrónico
        const usuario = await User.findOne({
            where: {
                correo: request.body.correo,
                activo: true
            }
        });

        // 2. Si no se encuentra el usuario, o la contraseña no coincide, denegar acceso
        if (!usuario || !(await bcrypt.compare(request.body.contraseña, usuario.contraseña))) {
            return response.status(401).json({ message: "Credenciales inválidas" });
        }

        // 3. Si el usuario es válido, generar el payload y el token
        const payload = {
            id: usuario.id,
            perfil_id: usuario.perfil_id,
            nombre: usuario.nombre,
            apellidos: usuario.apellidos,
            nick: usuario.nick
        };

        const token = jwt.sign({ usuario: payload }, 'mi_llave_secreta', { expiresIn: '24h' });

        // 4. Devolver el token
        response.status(200).json({ message: "Login con éxito", token: token });

    } catch (err) {
        console.error('Error en el login:', err); // Loguear el error para depuración
        response.status(500).send('Error interno del servidor');
    }
}


const register = (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }
    
    request.body.perfil_id = 2
    request.body.status = true

    User.create(request.body).then(
        newEntitie => {
            response.status(201).json(newEntitie)
        }
    )
        .catch(err => {
            // Se puede mejorar la gestión de errores, por ejemplo, para detectar duplicados (correo ya registrado)
            response.status(500).send('Error al crear');
        })
}

module.exports = {
    login,
    register,
};