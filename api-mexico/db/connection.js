// db/connection.js

const { Sequelize } = require('sequelize');
require('dotenv').config(); // Asegura que las variables de entorno (.env) se carguen

// 🎯 Importar la configuración desde el archivo de la raíz
const { DB_HOST, DB_NAME, DB_PASSWORD, DB_USER } = require('../config.js');

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
});




module.exports = sequelize;