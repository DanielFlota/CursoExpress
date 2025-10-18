   const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');
const app = express();
app.use(cors());
app.use(express.json());

// Semilla en memoria (Persistencia en memoria) [cite: 7]
let productos = [
  { id: randomUUID(), nombre: "Lapicero", precio: 15.5, stock: 100, activo: true },
  { id: randomUUID(), nombre: "Cuaderno", precio: 45, stock: 50, activo: true },
];

// Utilidades de validación
const isBoolean = v => typeof v === 'boolean';
const isNumber = v => typeof v === 'number' && !Number.isNaN(v);
const validKeys = new Set(['nombre','precio','stock','activo']); // Claves válidas del recurso [cite: 37]

function validarProductoCompleto(body) {
  // Validación de campos obligatorios para POST/PUT [cite: 15]
  if (typeof body?.nombre !== 'string' || body.nombre.trim() === '') return 'nombre inválido';
  if (!isNumber(body?.precio) || body.precio < 0) return 'precio inválido';
  if (!isNumber(body?.stock) || body.stock < 0) return 'stock inválido';
  if (!isBoolean(body?.activo)) return 'activo inválido';
  return null;
}

function limpiarPatch(body) {
  // Solo permite claves válidas en PATCH [cite: 24]
  const out = {};
  for (const k of Object.keys(body || {})) {
    if (validKeys.has(k)) out[k] = body[k];
  }
  return out;
}

// GET /productos (con filtros) [cite: 12]
app.get('/productos', (req, res) => {
  let out = [...productos];
  const { minPrecio, maxPrecio, activo } = req.query;
  
  if (minPrecio !== undefined) {
    const n = Number(minPrecio);
    if (Number.isNaN(n)) return res.status(400).json({ error: 'minPrecio debe ser numérico' }); // Manejo de 400 [cite: 70]
    out = out.filter(p => p.precio >= n);
  }
  
  if (maxPrecio !== undefined) {
    const n = Number(maxPrecio);
    if (Number.isNaN(n)) return res.status(400).json({ error: 'maxPrecio debe ser numérico' }); // Manejo de 400 [cite: 70]
    out = out.filter(p => p.precio <= n); 
  }
  
  if (activo !== undefined) {
    if (!['true','false'].includes(String(activo))) {
      return res.status(400).json({ error: 'activo debe ser true o false' }); // Manejo de 400 [cite: 70]
    }
    const b = String(activo) === 'true';
    out = out.filter(p => p.activo === b);
  }
  
  res.json(out); // 200 OK
});

// GET /productos/:id [cite: 12]
app.get('/productos/:id', (req, res) => {
  const prod = productos.find(p => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: 'No encontrado' }); // Manejo de 404 [cite: 70]
  res.json(prod); // 200 OK
});

// POST /productos (Creación) [cite: 14]
app.post('/productos', (req, res) => {
  const err = validarProductoCompleto(req.body);
  if (err) return res.status(422).json({ error: err }); // Manejo de 422 (Validación) [cite: 16]
  
  const nuevo = {
    id: randomUUID(),
    nombre: req.body.nombre.trim(),
    precio: req.body.precio,
    stock: req.body.stock,
    activo: req.body.activo
  };
  
  productos.push(nuevo);
  
  res.status(201) // Responde 201 Created [cite: 16]
     .set('Location', `/productos/${nuevo.id}`) // Incluye header Location [cite: 16]
     .json(nuevo);
});

// PUT /productos/:id (Reemplazo completo; Upsert) [cite: 19]
app.put('/productos/:id', (req, res) => {
  const err = validarProductoCompleto(req.body);
  if (err) return res.status(422).json({ error: err }); // Manejo de 422 [cite: 70]
  
  const idx = productos.findIndex(p => p.id === req.params.id);
  
  const reemplazo = {
    id: req.params.id,
    nombre: req.body.nombre.trim(),
    precio: req.body.precio,
    stock: req.body.stock,
    activo: req.body.activo
  };
  
  if (idx === -1) {
    // Upsert: Si no existe, lo crea (201 Created) [cite: 20]
    productos.push(reemplazo);
    return res.status(201)
              .set('Location', `/productos/${reemplazo.id}`)
              .json(reemplazo);
  } else {
    // Si existe, lo reemplaza (200 OK) [cite: 20]
    productos[idx] = reemplazo;
    return res.json(reemplazo);
  }
});

// PATCH /productos/:id (Parcial) [cite: 23]
app.patch('/productos/:id', (req, res) => {
  const idx = productos.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' }); // Manejo de 404 [cite: 70]
  
  const cambios = limpiarPatch(req.body);
  
  // Validaciones de campos específicos
  if ('nombre' in cambios) {
    if (typeof cambios.nombre !== 'string' || cambios.nombre.trim() === '') {
      return res.status(422).json({ error: 'nombre inválido' });
    }
    cambios.nombre = cambios.nombre.trim();
  }
  
  if ('precio' in cambios && (!isNumber(cambios.precio) || cambios.precio < 0)) {  
    return res.status(422).json({ error: 'precio inválido' }); // Manejo de 422 [cite: 70]
  }
  
  if ('stock' in cambios && (!isNumber(cambios.stock) || cambios.stock < 0)) {
    return res.status(422).json({ error: 'stock inválido' });
  }
  
  if ('activo' in cambios && !isBoolean(cambios.activo)) {
    return res.status(422).json({ error: 'activo inválido' });
  }
  
  productos[idx] = { ...productos[idx], ...cambios };
  res.json(productos[idx]); // 200 OK
});

// DELETE /productos/:id [cite: 21]
app.delete('/productos/:id', (req, res) => {
  const lenBefore = productos.length;
  productos = productos.filter(p => p.id !== req.params.id);
  
  if (productos.length === lenBefore) return res.status(404).json({ error: 'No encontrado' }); // Manejo de 404 [cite: 70]
  
  return res.status(204).send(); // Responde 204 No Content (Idempotente) [cite: 21]
});

// Manejador de 404 genérico [cite: 60]
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

// Manejador de errores (Middleware de 4 parámetros para 500) [cite: 25]
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno' }); // Manejo de 500 [cite: 70]
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));