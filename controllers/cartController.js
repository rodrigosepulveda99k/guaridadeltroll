/**
 * CONTROLLER — controllers/cartController.js
 * Maneja el carrito de compras usando express-session como storage.
 */

const { getGameById } = require('../models/gameModel');
const path = require('path');
const ejs  = require('ejs');

// ── Helper de sesión ──────────────────────────────────────────────

/** Retorna el carrito de la sesión (o lo inicializa vacío). */
function getCart(req) {
  if (!req.session.cart) req.session.cart = [];
  return req.session.cart;
}

/** Calcula el total del carrito. */
function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// ── Helper render (reutiliza el patrón del gameController) ────────

async function renderLayout(res, req, page, pageData = {}, title = 'Carrito', currentPath = '/carrito') {
  try {
    const cart = getCart(req);
    const pageHtml = await ejs.renderFile(
      path.join(__dirname, `../views/pages/${page}.ejs`),
      pageData
    );
    res.render('layouts/main', {
      body: pageHtml,
      title,
      currentPath,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
    });
  } catch (err) {
    console.error('Error renderizando vista:', err);
    res.status(500).send('Error interno del servidor');
  }
}

// ── Controladores ─────────────────────────────────────────────────

/**
 * GET /carrito
 * Muestra el contenido del carrito.
 */
function showCart(req, res) {
  const cart  = getCart(req);
  const total = cartTotal(cart);
  renderLayout(res, req, 'cart', { cart, total }, 'Mi Carrito', '/carrito');
}

/**
 * POST /carrito/agregar
 * Agrega un juego al carrito (o incrementa cantidad).
 * Body: { gameId }
 */
function addToCart(req, res) {
  const gameId = parseInt(req.body.gameId, 10);
  const game   = getGameById(gameId);

  if (!game) return res.redirect('/catalogo');

  const cart     = getCart(req);
  const existing = cart.find(i => i.id === game.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id:    game.id,
      name:  game.name,
      price: game.price,
      image: game.image,
      qty:   1,
    });
  }

  req.session.cart = cart;
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const redirectTo = req.body.redirectTo || '/catalogo';

  req.session.save(() => {
    // Si es petición AJAX, responder con JSON
    if (req.headers['x-requested-with'] === 'XMLHttpRequest') {
      return res.json({ success: true, cartCount });
    }
    res.redirect(redirectTo);
  });
}

/**
 * POST /carrito/quitar
 * Decrementa en 1 la cantidad; si llega a 0, elimina el item.
 * Body: { gameId }
 */
function removeFromCart(req, res) {
  const gameId = parseInt(req.body.gameId, 10);
  const cart   = getCart(req);
  const idx    = cart.findIndex(i => i.id === gameId);

  if (idx !== -1) {
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
  }

  req.session.cart = cart;
  req.session.save(() => res.redirect('/carrito'));
}

/**
 * POST /carrito/vaciar
 * Elimina todos los items del carrito.
 */
function clearCart(req, res) {
  req.session.cart = [];
  req.session.save(() => res.redirect('/carrito'));
}

module.exports = { showCart, addToCart, removeFromCart, clearCart, getCart };
