const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API de Noticias',
    description: 'API para gestionar noticias, categorías, estados y usuarios.',
    version: '1.0.0',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  definitions: {
    Category: {
        $id: 1,
        nombre: "Deportes",
        descripcion: "Todo sobre el mundo deportivo",
        activo: true
    },
    NewCategory: {
        nombre: "Política",
        descripcion: "Noticias sobre el ámbito político"
    },
    State: {
        $id: 1,
        nombre: "Yucatán",
        abreviacion: "YUC",
        activo: true
    },
    NewState: {
        nombre: "Campeche",
        abreviacion: "CAMP"
    },
    User: {
        $id: 1,
        profile_id: 2,
        nombres: "Juan",
        apellidos: "Pérez",
        nick: "juanp",
        correo: "juan@mail.com",
        contraseña: "secure_password",
        activo: true
    },
    NewUser: {
        profile_id: 2,
        nombres: "Ana",
        apellidos: "Gómez",
        nick: "anag",
        correo: "ana@mail.com",
        contraseña: "another_password"
    },
    News: {
        $id: 1,
        categoria_id: 1,
        estado_id: 1,
        usuario_id: 1,
        titulo: "Título de la Noticia",
        fecha_publicacion: "2025-10-08",
        description: "Esta es la descripción de la noticia.",
        activo: true
    },
    NewNews: {
        categoria_id: 2,
        estado_id: 2,
        usuario_id: 1,
        titulo: "Nueva Noticia Tecnológica",
        fecha_publicacion: "2025-10-09",
        description: "Contenido de la nueva noticia."
    },
    AuthRegister: {
        nombres: "Carlos",
        apellidos: "Ruiz",
        nick: "carlosr",
        correo: "carlos@mail.com",
        contraseña: "password123"
    },
    AuthLogin: {
        correo: "admin@mail.com",
        contraseña: "123"
    },
    Error: {
        error: "Mensaje de error"
    }
  }
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./index.js']; 

swaggerAutogen(outputFile, endpointsFiles, doc);