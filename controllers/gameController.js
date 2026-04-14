/**
 * CONTROLLER — controllers/gameController.js
 * Recibe la petición, consulta el modelo y renderiza la vista.
 */

const { getAllGames, getGameById, getGamesByCategory, getCategories } = require('../models/gameModel');
const { getCart } = require('./cartController');

// ── Helper: render con layout ──────────────────────────────────────
// Inyecta la vista parcial en el layout principal usando ejs.renderFile
const path = require('path');
const ejs  = require('ejs');

/**
 * Renderiza el layout principal con la página interna incrustada.
 * @param {Response} res
 * @param {string}   page       - nombre de archivo en views/pages/
 * @param {Object}   pageData   - datos de la página
 * @param {string}   title      - <title> de la pestaña
 * @param {string}   currentPath- ruta activa para el nav
 */
async function renderLayout(res, req, page, pageData = {}, title = 'La Guarida del Troll', currentPath = '/') {
  try {
    // 1. Renderizar la página interna como string
    const pageHtml = await ejs.renderFile(
      path.join(__dirname, `../views/pages/${page}.ejs`),
      pageData
    );

    // 2. Renderizar el layout completo inyectando el HTML anterior en `body`
    const cart = getCart(req);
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

// ── Controladores de ruta ─────────────────────────────────────────

/**
 * GET /
 * Muestra la página de inicio con los primeros 3 juegos como destacados.
 */
function showHome(req, res) {
  const allGames  = getAllGames();
  const featured  = allGames.slice(0, 3);

  renderLayout(res, req, 'home', { featured }, 'Inicio', '/');
}

/**
 * GET /catalogo
 * Muestra todos los juegos o filtra por categoría si se pasa ?categoria=
 */
function showCatalog(req, res) {
  const activeCategory = req.query.categoria || null;
  const categories     = getCategories();

  const games = activeCategory
    ? getGamesByCategory(activeCategory)
    : getAllGames();

  renderLayout(
    res, req,
    'catalog',
    { games, categories, activeCategory },
    'Catálogo',
    '/catalogo'
  );
}

/**
 * GET /juego/:id
 * Muestra el detalle de un juego por su ID.
 */
function showGameDetail(req, res) {
  const game = getGameById(req.params.id);

  if (!game) {
    return renderLayout(res, req, '404', {}, '404 - No encontrado', '');
  }

  renderLayout(res, req, 'detail', { game }, game.name, '/catalogo');
}

/**
 * Página 404 genérica (usada por el router para rutas no definidas).
 */
function show404(req, res) {
  res.status(404);
  renderLayout(res, req, '404', {}, '404 - No encontrado', '');
}

module.exports = { showHome, showCatalog, showGameDetail, show404 };
