# La Guarida del Troll 🧌

Tienda de juegos de mesa con arquitectura **MVC** usando Node.js + Express + EJS + Tailwind CSS. Sin base de datos externa.

## Estructura del Proyecto

```
guaridadeltroll/
├── app.js                          ← Entry point (servidor Express)
├── package.json
├── tailwind.config.js
├── src/
│   └── input.css                   ← Fuente Tailwind (para compilar)
│
├── models/
│   └── gameModel.js                ← MODEL: datos + funciones de consulta
│
├── controllers/
│   └── gameController.js           ← CONTROLLER: lógica de cada ruta
│
├── routes/
│   └── index.js                    ← ROUTER: switch de rutas
│
├── views/                          ← VIEWS (EJS)
│   ├── layouts/
│   │   └── main.ejs                ← Layout base (HTML shell)
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── gameCard.ejs            ← Componente Card reutilizable
│   └── pages/
│       ├── home.ejs                ← Página de inicio
│       ├── catalog.ejs             ← Catálogo con filtros
│       ├── detail.ejs              ← Detalle de juego
│       └── 404.ejs
│
└── public/                         ← Archivos estáticos
    ├── css/
    │   └── style.css               ← CSS compilado (listo para usar)
    ├── js/
    │   └── main.js                 ← JS del cliente (ES6)
    └── img/
        ├── troll-mascot.svg        ← Mascota troll con anteojos
        └── default-game.svg        ← Fallback imagen juego
```

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor
npm start
# → http://localhost:3000

# Para desarrollo (auto-restart)
npm run dev

# Para recompilar CSS con Tailwind (opcional, ya incluye style.css)
npm run build:css
```

## Rutas

| Ruta | Vista |
|------|-------|
| `GET /` | Home con juegos destacados |
| `GET /catalogo` | Catálogo completo |
| `GET /catalogo?categoria=Estrategia` | Filtrado por categoría |
| `GET /juego/:id` | Detalle de un juego |

## Patrón MVC

- **Model** (`models/gameModel.js`): Array de juegos como fuente de verdad + funciones `getAllGames()`, `getGameById(id)`, `getGamesByCategory(cat)`, `getCategories()`
- **View** (`views/`): Templates EJS modulares con layout compartido
- **Controller** (`controllers/gameController.js`): Conecta el modelo con las vistas
- **Router** (`routes/index.js`): Switch de rutas explícito

## Agregar imágenes de juegos

Coloca tus imágenes en `public/img/` con los nombres:
`catan.png`, `pandemic.png`, `ticket.png`, `carcassonne.png`,
`cluedo.png`, `dixit.png`, `7wonders.png`, `kittens.png`

Si no existen, se muestra `default-game.svg` automáticamente.