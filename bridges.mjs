// One named sight per city, Porto to Lima, in the style and ±43 box of landmarks.mjs.
export default function bridges({ doodle, INK, CREAM, STONE, RED, YELLOW, BLUE, SKY, TEAL, MINT, GREEN, PINK, BROWN }) {
  const BRICK = '#c9744c';
  const GREY = '#d8d5cc';
  const LEAF = '#b9dc8a';

  // Round-headed openings standing on y, w either side of each x.
  const arches = (xs, y, w, h) => xs.map((x) => `M${x - w} ${y} L${x - w} ${y - h + w} Q${x - w} ${y - h} ${x} ${y - h} Q${x + w} ${y - h} ${x + w} ${y - h + w} L${x + w} ${y} Z`).join(' ');
  const bars = (xs, top, bottom) => xs.map((x) => `M${x} ${top} L${x} ${bottom}`).join(' ');
  const water = (y) => [`M-43 ${y} Q-35 ${y - 4} -27 ${y} Q-18 ${y + 4} -9 ${y} Q0 ${y - 4} 9 ${y} Q18 ${y + 4} 27 ${y} Q36 ${y - 4} 43 ${y} L41 43 L-41 43 Z`, BLUE];
  const palm = (x, y, base) => [
    [`M${x} ${y} L${x} ${base}`, null, 5],
    [`M${x} ${y} L${x} ${base}`, null, 2, BROWN],
    [`M${x} ${y} Q${x - 8} ${y - 8} ${x - 10} ${y + 3} Q${x - 5} ${y - 1} ${x - 4} ${y + 6} Q${x - 1} ${y + 1} ${x} ${y} Q${x + 1} ${y + 1} ${x + 4} ${y + 6} Q${x + 5} ${y - 1} ${x + 10} ${y + 3} Q${x + 8} ${y - 8} ${x} ${y} Z`, GREEN, 2],
  ];

  // Metro on the top deck, road on the lower one, port barrels on the river.
  const domLuis = doodle(
    ['M-25 -29 L-25 -40 Q-25 -42 -22 -42 L18 -42 Q24 -41 25 -29 Z', YELLOW, 2.3],
    ['M-20 -33 L-20 -38 L-12 -38 L-12 -33 Z M-8 -33 L-8 -38 L0 -38 L0 -33 Z M4 -33 L4 -38 L12 -38 L12 -33 Z', SKY, 1.7],
    [bars([-35, 35], -23, 12), null, 3],
    ['M-41 35 C-31 -7 -15 -20 0 -20 C15 -20 31 -7 41 35 L29 35 C23 5 12 -10 0 -10 C-12 -10 -23 5 -29 35 Z', TEAL],
    ['M-35 28 L-27 19 L-29 9 L-20 8 L-20 -5 L-11 -3 L-8 -17 L0 -11 L8 -17 L11 -3 L20 -5 L20 8 L29 9 L27 19 L35 28', null, 1.9],
    [bars([-14, -5, 5, 14], -7, 14), null, 1.9],
    ['M-43 -29 L43 -29 L43 -22 L-43 -22 Z M-43 13 L43 13 L43 19 L-43 19 Z', MINT],
    ['M-38 -25.5 L38 -25.5', null, 1.8],
    water(36),
    ['M-1 32 L-1 21 L16 23 L15 31 Z', CREAM, 2.1],
    ['M-22 29 Q-18 36 -8 35 L10 35 Q19 34 22 27 Q21 39 12 41 L-11 41 Q-20 39 -22 29 Z', BROWN, 2.3],
    ['O-9 32 3.4 O-3 32 3.4', BRICK, 1.8],
  );

  // The four re-erected Doric columns of the Temple of Pythian Apollo.
  const pythianApollo = doodle(
    ['O27 -34 6', YELLOW],
    ['M15 -37 L17 -36.5 M20 -44 L21.5 -42.5 M34 -44 L32.5 -42.5 M39 -37 L37 -36.5', null, 2.4, RED],
    ['M-32 34 L-30 -15 L-21 -15 L-19 34 Z M-15 34 L-13 -15 L-4 -15 L-2 34 Z M2 34 L4 -15 L13 -15 L15 34 Z M19 34 L21 -15 L30 -15 L32 34 Z', CREAM],
    [bars([-27.5, -23.5, -10.5, -6.5, 6.5, 10.5, 23.5, 27.5], -7, 31), null, 1.8, BROWN],
    ['M-33 -20 L-18 -20 L-21 -14 L-30 -14 Z M-16 -20 L-1 -20 L-4 -14 L-13 -14 Z M1 -20 L16 -20 L13 -14 L4 -14 Z M18 -20 L33 -20 L30 -14 L21 -14 Z', STONE, 2.2],
    ['M-35 -20 L-35 -36 L-25 -38 L-10 -36 L-7 -31 L9 -31 L12 -27 L35 -26 L35 -20 Z', STONE],
    ['M-35 -27 L-9 -27 M-29 -27 L-29 -33 M-22 -27 L-22 -33 M-15 -27 L-15 -33', null, 1.9],
    ['M-38 34 L38 34 L38 39 L-38 39 Z', STONE],
    ['M-43 43 Q-41 35 -34 39 Q-28 35 -24 43 Z M17 43 Q21 36 27 39 Q36 33 43 43 Z', GREEN],
    ['M-22 43 L16 43', null, 2.6],
  );

  // Two complete tiers and the surviving four-arch "ala" of the outer ring.
  const veronaArena = doodle(
    ['M-40 4 L-39 -32 L-31 -34 L-22 -31 L-13 -34 L-5 -32 L-3 4 Z', STONE],
    [arches([-34, -26, -17, -9], -13, 2.6, 13), SKY, 1.9],
    ['M-39 -9 L-4 -9', null, 2],
    ['M-41 37 L-41 -3 Q0 5 41 -3 L41 37 Q0 45 -41 37 Z', PINK],
    ['M-41 -3 Q0 -11 41 -3 Q0 5 -41 -3 Z', CREAM, 2.2],
    ['M-41 17 Q0 24 41 17', null, 2.2],
    [`${arches([-34, 34], 14, 3, 12)} ${arches([-21, 21], 16, 3.5, 12)} ${arches([-7, 7], 17, 4, 12)}`, BROWN, 2],
    [`${arches([-34, 34], 37, 3, 14)} ${arches([-21, 21], 39, 3.5, 14)} ${arches([-7, 7], 40, 4, 14)}`, INK, 1.6],
    ['M-28 22 L-28 27 M-14 24 L-14 29 M14 24 L14 29 M28 22 L28 27', null, 1.8, CREAM],
    ['M12 -14 L12 -31 L24 -34 L24 -17', null, 2.6],
    ['O9.5 -13 3 O21.5 -16 3', RED, 2],
  );

  // Red Thê Húc bridge over to the island on Hoàn Kiếm lake.
  const ngocSon = doodle(
    ['M-3 5 Q-14 -2 -8 -13 Q-9 -26 5 -27 Q11 -40 24 -34 Q38 -37 40 -23 Q46 -13 40 5 Z', GREEN],
    ['M7 28 L7 8 L38 8 L38 28 Z M12 0 L12 -12 L33 -12 L33 0 Z', YELLOW],
    ['O22.5 18 6.5', CREAM, 2.3],
    ['M22.5 12 L22.5 24 M16.5 18 L28.5 18', null, 1.8, RED],
    ['M16 -2 L16 -9 L20 -9 L20 -2 Z M25 -2 L25 -9 L29 -9 L29 -2 Z', RED, 1.8],
    ['M0 5 Q7 5 11 -3 L34 -3 Q38 5 43 5 L40 11 L4 11 Z M4 -15 Q12 -16 16 -25 L29 -25 Q33 -16 41 -15 L37 -10 L8 -10 Z', BRICK],
    ['M13 6 L15 1 M22 6 L22 1 M31 6 L30 1 M18 -15 L20 -21 M27 -15 L25 -21', null, 1.8, CREAM],
    ['M-41 35 L-41 23 M-31 35 L-31 17 M-20 35 L-20 13 M-9 35 L-9 13 M1 35 L1 17', null, 4.6],
    ['M-41 35 L-41 23 M-31 35 L-31 17 M-20 35 L-20 13 M-9 35 L-9 13 M1 35 L1 17', null, 1.8, RED],
    ['M-43 21 Q-15 1 8 20 L8 27 Q-15 9 -43 28 Z', RED],
    ['M-43 13 Q-15 -7 8 12', null, 2.6],
    ['M-41 20 L-41 12 M-33 15 L-33 8 M-25 11 L-25 4 M-16 9 L-16 2 M-7 11 L-7 4 M1 15 L1 8', null, 2.4],
    ['M3 34 Q6 26 14 28 L41 28 L43 35 Z', LEAF],
    ['M-43 35 Q-34 31 -25 35 Q-15 39 -5 35 Q5 31 15 35 Q29 39 43 34 L41 43 L-41 43 Z', TEAL],
    ['M-32 40 L-23 40 M8 40 L18 40', null, 2, CREAM],
  );

  // Pei's stacked blocks, with the two "eyes" under the top cube.
  const islamicArt = doodle(
    ['M-7 -36 L-7 -42 L7 -42 L7 -36 Z', STONE, 2.2],
    ['M-14 -15 L-14 -36 L14 -36 L14 -15 Z', CREAM],
    ['M5 -15 L5 -36 L14 -36 L14 -15 Z', STONE, 2],
    ['M-11 -22 Q-7 -31 -3 -22 Z M7 -22 Q9.5 -31 12 -22 Z', INK, 1.6],
    ['M-20 -1 L-20 -11 L-13 -17 L13 -17 L20 -11 L20 -1 Z', CREAM],
    ['M-20 -11 L-10 -11 L-13 -17 M20 -11 L10 -11 L13 -17 M-10 -11 L-10 -1 M10 -11 L10 -1', null, 2],
    ['M-29 14 L-29 -2 L29 -2 L29 14 Z', CREAM],
    ['M12 14 L12 -2 L29 -2 L29 14 Z M-29 14 L-29 -2 L-20 -2 L-14 14 Z', STONE, 2],
    ['M-38 33 L-38 13 L38 13 L38 33 Z', CREAM],
    ['M20 33 L20 13 L38 13 L38 33 Z M-38 33 L-38 13 L-27 13 L-20 33 Z', STONE, 2],
    [arches([-10, 0, 10], 33, 3.4, 13), SKY, 2],
    ['M-5 4 L-5 9 M1 4 L1 9 M7 4 L7 9 M27 20 L27 26 M32 20 L32 26', null, 2.2],
    water(35),
    ...palm(-36, 13, 34),
    ['M21 35 L21 14 Q33 23 34 32 L21 32 Z', RED, 2.1],
    ['M10 33 L39 32 Q36 41 29 41 L18 41 Q13 40 10 33 Z', BROWN, 2.3],
  );

  const indiaGate = doodle(
    ['M-43 38 Q-46 25 -37 23 Q-34 13 -26 20 L-22 38 Z M43 38 Q46 25 37 23 Q34 13 26 20 L22 38 Z', GREEN],
    ['M-9 -37 Q0 -46 9 -37 Z', STONE, 2.2],
    ['M-15 -31 L-15 -37 L15 -37 L15 -31 Z M-21 -25 L-21 -31 L21 -31 L21 -25 Z', STONE],
    ['M-25 38 L-25 -20 L25 -20 L25 38 Z', STONE],
    ['M-29 -20 L-27 -26 L27 -26 L29 -20 Z', BRICK, 2.4],
    ['M-12 38 L-12 3 Q-12 -10 0 -10 Q12 -10 12 3 L12 38 Z', SKY],
    ['M-25 3 L-12 3 M12 3 L25 3 M-25 31 L-12 31 M12 31 L25 31', null, 2.1],
    ['M-21 25 L-21 11 L-16 11 L-16 25 Z M16 25 L16 11 L21 11 L21 25 Z', CREAM, 1.8],
    ['O-18.5 -7 3 O18.5 -7 3', YELLOW, 1.9],
    ['M-7 -15 L7 -15', null, 2.2, BROWN],
    ['M-43 38 L43 38 L41 43 L-41 43 Z', BRICK],
    // An auto-rickshaw on Kartavya Path.
    ['M14 36 L16 24 Q17 21 21 21 L32 21 Q35 22 36 29 L40 31 L40 37 L14 37 Z', YELLOW, 2.2],
    ['M16 24 Q17 20 21 20 L32 20 Q35 21 35 25 Z', GREEN, 2],
    ['M20 32 L20 26 L27 26 L27 32 Z', INK, 1],
    ['O20 38 3 O35 38 3', CREAM, 2.1],
  );

  // San Petronio: marble as far as the money went, bare brick above.
  const piazzaMaggiore = doodle(
    ['M27 35 L27 0 L27 -7 L31 -7 L31 -3 L35 -3 L35 -7 L39 -7 L39 -3 L43 -3 L43 35 Z', RED, 2.4],
    [arches([35], 12, 2.8, 9), CREAM, 1.8],
    [arches([35], 35, 4, 14), INK, 1.6],
    ['M-40 35 L-40 -10 L-28 -17 L-28 -13 L-14 -21 L-14 -33 L0 -42 L14 -33 L14 -21 L28 -13 L28 35 Z', BRICK],
    ['M-28 -13 L-28 12 M-14 -21 L-14 12 M14 -21 L14 12', null, 2.4],
    ['O0 -25 4.5', INK, 1.5],
    ['O-21 -3 3.8 O21 -3 3.8', INK, 1.5],
    ['M-9 -15 L-4 -15 M3 -12 L8 -12 M-7 -6 L-1 -6 M4 -3 L9 -3 M-37 -3 L-32 -3 M-36 4 L-31 4 M-23 -11 L-19 -11 M18 -11 L22 -11 M-3 -34 L2 -34', null, 1.9, STONE],
    ['M-40 35 L-40 12 L-28 12 L-28 9 L-14 9 L-14 4 L14 4 L14 9 L28 9 L28 35 Z', CREAM],
    ['M-37 18 L-31 18 M-37 26 L-31 26 M-13 11 L-9 11 M9 11 L13 11 M-14 26 L-9 26 M9 26 L13 26', null, 2.4, PINK],
    ['M-28 12 L-28 35 M-14 9 L-14 35 M14 9 L14 35', null, 2],
    ['M-9 35 L-9 18 L0 7 L9 18 L9 35 Z M-26 35 L-26 21 L-21 14 L-16 21 L-16 35 Z M16 35 L16 21 L21 14 L26 21 L26 35 Z', PINK, 2],
    [`${arches([0], 35, 4.5, 16)} ${arches([-21, 21], 35, 2.4, 12)}`, BROWN, 1.8],
    ['M-43 35 L43 35 L43 39 L-43 39 Z', STONE, 2.3],
    ['M-42 43 L42 43', null, 2.6],
  );

  // Al Faisaliah: a golden glass ball held where the four corner beams close in.
  const faisaliah = doodle(
    ['M0 -36 L0 -45', null, 2.4],
    ['M-21 36 C-20 9 -13 -20 0 -39 C13 -20 20 9 21 36 Z', GREY],
    ['M-14 35 C-13 17 -11 3 -7 -8 L7 -8 C11 3 13 17 14 35 Z', SKY],
    ['M-10 2 L10 2 M-12 12 L12 12 M-13 23 L13 23', null, 4.6],
    ['M-10 2 L10 2 M-12 12 L12 12 M-13 23 L13 23', null, 1.8, CREAM],
    ['M-9 -4 L10 11 M9 -4 L-10 11 M-11 14 L12 33 M11 14 L-12 33', null, 1.6, BLUE],
    ['O0 -16 8.5', YELLOW],
    ['M-8 -16 L8 -16 M0 -24 Q-6 -16 0 -8 Q6 -16 0 -24', null, 1.7],
    ['M-32 38 L-32 30 Q0 20 32 30 L32 38 Z', CREAM],
    [bars([-25, -17, -9, 9, 17, 25], 31, 35), null, 2.4, BLUE],
    [arches([0], 38, 4, 9), TEAL, 2],
    ...palm(-34, 17, 38),
    ...palm(34, 17, 38),
    ['M-43 38 L43 38 L41 43 L-41 43 Z', STONE],
  );

  const notreDame = doodle(
    ['M-13 35 L-13 -15 L13 -15 L13 35 Z', GREY],
    ['M-13 -15 L-13 -20 L-8 -20 L-8 -17 L-3 -17 L0 -24 L3 -17 L8 -17 L8 -20 L13 -20 L13 -15 Z', CREAM, 2.2],
    ['M-34 35 L-34 -36 L-13 -36 L-13 35 Z M13 35 L13 -36 L34 -36 L34 35 Z', GREY],
    ['M-35 -36 L-35 -43 L-30 -43 L-30 -39 L-26 -39 L-26 -43 L-21 -43 L-21 -39 L-17 -39 L-17 -43 L-12 -43 L-12 -36 Z M12 -36 L12 -43 L17 -43 L17 -39 L21 -39 L21 -43 L26 -43 L26 -39 L30 -39 L30 -43 L35 -43 L35 -36 Z', CREAM, 2.2],
    ['M-28 -15 L-28 -27 L-23.5 -32 L-19 -27 L-19 -15 Z M19 -15 L19 -27 L23.5 -32 L28 -27 L28 -15 Z', INK, 1.6],
    ['M-27 -21 L-20 -21 M20 -21 L27 -21', null, 1.8, CREAM],
    ['M-34 -10 L34 -10 M-34 8 L34 8', null, 2.2],
    ['M-26 4 L-26 -3 L-23.5 -7 L-21 -3 L-21 4 Z M21 4 L21 -3 L23.5 -7 L26 -3 L26 4 Z', BLUE, 1.8],
    ['M-10 4 L-10 -3 L-8 -6 L-6 -3 L-6 4 Z M-2 4 L-2 -3 L0 -6 L2 -3 L2 4 Z M6 4 L6 -3 L8 -6 L10 -3 L10 4 Z', CREAM, 1.7],
    ['M-12 35 L-12 19 L-8 12 L-4 19 L-4 35 Z M-4 35 L-4 19 L0 12 L4 19 L4 35 Z M4 35 L4 19 L8 12 L12 19 L12 35 Z', BLUE, 2],
    ['M-27 35 L-27 23 L-23.5 17 L-20 23 L-20 35 Z M20 35 L20 23 L23.5 17 L27 23 L27 35 Z', RED, 1.9],
    ['M-37 35 L37 35 L37 39 L-37 39 Z', STONE, 2.2],
    ['M-38 41 L-38 30 M38 41 L38 30', null, 2.6],
    ['M-38 34 Q-46 32 -43 24 Q-43 16 -37 17 Q-30 18 -31 25 Q-29 33 -38 34 Z M38 34 Q46 32 43 24 Q43 16 37 17 Q30 18 31 25 Q29 33 38 34 Z', '#ef8a3a', 2.3],
    ['M-43 43 L43 43', null, 2.6],
  );

  const palaceOfCulture = doodle(
    ['M0 -34 L0 -46', null, 2.4],
    ['M-3 -31 L0 -40 L3 -31 Z', YELLOW, 2],
    ['M-5 -24 L-5 -31 L5 -31 L5 -24 Z', STONE, 2.2],
    ['M-9 -13 L-9 -24 L9 -24 L9 -13 Z', STONE],
    ['M-9 -24 L-9 -28 M9 -24 L9 -28 M-13 -13 L-13 -18 M13 -13 L13 -18', null, 2.2],
    ['O0 -18.5 4', CREAM, 2],
    ['M0 -21 L0 -18.5 L2 -18', null, 1.6],
    ['M-13 26 L-13 -13 L13 -13 L13 26 Z', STONE],
    [bars([-8, -3, 3, 8], -8, 20), null, 2.3, BROWN],
    ['M-22 28 L-22 7 L-13 7 L-13 28 Z M13 28 L13 7 L22 7 L22 28 Z', STONE],
    ['M-22 7 L-22 3 M-17.5 7 L-17.5 2 M17.5 7 L17.5 2 M22 7 L22 3', null, 2.1],
    [bars([-17.5, 17.5], 12, 21), null, 2.4, BROWN],
    ['M-39 38 L-39 17 L-25 17 L-25 24 L25 24 L25 17 L39 17 L39 38 Z', CREAM],
    ['M-41 17 L-36 12 L-28 12 L-23 17 Z M23 17 L28 12 L36 12 L41 17 Z', TEAL, 2.2],
    [bars([-35, -29, -20, -14, 14, 20, 29, 35], 24, 33), null, 2.5, BLUE],
    [arches([-6, 0, 6], 38, 2, 9), RED, 1.7],
    ['M-43 38 L43 38 L41 43 L-41 43 Z', GREEN],
  );

  // The thatched stage, with a food cart pulled up for the evening.
  const palapas = doodle(
    [bars([-32, -18, 18, 30], 5, 34), null, 5],
    [bars([-32, -18, 18, 30], 5, 34), null, 1.8, BROWN],
    ['M-29 32 L-29 8 L27 8 L27 32 Z', TEAL, 2.2],
    ['M-24 9 Q-18 21 -25 31 M22 9 Q17 21 23 31', null, 2, CREAM],
    ['M-4 -40 L4 -40 C9 -23 25 -7 42 4 L37 10 L30 7 L25 12 L18 8 L12 13 L6 9 L0 14 L-6 9 L-12 13 L-18 8 L-25 12 L-30 7 L-37 10 L-42 4 C-25 -7 -9 -23 -4 -40 Z', YELLOW],
    ['M-5 -40 Q0 -46 5 -40 L6 -34 L-6 -34 Z', BROWN, 2.2],
    ['M-9 -21 L-3 -18 L1 -22 L6 -18 L11 -21 M-21 -8 L-14 -5 L-8 -9 L-1 -5 L6 -9 L13 -5 L20 -8', null, 2],
    ['M-32 1 L-27 -2 M-19 3 L-17 -1 M-6 4 L-5 0 M8 4 L7 0 M20 3 L18 -1 M32 1 L28 -2 M-5 -26 L-3 -30 M4 -25 L3 -29', null, 1.9, BROWN],
    ['M-37 32 L36 32 L36 39 L-37 39 Z', STONE],
    // Singer and marimba.
    ['O-12 17 3', BROWN, 1.9],
    ['M-15 32 L-14 21 L-10 21 L-9 32 Z', RED, 1.9],
    ['M-5 32 L-3 24 M9 32 L7 24 M-6 24 L10 24', null, 2.6],
    ['M15 39 L15 27 L38 27 L38 39 Z', PINK, 2.3],
    ['M12 27 L15 19 L38 19 L41 27 Z', RED, 2.3],
    ['M20 26 L21 20 M27 26 L27 20 M34 26 L33 20', null, 2.6, CREAM],
    ['O20 40 3 O33 40 3', CREAM, 2.1],
    ['M-42 43 L42 43', null, 2.6, GREEN],
  );

  const casaRosada = doodle(
    ['M0 -23 L0 -44', null, 2.5],
    ['M1 -44 Q8 -47 18 -43 L18 -32 Q9 -36 1 -32 Z', SKY, 2.2],
    ['M2 -38 Q9 -41 17 -37.5', null, 3.4, CREAM],
    ['O9 -38.7 1.3', YELLOW, 0],
    ['M-40 -16 L-37 -23 L-17 -23 L-14 -16 Z M14 -16 L17 -23 L37 -23 L40 -16 Z', BROWN, 2.4],
    ['M-38 36 L-38 -16 L-12 -16 L-12 36 Z M12 36 L12 -16 L38 -16 L38 36 Z', PINK],
    ['M-13 36 L-13 -17 L13 -17 L13 36 Z', '#ee8a8c'],
    ['M-15 -17 L0 -26 L15 -17 Z', CREAM, 2.3],
    ['M-8 36 L-8 0 Q-8 -11 0 -11 Q8 -11 8 0 L8 36 Z', CREAM, 2.3],
    ['M-5 36 L-5 23 Q0 16 5 23 L5 36 Z', BROWN, 2],
    ['M-7 12 L7 12 M-4 12 L-4 2 M0 12 L0 0 M4 12 L4 2', null, 2],
    [arches([-32, -25, -18, 18, 25, 32], -2, 2.2, 10), CREAM, 1.8],
    [arches([-32, -25, -18, 18, 25, 32], 16, 2.2, 11), GREEN, 1.8],
    [arches([-32, -25, -18, 18, 25, 32], 34, 2.2, 10), BROWN, 1.7],
    ['M-35 1 L-15.5 1 M15.5 1 L35 1 M-35 20 L-15.5 20 M15.5 20 L35 20', null, 2.6, CREAM],
    ['M-40 -16 L-12 -16 M12 -16 L40 -16', null, 2.4],
    ...palm(-39, 17, 38),
    ...palm(39, 17, 38),
    ['M-43 38 Q-30 34 -15 37 L15 37 Q30 34 43 38 L41 43 L-41 43 Z', GREEN],
  );

  // Swallow-tail ridges and green tiles, stepping up towards the rear hall.
  const oldChineseTemple = doodle(
    ['M-28 -17 L-23 -30 Q-29 -31 -32 -38 Q-16 -30 0 -31 Q16 -30 32 -38 Q29 -31 23 -30 L28 -17 Z', TEAL],
    ['M-14 -18 L-13 -28 M-5 -18 L-5 -28 M5 -18 L5 -28 M14 -18 L13 -28', null, 1.8, CREAM],
    ['M-35 35 L-35 1 L35 1 L35 35 Z', CREAM],
    ['M-41 5 Q-34 0 -30 -12 Q-37 -13 -42 -21 Q-20 -12 0 -13 Q20 -12 42 -21 Q37 -13 30 -12 Q34 0 41 5 Q20 1 0 2 Q-20 1 -41 5 Z', GREEN],
    ['M-28 -1 L-25 -10 M-19 -2 L-17 -10 M-10 -2 L-9 -11 M0 -2 L0 -11 M10 -2 L9 -11 M19 -2 L17 -10 M28 -1 L25 -10', null, 1.8, MINT],
    // Two dragons after the pearl.
    ['M-24 -15 Q-20 -24 -15 -17 Q-11 -11 -7 -20 L-3 -21 M24 -15 Q20 -24 15 -17 Q11 -11 7 -20 L3 -21', null, 5.6],
    ['M-24 -15 Q-20 -24 -15 -17 Q-11 -11 -7 -20 L-3 -21 M24 -15 Q20 -24 15 -17 Q11 -11 7 -20 L3 -21', null, 2.5, YELLOW],
    ['O0 -26 3', RED, 2],
    ['M-9 35 L-9 13 L9 13 L9 35 Z M-28 35 L-28 18 L-18 18 L-18 35 Z M18 35 L18 18 L28 18 L28 35 Z', RED, 2.3],
    ['M0 13 L0 35 M-23 18 L-23 35 M23 18 L23 35', null, 1.9],
    ['O-4.5 23 1.7 O4.5 23 1.7', YELLOW, 1.2],
    ['M-9 5 L9 5 L9 11 L-9 11 Z', BLUE, 2],
    ['M-5 8 L-2 8 M2 8 L5 8', null, 2, YELLOW],
    ['M-13.5 4 L-13.5 22 M13.5 4 L13.5 22', null, 1.9],
    ['M-17 13 Q-17 8 -13.5 8 Q-10 8 -10 13 Q-10 18 -13.5 18 Q-17 18 -17 13 Z M10 13 Q10 8 13.5 8 Q17 8 17 13 Q17 18 13.5 18 Q10 18 10 13 Z', RED, 2],
    ['M-38 35 L38 35 L41 43 L-41 43 Z', STONE],
    ['M-7 43 L-7 38 Q0 40 7 38 L7 43 Z', YELLOW, 2],
    ['M-3 37 L-4 30 M0 37 L0 29 M3 37 L4 30', null, 1.6],
  );

  // The north entrance: columns that taper downwards, and the charging bull behind.
  const knossos = doodle(
    ['M-39 27 L-39 -20 L39 -20 L39 27 Z', STONE],
    ['M-35 20 L-35 -16 L35 -16 L35 20 Z', SKY, 2],
    ['M-18 -4 Q-20 -13 -13 -13', null, 2.3],
    ['M-18 -4 Q-14 -9 -6 -7 Q2 -14 10 -9 Q16 -7 19 2 L18 7 L13 7 L10 3 Q9 7 5 8 L11 17 L6 17 L-1 9 L-7 9 L-12 17 L-17 17 L-13 8 Q-19 3 -18 -4 Z', BRICK, 2.3],
    ['M8 -9 Q8 -16 18 -14 Q13 -11 14 -5 Z', CREAM, 2],
    ['O13.5 0 1.3', INK, 0],
    ['M-11 -1 L-9 3 M-2 -3 L-1 1', null, 2.2, CREAM],
    ['M-32 27 L-34 -17 L-22 -17 L-24 27 Z M24 27 L22 -17 L34 -17 L32 27 Z', RED],
    ['M-35 -17 Q-38 -24 -32 -24 L-24 -24 Q-18 -24 -21 -17 Z M21 -17 Q18 -24 24 -24 L32 -24 Q38 -24 35 -17 Z', INK, 2],
    ['M-32 -20 L-24 -20 M24 -20 L32 -20', null, 1.8, YELLOW],
    ['M-41 -24 L-41 -37 L41 -37 L41 -24 Z', CREAM],
    ['M-41 -33 L41 -33', null, 2, RED],
    ['O-30 -28.5 2.2 O-18 -28.5 2.2 O-6 -28.5 2.2 O6 -28.5 2.2 O18 -28.5 2.2 O30 -28.5 2.2', BLUE, 1.7],
    ['M-43 43 L-43 26 L-28 26 L-16 28 L16 28 L28 26 L43 26 L43 43 Z', STONE],
    ['M-43 35 L43 35 M-29 27 L-29 35 M-12 28 L-12 35 M8 28 L8 35 M27 27 L27 35 M-21 35 L-21 43 M-2 35 L-2 43 M18 35 L18 43', null, 2],
  );

  // The white sanctuary on its ridge, reached by cable car.
  const monserrate = doodle(
    ['M-43 43 L-37 31 L-31 27 L-25 14 L-18 4 L27 4 L31 14 L37 22 L43 43 Z', GREEN],
    ['M-32 35 Q-23 28 -19 17 M31 34 Q24 26 23 14 M-4 40 Q-1 34 -4 29 M9 38 Q13 32 11 26', null, 2.3, LEAF],
    ['M-25 40 L-19 27 L-13 40 Z M-14 42 L-9 31 L-4 42 Z M15 41 L21 28 L27 41 Z', TEAL, 2.1],
    ['M4 5 L4 -11 L27 -11 L27 5 Z', CREAM],
    ['M2 -11 L7 -19 L25 -19 L30 -11 Z', BRICK],
    [arches([11, 18], 1, 1.7, 7), BLUE, 1.6],
    ['M-15 5 L-15 -16 L5 -16 L5 5 Z', CREAM],
    ['M-17 -16 Q-13 -18 -11 -23 L1 -23 Q3 -18 7 -16 Z', CREAM, 2.3],
    ['M-11 -23 L-11 -34 L1 -34 L1 -23 Z', CREAM],
    ['M-13 -34 Q-5 -43 3 -34 Z', BRICK, 2.3],
    ['M-5 -39 L-5 -46 M-7.5 -43.5 L-2.5 -43.5', null, 2.1],
    [arches([-5], -25, 2.4, 7), INK, 1.4],
    ['O-5 -11 2.4', BLUE, 1.7],
    [arches([-5], 5, 3.2, 10), BROWN, 1.9],
    ['M22 5 L43 28', null, 2.4],
    ['M-15 -3 L-43 25', null, 2.4],
    ['M-31 13 L-31 18', null, 2.4],
    ['M-39 18 L-23 18 L-24 30 L-38 30 Z', RED, 2.4],
    ['M-36 21 L-32.5 21 L-32.5 25 L-36 25 Z M-29.5 21 L-26 21 L-26 25 L-29.5 25 Z', SKY, 1.6],
  );

  const limaCathedral = doodle(
    ['M-27 -24 L-27 -30 L-23.5 -40 L-20 -30 L-20 -24 Z M20 -24 L20 -30 L23.5 -40 L27 -30 L27 -24 Z', '#8b8f98', 2.3],
    ['M-23.5 -40 L-23.5 -46 M23.5 -40 L23.5 -46 M-25.5 -43.5 L-21.5 -43.5 M21.5 -43.5 L25.5 -43.5', null, 1.9],
    ['M-32 -8 L-32 -24 L-15 -24 L-15 -8 Z M15 -8 L15 -24 L32 -24 L32 -8 Z', YELLOW],
    ['M-34 -24 L-31 -29 L-16 -29 L-13 -24 Z M13 -24 L16 -29 L31 -29 L34 -24 Z', '#8b8f98', 2.2],
    [arches([-27, -20, 20, 27], -10, 2, 11), INK, 1.5],
    ['M-36 34 L-36 -8 L-13 -8 L-13 34 Z M13 34 L13 -8 L36 -8 L36 34 Z', YELLOW],
    ['M-38 -8 L-12 -8 M12 -8 L38 -8 M-36 12 L-13 12 M13 12 L36 12', null, 4.6],
    ['M-38 -8 L-12 -8 M12 -8 L38 -8 M-36 12 L-13 12 M13 12 L36 12', null, 1.8, CREAM],
    ['M-14 34 L-14 -8 Q-7 -9 0 -17 Q7 -9 14 -8 L14 34 Z', STONE],
    ['M0 -17 L0 -22', null, 2.2],
    // Carved balconies on the towers, and the stone portal between them.
    ['M-31 8 L-31 -2 L-18 -2 L-18 8 Z M18 8 L18 -2 L31 -2 L31 8 Z', BROWN, 2.2],
    ['M-26.5 -2 L-26.5 8 M-22.5 -2 L-22.5 8 M22.5 -2 L22.5 8 M26.5 -2 L26.5 8 M-31 3.5 L-18 3.5 M18 3.5 L31 3.5', null, 1.6],
    [arches([-24.5, 24.5], 34, 4, 16), BROWN, 2],
    [arches([0], 34, 5.5, 21), RED, 2.1],
    [arches([0], 7, 3, 11), SKY, 1.9],
    ['M-10 34 L-10 -2 M10 34 L10 -2 M-13 10 L13 10 M0 15 L0 34', null, 2],
    ['M-41 34 L41 34 L43 43 L-43 43 Z', STONE],
    ['M-41 38.5 L41 38.5', null, 1.9],
  );

  return {
    porto: { 'Dom Luís I Bridge': domLuis },
    rhodes: { 'Acropolis of Rhodes': pythianApollo },
    verona: { 'Verona Arena': veronaArena },
    hanoi: { 'Ngọc Sơn Temple': ngocSon },
    doha: { 'Museum of Islamic Art, Doha': islamicArt },
    delhi: { 'India Gate': indiaGate },
    bologna: { 'Piazza Maggiore': piazzaMaggiore },
    riyadh: { 'Al Faisaliah Tower': faisaliah },
    montreal: { 'Notre-Dame Basilica (Montreal)': notreDame },
    warsaw: { 'Palace of Culture and Science': palaceOfCulture },
    cancun: { 'Parque de las Palapas': palapas },
    buenosaires: { 'Casa Rosada': casaRosada },
    johorbahru: { 'Johor Bahru Old Chinese Temple': oldChineseTemple },
    heraklion: { Knossos: knossos },
    bogota: { Monserrate: monserrate },
    lima: { 'Metropolitan Cathedral of Lima': limaCathedral },
  };
}
