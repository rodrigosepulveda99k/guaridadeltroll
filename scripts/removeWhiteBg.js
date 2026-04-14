/**
 * scripts/removeWhiteBg.js
 * Elimina fondo blanco Y negro de las imágenes usando flood-fill desde esquinas.
 * Uso: node scripts/removeWhiteBg.js
 */

const { Jimp } = require('jimp');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, '../public/img');

const targets = [
  'logo-troll.png',
  'guarida-verde.png',
  'guarida-verde-oscuro.png',
  'guarida-marron.png',
];

// Un píxel se considera "fondo" si es muy claro (blanco/crema/gris) O muy oscuro (negro/gris oscuro)
function isBg(r, g, b) {
  const isLight = r > 190 && g > 190 && b > 190;
  const isDark  = r < 50  && g < 50  && b < 50;
  return isLight || isDark;
}

function floodFill(data, width, height, startX, startY) {
  const stack   = [[startX, startY]];
  const visited = new Uint8Array(width * height);

  while (stack.length > 0) {
    const [x, y] = stack.pop();
    if (x < 0 || x >= width || y < 0 || y >= height) continue;

    const pos = y * width + x;
    if (visited[pos]) continue;
    visited[pos] = 1;

    const idx = pos * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];

    if (a === 0 || !isBg(r, g, b)) continue;

    data[idx + 3] = 0; // transparente

    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}

async function removeWhiteBg(filename) {
  const filepath = path.join(IMAGES_DIR, filename);
  try {
    const image = await Jimp.read(filepath);
    const { width, height, data } = image.bitmap;

    // Flood-fill desde TODOS los píxeles del borde (no solo esquinas)
    for (let x = 0; x < width; x++) {
      floodFill(data, width, height, x, 0);           // borde superior
      floodFill(data, width, height, x, height - 1);  // borde inferior
    }
    for (let y = 0; y < height; y++) {
      floodFill(data, width, height, 0, y);            // borde izquierdo
      floodFill(data, width, height, width - 1, y);   // borde derecho
    }

    await image.write(filepath);
    console.log(`✅  ${filename} — fondo eliminado`);
  } catch (err) {
    console.error(`❌  ${filename} — error: ${err.message}`);
  }
}

(async () => {
  console.log('\n🖼  Eliminando fondos blancos y negros...\n');
  for (const file of targets) {
    await removeWhiteBg(file);
  }
  console.log('\n✨  Listo.\n');
})();
