// routes/ApiRoutes.js

const express = require('express');
const router = express.Router(); // 👈 Usamos Router

// =================================================================
// 📚 BASES DE DATOS Y LÓGICA DE LA API (COPIAR DESDE index.js)
// =================================================================
let users = [
  { id: 1, profile_id: 1, nombres: "Admin", apellidos: "User", nick: "admin", correo: "admin@mail.com", contraseña: "123", activo: true }
];
// ... (Copiar states, categories, news y la función getNextId) ...

const getNextId = (collection) => {
  return collection.length ? Math.max(...collection.map(item => item.id)) + 1 : 1;
};

// =================================================================
// 🏠 ENDPOINTS (Cambiar 'app' por 'router')
// =================================================================

// BIENVENIDA
router.get('/', (req, res) => {
  res.send('¡API de Noticias funcionando!');
});

// AUTH (Ejemplo)
router.post('/auth/registro', (req, res) => {
    // ... tu lógica de registro ...
});

router.post('/auth/login', (req, res) => {
    // ... tu lógica de login ...
});

// NEWS (Ejemplo)
router.get('/news', (req, res) => res.json(news));
router.post('/news', (req, res) => {
    const newItem = { id: getNextId(news), ...req.body, activo: true };
    news.push(newItem);
    res.status(201).json(newItem);
});
// ... (COPIAR TODAS las demás rutas: /news/:id, /categories, /states, /users) ...


// 👇 Exportar el Router para que sea usado en index.js
module.exports = router;