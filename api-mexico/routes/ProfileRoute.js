var express = require('express');

// Importamos los métodos del controlador y el middleware
const { get, getById } = require('../controllers/ProfileController');
const { authenticateAdmin } = require('../middlewares/jwt')

const api = express.Router();

api.get('/perfiles', authenticateAdmin, get);
api.get('/perfiles/:id', authenticateAdmin, getById);


module.exports = api;