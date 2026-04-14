/**
 * ENTRY POINT — app.js
 * Servidor Express con configuración EJS y middleware básico.
 */

const express  = require('express');
const path     = require('path');
const session  = require('express-session');
const router   = require('./routes/index');
const { show404 } = require('./controllers/gameController');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Motor de plantillas EJS ────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Sesiones (carrito de compras) ────────────────────────────────
app.use(session({
  secret: 'guarida-troll-secret',
  resave: true,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// ── Archivos estáticos (CSS compilado, imágenes, JS público) ───────
app.use(express.static(path.join(__dirname, 'public')));

// ── Middleware de parseo ─────────────────────────────────────────── 
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// ── Rutas de la aplicación ─────────────────────────────────────────
app.use('/', router);

// ── Middleware 404 (debe ir al final) ─────────────────────────────
app.use(show404);

// ── Iniciar servidor ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🧌 La Guarida del Troll está en línea:`);
  console.log(`   ➜  http://localhost:${PORT}\n`);
});

module.exports = app;
