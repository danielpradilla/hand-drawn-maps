import {makeTitle} from './lettering.mjs'
import iberia from './iberia.mjs'
import canals from './canals.mjs'
import metro from './metro.mjs'
import leman from './leman.mjs'
import worldArt from './world-art.mjs'
import sights from './sights.json' with {type:'json'}

// Original landmark doodles, drawn centred on 0,0 inside [-50,50], y pointing down.
// draw(ctx) needs only standard 2D path calls and leaves lineJoin, lineCap, lineWidth
// and the fill/stroke styles changed, so the caller must save and restore.

const INK = '#20212b';
const CREAM = '#fff8e6';
const STONE = '#f3dcae';
const RED = '#e5493a';
const YELLOW = '#f8bd3c';
const BLUE = '#3f86c9';
const SKY = '#a5daec';
const TEAL = '#3fae9b';
const MINT = '#8fd3bd';
const GREEN = '#5aa65b';
const PINK = '#f4a09c';
const BROWN = '#a9663d';

const ARGS = { M: 2, L: 2, Q: 4, C: 6, O: 3, Z: 0 };

// Path syntax: absolute SVG M/L/Q/C/Z, plus "O x y r" for a circle.
function parse(path) {
  return path.match(/[A-Z][^A-Z]*/g).flatMap((part) => {
    const op = part[0];
    const n = part.slice(1).match(/-?[\d.]+/g)?.map(Number) ?? [];
    if (!ARGS[op]) return [[op]];
    const steps = [];
    for (let i = 0; i < n.length; i += ARGS[op]) steps.push([op, ...n.slice(i, i + ARGS[op])]);
    return steps;
  });
}

function trace(ctx, steps) {
  let x = 0, y = 0;
  ctx.beginPath();
  for (const [op, ...n] of steps) {
    if (op === 'Z') { ctx.closePath(); continue; }
    if (op === 'O') { ctx.moveTo(n[0] + n[2], n[1]); ctx.arc(n[0], n[1], n[2], 0, Math.PI * 2); continue; }
    const [nx, ny] = n.slice(-2);
    if (op === 'M') ctx.moveTo(nx, ny);
    else if (op === 'Q') ctx.quadraticCurveTo(...n);
    else if (op === 'C') ctx.bezierCurveTo(...n);
    else {
      // Bow straight lines a touch, always the same way, so they read as drawn by hand.
      const bow = Math.sin(x * 12.9 + y * 78.2 + nx * 37.7 + ny * 4.1) * 0.035;
      ctx.quadraticCurveTo((x + nx) / 2 - (ny - y) * bow, (y + ny) / 2 + (nx - x) * bow, nx, ny);
    }
    x = nx; y = ny;
  }
}

// Each shape is [path, fill, line width, line colour]; the cream sticker edge goes under them all.
function doodle(...shapes) {
  const parsed = shapes.map(([path, fill, width = 2.6, stroke = INK]) => ({ steps: parse(path), fill, width, stroke }));
  return (ctx) => {
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.strokeStyle = CREAM;
    for (const { steps, width } of parsed) {
      trace(ctx, steps);
      ctx.lineWidth = width + 9;
      ctx.stroke();
    }
    for (const { steps, fill, width, stroke } of parsed) {
      trace(ctx, steps);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (width) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
    }
  };
}

const jetDEau = doodle(
  ['M-3 31 C-3 12 -5 -8 -9 -22 C-14 -24 -14 -30 -10 -32 C-12 -39 -4 -45 2 -42 C8 -45 15 -40 15 -34 C21 -33 23 -26 20 -22 C26 -19 26 -12 23 -9 C28 -5 27 2 23 4 C26 9 23 15 19 14 C15 13 15 7 13 2 C10 -5 8 -10 6 -13 C5 0 5 16 6 31 Z', SKY],
  ['M1.5 27 C1.5 8 0 -14 -3 -34', null, 3.6, CREAM],
  ['M4 -35 C11 -28 15 -17 18 -5 M7 -23 C11 -16 14 -7 18 4', null, 2.6, CREAM],
  ['M13 14 L13.5 18 M20 22 L20.5 25 M28 13 L28.5 17 M-14 -14 L-14.5 -10 M-12 -1 L-12.5 3', null, 3, BLUE],
  ['M-40 23 L-23 23 Q-25 31 -30 31 L-35 31 Q-39 30 -40 23 Z', RED],
  ['M-31 22 L-31 -4 Q-42 8 -42 18 L-31 18', CREAM],
  ['M-28 18 L-28 1 Q-22 9 -21 17 Z', YELLOW, 2.2],
  ['M-43 34 Q-37 28 -30 33 Q-22 38 -15 32 Q-7 27 1 33 Q9 38 17 32 Q25 28 31 33 Q37 37 43 32 L41 43 L-41 43 Z', BLUE],
  ['M-32 39 Q-26 36 -20 39 M-2 39 Q5 42 11 39 M24 39 Q29 37 33 39', null, 2.2, CREAM],
);

const saintPierre = doodle(
  ['M-6 -10 L0 -44 L6 -10 Z', TEAL],
  ['M1 -31 L3 -13', null, 2, MINT],
  ['M-35 42 L-34 -15 L-11 -15 L-11 42 Z', STONE],
  ['M11 42 L11 -20 L34 -20 L35 42 Z', STONE],
  ['M-37 -15 L-32 -23 L-14 -23 L-9 -15 Z', BROWN],
  ['M9 -20 L22 -34 L37 -20 Z', BROWN],
  ['M-11 -10 L11 -10 L11 8 L-11 8 Z', CREAM],
  ['O0 0 4.5', YELLOW, 2.2],
  ['M-28 3 L-28 -5 Q-26 -10 -24 -5 L-24 3 Z M-20 3 L-20 -5 Q-18 -10 -16 -5 L-16 3 Z M17 0 L17 -9 Q19 -14 21 -9 L21 0 Z M26 0 L26 -9 Q28 -14 30 -9 L30 0 Z', INK, 0.8],
  ['M-18 42 L-18 21 L18 21 L18 42 Z', CREAM],
  ['M-22 21 L0 8 L22 21 Z', CREAM],
  ['O0 16.5 1.8', RED, 0],
  ['M-4 42 L-4 31 Q0 26 4 31 L4 42 Z', RED, 2.2],
  ['M-13 23 L-13 41 M-8 23 L-8 41 M8 23 L8 41 M13 23 L13 41', null, 2.4],
  ['M-39 43 L39 43', null, 3],
);

const eiffel = doodle(
  ['M0 -36 L0 -44', null, 2.4],
  ['M1 -43 L14 -40 L1 -35 Z', RED, 2],
  ['M-3 -34 L3 -34 C4 -14 8 2 14 15 C18 25 25 35 32 42 L16 42 C13 32 7 27 0 27 C-7 27 -13 32 -16 42 L-32 42 C-25 35 -18 25 -14 15 C-8 2 -4 -14 -3 -34 Z', '#e28a4f'],
  ['M-4 9 L0 -10 L4 9 Z', CREAM, 2.2],
  ['M-9 13 L9 23 M9 13 L-9 23 M-22 37 L-13 27 M-24 32 L-17 40 M22 37 L13 27 M24 32 L17 40 M-3 -17 L3 -23 M-3 -23 L3 -17', null, 1.9],
  ['M-13 8 L13 8 L14 13 L-14 13 Z', YELLOW, 2.3],
  ['M-20 22 L20 22 L22 27 L-22 27 Z', YELLOW, 2.3],
  ['M-5 -35 L5 -35 L5 -30 L-5 -30 Z', YELLOW, 2.2],
  ['M-38 43 L-12 43 M12 43 L38 43', null, 3, GREEN],
);

const sacreCoeur = doodle(
  ['M-38 11 L-38 -4 L-19 -4 L-19 11 Z M19 11 L19 -4 L38 -4 L38 11 Z', CREAM],
  ['M-39 -4 C-39 -14 -33 -21 -28.5 -25 C-24 -21 -18 -14 -18 -4 Z M18 -4 C18 -14 24 -21 28.5 -25 C33 -21 39 -14 39 -4 Z', SKY],
  ['M-14 11 L-14 -10 L14 -10 L14 11 Z', CREAM],
  ['M-16 -10 C-17 -24 -8 -33 -4 -37 L4 -37 C8 -33 17 -24 16 -10 Z', SKY],
  ['M-4 -37 Q0 -46 4 -37 Z', YELLOW, 2.2],
  ['M-7 -14 C-7 -22 -4 -29 -1 -32 M6 -14 C6 -20 5 -25 3 -29 M-31 -8 Q-31 -14 -28 -18 M26 -8 Q26 -14 28 -18', null, 2.2, CREAM],
  ['M-9 1 L-9 -5 M-3 1 L-3 -5 M3 1 L3 -5 M9 1 L9 -5 M-32 4 L-32 1 M-25 4 L-25 1 M25 4 L25 1 M32 4 L32 1', null, 2.8],
  ['M-40 32 L-40 9 L40 9 L40 32 Z', CREAM],
  ['M-19 32 L-19 11 L0 3 L19 11 L19 32 Z', CREAM],
  ['M-14 32 L-14 22 Q-10 15 -6 22 L-6 32 Z M-4 32 L-4 22 Q0 14 4 22 L4 32 Z M6 32 L6 22 Q10 15 14 22 L14 32 Z', RED, 2],
  ['M-34 26 L-34 19 M-27 26 L-27 19 M27 26 L27 19 M34 26 L34 19', null, 3],
  ['M-43 43 Q-44 33 -35 33 Q-30 28 -24 34 L-13 34 L-15 43 Z M43 43 Q44 33 35 33 Q30 28 24 34 L13 34 L15 43 Z', GREEN],
  ['M-13 34 L13 34 L15 43 L-15 43 Z', STONE],
  ['M-10 38.5 L10 38.5', null, 1.8],
);

const bigBen = doodle(
  ['M0 -36 L0 -43.5', null, 2.6],
  ['M-7 -25 L0 -40 L7 -25 Z', TEAL],
  ['M-8 -25 L8 -25 L9 -19 L-9 -19 Z', YELLOW, 2.3],
  ['M-15 -9 L-9 -19 L9 -19 L15 -9 Z', TEAL],
  ['M-5 -12 L-3 -16 M5 -12 L3 -16', null, 2.2, CREAM],
  ['M-13 42 L-13 14 L13 14 L13 42 Z', STONE],
  ['M-16 -9 L16 -9 L16 16 L-16 16 Z', YELLOW],
  ['O0 3.5 10', CREAM, 2.6],
  ['M0 -3 L0 4 L5 6', null, 2.6],
  ['M0 -4.5 L0 -4.4 M8 3.5 L8.1 3.5 M0 11.5 L0 11.4 M-8 3.5 L-8.1 3.5', null, 1.8, RED],
  ['M-7 21 L-7 38 M0 21 L0 38 M7 21 L7 38', null, 2.4, BROWN],
  ['M-13 29 L13 29', null, 1.9],
  ['M-41 43 L-41 30 L-37 25 L-33 30 L-29 30 L-29 27 L-13 27 L-13 43 Z', STONE],
  ['M-24 37 L-24 32 M-18 37 L-18 32 M-36 37 L-36 33', null, 2.6],
  ['M17 25 Q17 21 21 21 L37 21 Q41 21 41 25 L41 40 L17 40 Z', RED],
  ['M20 25 L38 25 L38 29 L20 29 Z', SKY, 1.8],
  ['M21 34 L37 34', null, 2.4, CREAM],
  ['O23 41 2.6 O35 41 2.6', INK, 1],
);

const towerBridge = doodle(
  ['O0 22 3 O0 2 4', CREAM, 0],
  ['M-41 12 Q-32 16 -25 -7 M41 12 Q32 16 25 -7', null, 5.5],
  ['M-41 12 Q-32 16 -25 -7 M41 12 Q32 16 25 -7', null, 2.4, SKY],
  ['M-40 21 L-40 14 M-34 21 L-34 12 M40 21 L40 14 M34 21 L34 12', null, 2],
  ['M-15 -11 L15 -11 L15 -4 L-15 -4 Z', SKY],
  ['M-9 -10 L-5 -5 L0 -10 L5 -5 L9 -10', null, 1.7, CREAM],
  ['M-43 21 L-13 21 L-13 27 L-43 27 Z M43 21 L13 21 L13 27 L43 27 Z', BLUE],
  ['M-12 26 L-12 20 L-4 8 L0 11 L-7 26 Z M12 26 L12 20 L5 8 L1 11 L7 26 Z', RED, 2.3],
  ['M-28 34 L-27 -18 L-13 -18 L-12 34 Z M12 34 L13 -18 L27 -18 L28 34 Z', STONE],
  ['M-28 -18 L-20 -39 L-12 -18 Z M12 -18 L20 -39 L28 -18 Z', TEAL],
  ['M-20 -39 L-20 -44 M20 -39 L20 -44 M-27 -18 L-27 -25 M-13 -18 L-13 -25 M13 -18 L13 -25 M27 -18 L27 -25', null, 2.4],
  ['M-20 -8 L-20 -12 M20 -8 L20 -12 M-23 3 L-23 -1 M-17 3 L-17 -1 M17 3 L17 -1 M23 3 L23 -1', null, 3],
  ['M-24 27 L-24 16 Q-20 9 -16 16 L-16 27 Z M16 27 L16 16 Q20 9 24 16 L24 27 Z', INK, 1],
  ['M-43 35 Q-35 30 -27 35 Q-18 39 -9 34 Q0 30 9 35 Q18 39 27 34 Q36 30 43 35 L41 43 L-41 43 Z', BLUE],
  ['M-28 40 Q-22 37 -16 40 M8 40 Q14 37 20 40', null, 2, CREAM],
);

const fernsehturm = doodle(
  ['M-42 43 L-42 24 L-29 24 L-29 32 L-22 32 L-22 43 Z', PINK],
  ['M20 43 L20 28 L29 28 L29 19 L42 19 L42 43 Z', YELLOW],
  ['M-38 29 L-37.9 29 M-33 29 L-32.9 29 M-38 36 L-37.9 36 M-33 36 L-32.9 36 M-26 37 L-25.9 37 M33 25 L33.1 25 M38 25 L38.1 25 M33 32 L33.1 32 M38 32 L38.1 32 M25 34 L25.1 34', null, 3.4],
  ['M-3 -2 L3 -2 L5 28 L11 43 L-11 43 L-5 28 Z', CREAM],
  ['M1.5 4 L2.5 30', null, 2, '#c9c4b8'],
  ['M-2 -24 L-1 -44 L1 -44 L2 -24 Z', RED, 2.4],
  ['M-1 -30 L1 -30 M-0.5 -37 L0.5 -37', null, 2.8, CREAM],
  ['O0 -12 13', SKY, 2.8],
  ['M-13 -13 Q0 -9 13 -13 L12.5 -7 Q0 -3 -12.5 -7 Z', RED, 2.2],
  ['M-7 -8.5 L-6.9 -8.5 M0 -7.6 L0.1 -7.6 M7 -8.5 L7.1 -8.5', null, 2.6, CREAM],
  ['M-7 -17 Q-5 -21 -1 -22', null, 2.8, CREAM],
  ['M-40 5 Q-40 -1 -34 -1 Q-31 -7 -26 -2 Q-20 -2 -20 5 Z', CREAM, 2.3],
);

const brandenburgGate = doodle(
  // Quadriga seen head-on: horses turning outwards, winged Victory between them.
  ['M-19 -21 L-18 -28 L-22 -26 L-25 -29 L-18 -36 L-16 -39 L-14 -35 Q-9 -31 -9 -21 Z M19 -21 L18 -28 L22 -26 L25 -29 L18 -36 L16 -39 L14 -35 Q9 -31 9 -21 Z', TEAL, 2.2],
  ['M-2 -31 Q-8 -39 -10 -32 Q-9 -27 -3 -26 Z M2 -31 Q8 -39 10 -32 Q9 -27 3 -26 Z', YELLOW, 2],
  ['M-6 -21 L-3 -32 L3 -32 L6 -21 Z', MINT, 2.2],
  ['O0 -36 3.4', MINT, 2.2],
  ['M-22 -12 L-19 -19 L19 -19 L22 -12 Z', STONE],
  ['M-35 -4 L-35 -12 L35 -12 L35 -4 Z', YELLOW],
  ['M-28 -8 L-24 -8 M-15 -8 L-11 -8 M-2 -8 L2 -8 M11 -8 L15 -8 M24 -8 L28 -8', null, 2.6, RED],
  ['M-32 34 L-32 1 L32 1 L32 34 Z', '#74506a', 1],
  ['M-33 34 L-32.5 2 L-27 2 L-26.5 34 Z M-21.5 34 L-21 2 L-15.5 2 L-15 34 Z M-9.5 34 L-9 2 L-3.5 2 L-3 34 Z M3 34 L3.5 2 L9 2 L9.5 34 Z M15 34 L15.5 2 L21 2 L21.5 34 Z M26.5 34 L27 2 L32.5 2 L33 34 Z', CREAM, 2.1],
  ['M-37 -4 L37 -4 L36 2 L-36 2 Z', STONE],
  ['M-37 34 L37 34 L37 38 L-37 38 Z M-42 38 L42 38 L42 43 L-42 43 Z', STONE, 2.3],
);

const liberty = doodle(
  ['M-20 43 L-17 27 L17 27 L20 43 Z', STONE],
  ['M-12 34 L12 34', null, 2, BROWN],
  ['M-13 27 L-12 20 L12 20 L13 27 Z', YELLOW, 2.3],
  ['M-9 -7 L-21 -25 L-15 -29 L-1 -11 Z', MINT],
  ['M-23 -27 L-13 -32 L-15 -25 L-20 -23 Z', YELLOW, 2.2],
  ['M-21 -29 Q-27 -36 -20 -44 Q-20 -38 -16 -40 Q-11 -35 -15 -31 Z', RED, 2.2],
  ['M-8 -10 Q2 -16 11 -9 Q15 2 12 20 L-12 20 Q-12 3 -8 -10 Z', MINT],
  ['M9 -7 L19 1 L17 8 L8 6 Z', MINT, 2.3],
  ['M14 -9 L24 -6 L20 8 L11 5 Z', CREAM, 2.3],
  ['M17 -4 L20 -3 M16 0 L18.5 1', null, 1.7, BLUE],
  ['M-5 -7 Q0 4 11 9 M-4 3 Q-7 11 -6 18 M2 8 Q0 13 1 18 M8 12 L7 18', null, 2.3, '#247b70'],
  ['M-4 -26 L-8 -33 M0 -28 L-1 -37 M5 -28 L7 -37 M9 -25 L15 -32 M10 -22 L18 -24', null, 2.6],
  ['M-3 -23 Q-4 -10 3 -10 Q10 -10 9 -23 Z', MINT, 2.4],
  ['M-6 -21 Q2 -31 11 -21 L10 -18 Q2 -24 -5 -18 Z', YELLOW, 2.2],
  ['M1 -16 L1.1 -16 M6 -16 L6.1 -16', null, 2.2],
);

const empireState = doodle(
  ['M0 -34 L0 -43.5', null, 2.8],
  ['M-4 -24 L-3 -34 L3 -34 L4 -24 Z', RED, 2.3],
  ['M-9 -16 L-8 -24 L8 -24 L9 -16 Z', YELLOW, 2.4],
  ['M-14 25 L-14 -16 L14 -16 L14 25 Z', SKY],
  ['M-20 27 L-20 4 L-14 4 L-14 27 Z M20 27 L20 4 L14 4 L14 27 Z', BLUE],
  ['M-26 42 L-26 23 L26 23 L26 42 Z', STONE],
  ['M-5 23 L-5 -16 M5 23 L5 -16', null, 2.2],
  ['M-9.5 -10 L-9.5 17 M0 -10 L0 17 M9.5 -10 L9.5 17', null, 2.8, CREAM],
  ['M-20 34 L-20 29 M-13 34 L-13 29 M-6 34 L-6 29 M1 34 L1 29 M20 34 L20 29', null, 2.8],
  ['M5 35 L10 34 L14 28 L26 28 L31 34 L37 35 L37 41 L5 41 Z', YELLOW, 2.4],
  ['M14 34 L16 31 L19 31 L19 34 Z M22 34 L22 31 L25 31 L27 34 Z', CREAM, 1.4],
  ['O13 41 2.8 O30 41 2.8', INK, 1],
  ['M-31 43 L-1 43', null, 3],
);

const windmill = doodle(
  ['M-19 43 L-16 24 L16 24 L19 43 Z', '#cf6a48'],
  ['M-13 24 L-8 -9 L8 -9 L13 24 Z', BROWN],
  ['M-3 -4 L-5 22 M4 -4 L6 22', null, 1.9],
  ['M-10 -8 Q-9 -21 1 -21 Q10 -20 10 -8 Z', TEAL],
  ['M-22 21 L22 21 L21 26 L-21 26 Z', CREAM, 2.3],
  ['M-4 43 L-4 35 Q0 30 4 35 L4 43 Z', GREEN, 2.2],
  ['M-12 37 L-12 33 M12 37 L12 33', null, 3.2, CREAM],
  ['M0 9 L0 14', null, 4.4, YELLOW],
  ['M3 -17 L25 -43 L33 -36 L8 -13 Z M3 -8 L29 14 L22 22 L-2 -3 Z M-3 -7 L-25 19 L-33 12 L-8 -11 Z M-3 -16 L-28 -37 L-21 -44 L2 -21 Z', CREAM, 2.4],
  ['M12 -25 L16 -22 M17 -31.5 L22 -27.5 M22 -37 L27.5 -33 M11 1 L7 5 M17.5 6 L13 11 M23 11 L18.5 16.5 M-11.5 1 L-16 -2 M-17 7.5 L-22 3.5 M-22 13 L-27.5 9 M-11 -24.5 L-7 -29 M-17 -29.5 L-13 -34 M-22.5 -34.5 L-18.5 -39', null, 2.2, RED],
  ['M-28 15 L28 -39 M-25 -41 L25 17', null, 2.6],
  ['O0 -12 3.6', YELLOW, 2.3],
  ['M-36 43 L-19 43 M19 43 L36 43', null, 3, GREEN],
);

const canalHouses = doodle(
  // Stepped, bell and spout gables.
  ['M-40 32 L-39 -14 L-35 -14 L-35 -21 L-31 -21 L-31 -28 L-22 -28 L-22 -21 L-18 -21 L-18 -14 L-14 -14 L-14 32 Z', RED],
  ['M14 32 L14 -11 L20 -11 L24 -30 L31 -30 L35 -11 L40 -11 L40 32 Z', BLUE],
  ['M-14 32 L-14 -18 C-6 -19 -9 -31 -5 -35 Q0 -42 5 -35 C9 -31 6 -19 14 -18 L14 32 Z', YELLOW],
  ['M-7 -18 Q0 -22 7 -18', null, 2.6, CREAM],
  ['O0 -29 2.8 O-26.5 -20 2.6 O27.5 -20 2.8', CREAM, 2],
  ['M-34 -7 L-29 -7 L-29 1 L-34 1 Z M-24 -7 L-19 -7 L-19 1 L-24 1 Z M-34 7 L-29 7 L-29 15 L-34 15 Z M-24 7 L-19 7 L-19 15 L-24 15 Z M-8 -12 L-3 -12 L-3 -3 L-8 -3 Z M3 -12 L8 -12 L8 -3 L3 -3 Z M-8 3 L-3 3 L-3 12 L-8 12 Z M3 3 L8 3 L8 12 L3 12 Z M20 -5 L25 -5 L25 3 L20 3 Z M30 -5 L35 -5 L35 3 L30 3 Z M20 9 L25 9 L25 17 L20 17 Z M30 9 L35 9 L35 17 L30 17 Z', CREAM, 1.9],
  ['M-31 32 L-31 21 L-23 21 L-23 32 Z', TEAL, 2.1],
  ['M-4 32 L-4 19 L4 19 L4 32 Z', RED, 2.1],
  ['M24 32 L24 22 L31 22 L31 32 Z', YELLOW, 2.1],
  ['M-43 34 Q-35 30 -27 34 Q-18 38 -9 34 Q0 30 9 34 Q18 38 27 34 Q36 30 43 34 L41 43 L-41 43 Z', TEAL],
  ['M-31 39 Q-25 36 -19 39 M-3 39 Q3 42 9 39 M20 39 Q26 37 32 39', null, 2.1, CREAM],
);

const puertaDeAlcala = doodle(
  ['M-6 -27 L-10 -36 Q-9 -42 -4 -39 L0 -43 L4 -39 Q9 -42 10 -36 L6 -27 Z', YELLOW, 2.3],
  ['M-3 -36 L3 -36 L2 -30 L0 -28 L-2 -30 Z', RED, 1.7],
  ['M-17 -7 L-17 -19 L17 -19 L17 -7 Z', STONE],
  ['M-19 -19 Q0 -34 19 -19 Z', CREAM],
  ['M-10 -13 L10 -13', null, 2.8, BROWN],
  ['M-37 -8 L-37 -14 M-29 -8 L-29 -14 M29 -8 L29 -14 M37 -8 L37 -14', null, 4.4],
  ['M-41 33 L-41 -3 L41 -3 L41 33 Z', STONE],
  ['M-43 -8 L43 -8 L42 -2 L-42 -2 Z', CREAM],
  ['M-7 33 L-7 12 Q0 0 7 12 L7 33 Z M-23 33 L-23 14 Q-17 4 -11 14 L-11 33 Z M11 33 L11 14 Q17 4 23 14 L23 33 Z M-37 33 L-37 17 L-29 17 L-29 33 Z M29 33 L29 17 L37 17 L37 33 Z', '#6fb7dc', 2.4],
  ['M-26 1 L-26 32 M-9 1 L-9 32 M9 1 L9 32 M26 1 L26 32', null, 2.2, CREAM],
  ['M-36 9 L-30 9 M30 9 L36 9', null, 2.8, BROWN],
  ['M-43 43 Q-44 34 -34 35 Q-26 31 -18 35 Q-8 31 0 35 Q9 31 18 35 Q27 31 34 35 Q44 34 43 43 Z', GREEN],
  ['M-35 39 L-34.9 39 M-15 39 L-14.9 39 M5 39 L5.1 39 M25 39 L25.1 39', null, 4.4, RED],
  ['M-25 39 L-24.9 39 M-5 39 L-4.9 39 M15 39 L15.1 39 M35 39 L35.1 39', null, 4.4, YELLOW],
);

const bearAndTree = doodle(
  ['O6 24 4', CREAM, 0],
  ['M14 36 C17 20 11 10 15 -8 L22 -8 C20 8 23 22 24 36 Z', BROWN],
  ['M4 -8 Q-6 -13 -1 -22 Q-3 -33 8 -34 Q14 -45 24 -38 Q36 -40 37 -29 Q45 -22 38 -14 Q35 -5 25 -8 Q14 -2 4 -8 Z', GREEN],
  ['M8 -25 Q11 -30 16 -28 M26 -31 Q31 -32 32 -27 M18 -14 Q23 -11 27 -15', null, 2.3, '#b9dc8a'],
  ['O7 -16 3 O18 -21 3 O30 -19 3 O21 -33 3', RED, 1.9],
  // The bear reaches up on its hind legs, muzzle towards the berries.
  ['O-23 -23 4.2 O-12 -26 3.6', '#8a5034', 2.4],
  ['M-26 13 Q-37 17 -36 9', null, 4.6],
  ['M-25 -13 C-28 -23 -17 -28 -10 -22 L-1 -20 Q3 -16 -1 -13 L-9 -10 C-8 -7 -7 -5 -5 -4 L11 -5 Q17 -2 12 3 L-4 6 C-3 14 -4 18 -4 22 L4 31 Q8 36 2 37 L-25 37 C-34 26 -32 4 -25 -13 Z', '#a9623c'],
  ['M-7 9 L10 11 Q15 14 10 17 L-7 17', '#a9623c', 2.4],
  ['M-12 23 Q-20 21 -21 30 M-24 1 Q-26 9 -25 15', null, 2.3, '#e7a56c'],
  ['M-14 -18 L-13.9 -18', null, 3.4],
  ['M-0.5 -18 L-0.4 -18', null, 4],
  ['M-36 43 L-34 37 L35 37 L37 43 Z', STONE],
);

const sagradaFamilia = doodle(
  ['M-6 10 C-6 -14 -3 -30 0 -38 C3 -30 6 -14 6 10 Z', STONE],
  ['M-37 26 C-37 2 -34 -10 -31 -17 C-28 -10 -25 2 -25 26 Z M25 26 C25 2 28 -10 31 -17 C34 -10 37 2 37 26 Z', '#eab676'],
  ['M-24 26 C-24 -6 -20 -20 -16 -29 C-12 -20 -9 -6 -9 26 Z M9 26 C9 -6 12 -20 16 -29 C20 -20 24 -6 24 26 Z', '#eab676'],
  ['M0 -36 L0 -43.5 M-3 -40.5 L3 -40.5', null, 2.8],
  ['O-16 -31 3.4 O31 -19 3.2', RED, 2.1],
  ['O16 -31 3.4 O-31 -19 3.2', TEAL, 2.1],
  ['M-16 -17 L-16 -12 M-16 -6 L-16 -1 M16 -17 L16 -12 M16 -6 L16 -1 M-31 -4 L-31 0 M-31 6 L-31 10 M31 -4 L31 0 M31 6 L31 10 M0 -23 L0 -18', null, 3.2],
  ['M-39 42 L-38 21 L-26 11 L-20 18 L0 -2 L20 18 L26 11 L38 21 L39 42 Z', STONE],
  ['O0 14 6', BLUE, 2.4],
  ['M0 9 L0 19 M-5 14 L5 14', null, 1.8, YELLOW],
  ['M-7 42 L-7 31 Q0 20 7 31 L7 42 Z', RED, 2.3],
  ['M-28 42 L-28 33 Q-22 24 -16 33 L-16 42 Z', TEAL, 2.3],
  ['M16 42 L16 33 Q22 24 28 33 L28 42 Z', YELLOW, 2.3],
  ['M0 42 L0 31', null, 1.8],
  ['M-42 43 L42 43', null, 3],
);

const LIZARD = 'M-15 -19 C2 -23 18 -13 7 1 C-4 13 -14 21 -1 30';
const TAIL = 'M-1 30 C10 37 26 31 27 20 C28 12 19 12 19 18';
const LEGS = 'M-4 -19 L3 -33 L10 -31 M3 -33 L9 -38 M1 -8 L-12 0 L-19 -3 M-12 0 L-18 6 M8 0 L23 4 L29 -1 M23 4 L30 8 M-5 15 L-20 15 L-27 11 M-20 15 L-25 22';
const guellSalamander = doodle(
  ['O11 22 8', CREAM, 0],
  [LEGS, null, 9],
  [LEGS, null, 4.4, YELLOW],
  [TAIL, null, 9.5],
  [LIZARD, null, 20],
  [TAIL, null, 5, BLUE],
  [LIZARD, null, 15, TEAL],
  ['M-10 -26 C-15 -35 -25 -33 -30 -27 C-34 -24 -42 -22 -42 -17 C-42 -11 -34 -12 -29 -10 C-23 -7 -15 -7 -11 -13', TEAL, 2.6],
  ['M-31 -20 Q-25 -22 -18 -19', null, 2.6, YELLOW],
  ['O-22 -29.5 3.6 O-21 -10.5 3.6', YELLOW, 2.2],
  ['O-23 -29.5 1 O-22 -10.5 1', INK, 0.8],
  ['M-38 -19 L-37.9 -19 M-37 -15.5 L-36.9 -15.5', null, 1.9],
  ['M-7 -21 L-6 -18 M11 -10 L8 -7 M-6 13 L-3 16', null, 5, CREAM],
  ['M3 -18 L4 -15 M6 -1 L3 -3 M-8 21 L-5 23', null, 5, RED],
  ['M8 -14 L9 -13 M0 7 L1 9 M-1 28 L0 29', null, 5, YELLOW],
);

export const drawTitle = makeTitle(parse,trace,INK)

export const landmarks = {
  geneva: [
    { point: [6.15597, 46.20739], draw: jetDEau },
    { point: [6.14864, 46.20105], draw: saintPierre },
  ],
  paris: [
    { point: [2.29448, 48.85826], draw: eiffel },
    { point: [2.34305, 48.88671], draw: sacreCoeur },
  ],
  london: [
    { point: [-0.12463, 51.50071], draw: bigBen },
    { point: [-0.07541, 51.50548], draw: towerBridge },
  ],
  berlin: [
    { point: [13.40945, 52.52082], draw: fernsehturm },
    { point: [13.3777, 52.51628], draw: brandenburgGate },
  ],
  newyork: [
    { point: [-74.0445, 40.68925], draw: liberty },
    { point: [-73.98566, 40.74844], draw: empireState },
  ],
  amsterdam: [
    { point: [4.92631, 52.36669], draw: windmill }, // De Gooyer
    { point: [4.8981, 52.3761], draw: canalHouses }, // Damrak waterfront
  ],
  madrid: [
    { point: [-3.68872, 40.41999], draw: puertaDeAlcala },
    { point: [-3.70262, 40.41702], draw: bearAndTree }, // Puerta del Sol
  ],
  barcelona: [
    { point: [2.17436, 41.40363], draw: sagradaFamilia },
    { point: [2.1531, 41.4137], draw: guellSalamander }, // Park Güell stairway
  ],
};

const paints = {doodle,INK,CREAM,STONE,RED,YELLOW,BLUE,SKY,TEAL,MINT,GREEN,PINK,BROWN}
const symbols=worldArt(paints)
for(const [id,places] of Object.entries(sights)){
  landmarks[id]=places.map(({point,kind,name})=>({point,name,draw:symbols[kind],scale:.84}))
}
for(const collection of [iberia,canals,metro,leman]){
  for(const [city,icons] of Object.entries(collection(paints))){
    landmarks[city].push(...icons.map(icon=>({...icon,scale:.76})))
  }
}
