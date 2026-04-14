/**
 * ROUTER — routes/index.js
 * Sistema de rutas centralizado. Implementado con express.Router y
 * un switch para documentar el flujo de manera explícita.
 */

const express   = require('express');
const router    = express.Router();
const ctrl      = require('../controllers/gameController');
const cartCtrl  = require('../controllers/cartController');

// ── Tabla de rutas ─────────────────────────────────────────────────
//
//  Ruta              Método  Controlador         Descripción
//  ─────────────────────────────────────────────────────────────────
//  /                 GET     showHome            Página de inicio
//  /catalogo         GET     showCatalog         Catálogo (+ filtro)
//  /juego/:id        GET     showGameDetail      Detalle de juego
//
// El switch centralizado convive con la declaración explícita de rutas
// para garantizar compatibilidad con todas las versiones de Express.
// ──────────────────────────────────────────────────────────────────

// Switch dispatcher: cada ruta declarada abajo llama a este helper
function dispatch(req, res, next) {
  switch (req.route.path) {
    case '/':
      return ctrl.showHome(req, res);
    case '/catalogo':
      return ctrl.showCatalog(req, res);
    case '/juego/:id':
      return ctrl.showGameDetail(req, res);
    default:
      return next();
  }
}

router.get('/',          dispatch);
router.get('/catalogo',  dispatch);
router.get('/juego/:id', dispatch);

// ── Rutas del carrito ─────────────────────────────────────────────
router.get('/carrito',         cartCtrl.showCart);
router.post('/carrito/agregar', cartCtrl.addToCart);
router.post('/carrito/quitar',  cartCtrl.removeFromCart);
router.post('/carrito/vaciar',  cartCtrl.clearCart);

module.exports = router;
