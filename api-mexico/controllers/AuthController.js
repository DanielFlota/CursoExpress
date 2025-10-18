const { User } = require('../models/UserModel')
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken'); // 👈 1. Importar JWT

const login = (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }
    
    User.findOne({
        where: {
            correo: request.body.correo,
            contraseña: request.body.contraseña,
            activo: true
        },
        // 👈 2. Especificar los atributos a devolver para incluir en el payload del token
        attributes: ['id', 'perfil_id', 'nombre', 'apellidos', 'nick'] 
    }).then(usuario => {
        if (usuario) {
            // Convertir el objeto Sequelize a un objeto plano para el token
            const payload = usuario.get({ plain: true });

            // 👈 3. Generar el Token JWT
            // Nota: 'mi_llave_secreta' debe ser una variable de entorno (process.env.JWT_SECRET) en producción.
            const token = jwt.sign({ usuario: payload }, 'mi_llave_secreta', { expiresIn: '24h' });
            
            // 👈 4. Devolver el Token y el mensaje de éxito
            response.status(201).json({ message: "Login con éxito", token: token });
        }
        else {
            response.status(401).json({ message: "Sin autorización" });
        }
    })
    .catch(err => {
        // En un entorno de producción, es bueno loguear el error 'err'
        response.status(500).send('Error al consultar el dato');
    })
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