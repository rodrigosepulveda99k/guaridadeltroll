/**
 * MODEL — models/gameModel.js
 * Fuente de verdad de los juegos de mesa.
 * Sin base de datos externa: los datos viven como constantes JS.
 */

const games = [
  {
    id: 1,
    name: "Catan",
    category: "Estrategia",
    description:
      "Coloniza la isla de Catán, comercia recursos y construye caminos, poblados y ciudades. El primero en llegar a 10 puntos de victoria gana.",
    price: 59.99,
    players: "3-4",
    duration: "60-120 min",
    age: "10+",
    image: "/img/catan.png",
    badge: "Clásico",
  },
  {
    id: 2,
    name: "Pandemic",
    category: "Cooperativo",
    description:
      "Cuatro enfermedades amenazan la humanidad. Trabaja en equipo con hasta cuatro jugadores para contenerlas antes de que el mundo colapse.",
    price: 49.99,
    players: "2-4",
    duration: "45-60 min",
    age: "8+",
    image: "/img/pandemic.png",
    badge: "Cooperativo",
  },
  {
    id: 3,
    name: "Ticket to Ride",
    category: "Familiar",
    description:
      "Conecta ciudades de todo el mundo construyendo rutas ferroviarias. Reclama rutas antes que tus rivales y completa tus billetes de destino.",
    price: 54.99,
    players: "2-5",
    duration: "30-90 min",
    age: "8+",
    image: "/img/ticket.png",
    badge: "Familiar",
  },
  {
    id: 4,
    name: "Carcassonne",
    category: "Familiar",
    description:
      "Coloca losetas para construir el sur de Francia medieval. Usa tus meeples con sabiduría: cada ciudad, camino y campo puntúa de manera única.",
    price: 39.99,
    players: "2-5",
    duration: "30-45 min",
    age: "7+",
    image: "/img/carcassonne.png",
    badge: "Familiar",
  },
  {
    id: 5,
    name: "Cluedo",
    category: "Deducción",
    description:
      "Resuelve el misterioso asesinato del Dr. Black. Descubre al asesino, el arma y la habitación antes que tus rivales.",
    price: 34.99,
    players: "2-6",
    duration: "45-60 min",
    age: "8+",
    image: "/img/cluedo.png",
    badge: "Misterio",
  },
  {
    id: 6,
    name: "Dixit",
    category: "Creatividad",
    description:
      "Un juego de narración con ilustraciones oníricas. Da pistas tan sugerentes que solo algunos adivinen… pero no todos.",
    price: 44.99,
    players: "3-6",
    duration: "30 min",
    age: "8+",
    image: "/img/dixit.png",
    badge: "Creatividad",
  },
  {
    id: 7,
    name: "7 Wonders",
    category: "Estrategia",
    description:
      "Lidera una de las siete maravillas del mundo antiguo. Drafteá cartas de civilización para construir ejércitos, comercio y ciencia.",
    price: 64.99,
    players: "2-7",
    duration: "30 min",
    age: "10+",
    image: "/img/7wonders.png",
    badge: "Draft",
  },
  {
    id: 8,
    name: "Exploding Kittens",
    category: "Cartas",
    description:
      "Un party game felino y explosivo. Evita sacar el gatito explosivo o usa tus cartas de acción para sobrevivir más que el resto.",
    price: 29.99,
    players: "2-5",
    duration: "15 min",
    age: "7+",
    image: "/img/kittens.png",
    badge: "Party",
  },
  {
    id: 9,
    name: "Gloomhaven",
    category: "Aventura",
    description:
      "Épica campaña cooperativa de mazmorreo. Controla héroes únicos, toma decisiones que afectan el mundo persistente y desvela cientos de escenarios.",
    price: 149.99,
    players: "1-4",
    duration: "60-120 min",
    age: "14+",
    image: "/img/gloomhaven.png",
    badge: "Campaña",
  },
  {
    id: 10,
    name: "Wingspan",
    category: "Estrategia",
    description:
      "Atrae aves a tu reserva natural. Un juego de motor de cartas relajante y hermoso donde cada ave desencadena efectos únicos en cadena.",
    price: 69.99,
    players: "1-5",
    duration: "40-70 min",
    age: "10+",
    image: "/img/wingspan.png",
    badge: "Motor",
  },
  {
    id: 11,
    name: "Terraforming Mars",
    category: "Estrategia",
    description:
      "Corporaciones compiten por terraformar el planeta rojo. Eleva temperatura, oxígeno y océanos mientras construyes el motor más eficiente.",
    price: 79.99,
    players: "1-5",
    duration: "120 min",
    age: "12+",
    image: "/img/terraforming.png",
    badge: "Estrategia",
  },
  {
    id: 12,
    name: "Azul",
    category: "Abstracto",
    description:
      "Coloca baldosas de azulejo en tu tablero personal con la elegancia de los artesanos portugueses. Simple de aprender, profundo de dominar.",
    price: 44.99,
    players: "2-4",
    duration: "30-45 min",
    age: "8+",
    image: "/img/azul.png",
    badge: "Abstracto",
  },
  {
    id: 13,
    name: "Scythe",
    category: "Estrategia",
    description:
      "Europa alternativa 1920s con mechs dieselpunk. Conquista territorios, recluta trabajadores y domina el tablero en esta obra de arte visual.",
    price: 89.99,
    players: "1-5",
    duration: "90-120 min",
    age: "14+",
    image: "/img/scythe.png",
    badge: "Dieselpunk",
  },
  {
    id: 14,
    name: "Codenames",
    category: "Party",
    description:
      "Dos equipos de espías dan y descifran pistas de una sola palabra para identificar a sus agentes en el campo. Perfecto para grupos grandes.",
    price: 24.99,
    players: "2-8",
    duration: "15-30 min",
    age: "10+",
    image: "/img/codenames.png",
    badge: "Party",
  },
  {
    id: 15,
    name: "Dominion",
    category: "Cartas",
    description:
      "El deck-building original. Construye tu mazo comprando cartas de un mercado central y crea el motor más poderoso para acumular victorias.",
    price: 44.99,
    players: "2-4",
    duration: "30 min",
    age: "13+",
    image: "/img/dominion.png",
    badge: "Deck-building",
  },
  {
    id: 16,
    name: "Blood Rage",
    category: "Combate",
    description:
      "El Ragnarök se acerca. Lidera tu clan vikingo en batallas épicas, controla regiones y muere gloriosamente antes del fin del mundo.",
    price: 89.99,
    players: "2-4",
    duration: "60-90 min",
    age: "14+",
    image: "/img/bloodrage.png",
    badge: "Vikingo",
  },
  {
    id: 17,
    name: "Splendor",
    category: "Abstracto",
    description:
      "Sé el mercader de gemas más rico del Renacimiento. Recoge fichas, compra minas y atrapa nobles en este elegante juego de motor de recursos.",
    price: 39.99,
    players: "2-4",
    duration: "30 min",
    age: "10+",
    image: "/img/splendor.png",
    badge: "Clásico",
  },
  {
    id: 18,
    name: "Agricola",
    category: "Estrategia",
    description:
      "Administra tu granja medieval: planta campos, cría animales y amplía tu hogar sin dejar que tu familia pase hambre. Worker placement puro.",
    price: 59.99,
    players: "1-4",
    duration: "30-150 min",
    age: "12+",
    image: "/img/agricola.png",
    badge: "Worker Placement",
  },
  {
    id: 19,
    name: "Brass: Birmingham",
    category: "Estrategia",
    description:
      "Construye redes industriales en la Inglaterra de la Revolución Industrial. Canales, ferrocarriles y fábricas en el euro más aclamado de la última década.",
    price: 74.99,
    players: "2-4",
    duration: "60-120 min",
    age: "14+",
    image: "/img/brass.png",
    badge: "Euro",
  },
  {
    id: 20,
    name: "Root",
    category: "Estrategia",
    description:
      "Un bosque en guerra. Cada facción —Marquesa, Eyrie, Alianza— tiene reglas únicas asimétricas. El juego más brillante de política animal.",
    price: 64.99,
    players: "2-4",
    duration: "60-90 min",
    age: "10+",
    image: "/img/root.png",
    badge: "Asimétrico",
  },
  {
    id: 21,
    name: "Arkham Horror: LCG",
    category: "Aventura",
    description:
      "Investiga los misterios de Arkham cooperativamente. Un LCG narrativo donde cada decisión tiene consecuencias en la campaña y tu personaje puede volverse loco.",
    price: 49.99,
    players: "1-2",
    duration: "60-120 min",
    age: "14+",
    image: "/img/arkham.png",
    badge: "LCG",
  },
  {
    id: 22,
    name: "Spirit Island",
    category: "Cooperativo",
    description:
      "Espíritus de la isla resisten la colonización. Cooperativo asimétrico donde potentes dioses naturales unen fuerzas para expulsar a los invasores.",
    price: 84.99,
    players: "1-4",
    duration: "90-120 min",
    age: "13+",
    image: "/img/spiritisland.png",
    badge: "Cooperativo",
  },
  {
    id: 23,
    name: "Puerto Rico",
    category: "Estrategia",
    description:
      "Administra una colonia en la isla caribeña: planta cultivos, construye edificios y envía mercancías a Europa antes que tus rivales.",
    price: 49.99,
    players: "2-5",
    duration: "90-150 min",
    age: "12+",
    image: "/img/puertorico.png",
    badge: "Euro",
  },
  {
    id: 24,
    name: "Viticulture",
    category: "Estrategia",
    description:
      "Hereda una bodega toscana y conviértela en la más prestigiosa de la región. Plantar, cosechar, fermentar y vender el mejor vino del mundo.",
    price: 64.99,
    players: "1-6",
    duration: "45-90 min",
    age: "13+",
    image: "/img/viticulture.png",
    badge: "Worker Placement",
  },
];

// ── Funciones del Modelo ─────────────────────────────────────

/**
 * Retorna todos los juegos.
 * @returns {Array}
 */
function getAllGames() {
  return games;
}

/**
 * Busca un juego por su ID numérico.
 * @param {number|string} id
 * @returns {Object|undefined}
 */
function getGameById(id) {
  return games.find((g) => g.id === parseInt(id, 10));
}

/**
 * Retorna juegos filtrados por categoría (case-insensitive).
 * @param {string} category
 * @returns {Array}
 */
function getGamesByCategory(category) {
  return games.filter(
    (g) => g.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Retorna todas las categorías únicas disponibles.
 * @returns {Array<string>}
 */
function getCategories() {
  return [...new Set(games.map((g) => g.category))];
}

module.exports = { getAllGames, getGameById, getGamesByCategory, getCategories };
