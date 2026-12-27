// Neighbourhood doodles for Barcelona and Madrid, in the style of landmarks.mjs.
export default function iberia({ doodle, INK, CREAM, STONE, RED, YELLOW, BLUE, SKY, TEAL, MINT, GREEN, PINK, BROWN }) {
  const blueTram = doodle(
    ['M-43 -42 L43 -42 M4 -28 L21 -42', null, 2.4],
    ['M-32 6 L-32 -19 L32 -19 L32 6 Z', SKY],
    ['O-26 -8 4.6', PINK, 2],
    ['M-32 -11 Q-27 -18 -21 -11 Z', RED, 2],
    ['M-33 6 Q-32 -2 -26 -2 Q-20 -2 -19 6 Z', INK, 1],
    ['O9 -6 4.4', PINK, 2],
    ['M3 6 Q3 0 9 0 Q15 0 15 6 Z', YELLOW, 2],
    ['M-17 6 L-17 -19 M0 6 L0 -19 M17 6 L17 -19', null, 3.4, CREAM],
    ['M-32 6 L-32 -19 M32 6 L32 -19', null, 3],
    ['M-41 -18 Q-37 -29 -26 -29 L26 -29 Q37 -29 41 -18 Z', CREAM],
    ['M-37 5 L37 5 L36 27 L-36 27 Z', BLUE],
    ['M-29 12 L29 12', null, 3, YELLOW],
    ['O0 19 4.6', CREAM, 2],
    ['O-38 15 4.2', YELLOW, 2.2],
    ['O-18 31 7 O18 31 7', STONE, 2.6],
    ['O-18 31 1.6 O18 31 1.6', INK, 0.8],
    ['M-43 41 L43 41', null, 3.4],
  );

  const parakeet = doodle(
    ['M-2 12 L10 43 L20 42 L13 8 Z', TEAL],
    ['M-41 24 Q-14 16 41 25', null, 7.5],
    ['M-41 24 Q-14 16 41 25', null, 3.2, BROWN],
    ['M-17 -35 C-2 -45 17 -36 19 -15 C21 6 13 20 0 21 C-15 21 -21 8 -19 -7 C-24 -17 -26 -29 -17 -35 Z', GREEN],
    // Monk parakeets wear a pale bib.
    ['M-23 -25 C-16 -28 -9 -22 -8 -13 C-7 -2 -9 8 -14 14 C-20 8 -20 0 -19 -8 C-22 -14 -24 -20 -23 -25 Z', CREAM, 2.2],
    ['M-19 -4 Q-14 -1 -9 -4 M-19 3 Q-14 6 -10 3', null, 2],
    ['M-20 -33 C-32 -36 -39 -26 -33 -15 C-30 -19 -26 -19 -22 -20 Z', YELLOW],
    ['O-10 -29 3.8', CREAM, 2],
    ['O-10.5 -29 1.6', INK, 0.8],
    ['M5 -17 C22 -14 25 8 20 30 C8 24 -6 4 5 -17 Z', '#b9dc8a'],
    ['M9 7 C14 12 21 13 23 9 C23 17 22 24 20 30 C15 27 11 18 9 7 Z', BLUE, 2.2],
    ['M-9 18 L-9 25 M-2 18 L-2 25', null, 4],
    ['M-31 25 L-32 33 M-23 24 L-23 34', null, 2.2],
    ['O-33 36 4.6 O-23 38 4.6', RED, 2.2],
    ['M27 23 Q27 10 41 9 Q42 21 27 23 Z', MINT, 2.3],
  );

  const casteller = (x, y) => [
    [`M${x - 5} ${y + 8} L${x + 5} ${y + 8} L${x + 6} ${y + 20} L${x + 1} ${y + 20} L${x} ${y + 14} L${x - 1} ${y + 20} L${x - 6} ${y + 20} Z`, CREAM, 2],
    [`M${x - 8} ${y - 1} L${x + 8} ${y - 1} L${x + 5} ${y + 9} L${x - 5} ${y + 9} Z`, RED, 2.2],
    [`M${x - 4.5} ${y + 9} L${x + 4.5} ${y + 9}`, null, 4],
  ];
  const castellers = doodle(
    // The enxaneta crowns the tower with one raised hand; lower heads overlap the feet above.
    ['M4 -25 L10 -41', null, 7],
    ['M4 -25 L10 -41', null, 3, PINK],
    ...casteller(0, -26),
    ['O0 -32 5', YELLOW, 2.4],
    ...[-8.5, 8.5].flatMap((x) => casteller(x, -6)),
    ['O-8.5 -12 4.6 O8.5 -12 4.6', PINK, 2.2],
    ...[-17, 0, 17].flatMap((x) => casteller(x, 14)),
    ['O-17 8 4.6 O0 8 4.6 O17 8 4.6', PINK, 2.2],
    ['M-43 43 Q-43 34 -34 34 L34 34 Q43 34 43 43 Z', RED],
    ['O-35 33 5 O-21 35 5 O-7 34 5 O7 35 5 O21 34 5 O35 33 5', STONE, 2.3],
    ['M-39 31 Q-35 26 -31 31 Z M-11 32 Q-7 27 -3 32 Z M17 32 Q21 27 25 32 Z', BLUE, 2],
  );

  const vermouth = doodle(
    ['M-36 41 L-36 -4 C-36 -14 -27 -14 -26 -22 L-14 -22 C-13 -14 -4 -14 -4 -4 L-4 41 Z', SKY],
    ['M-30 -3 L-30 5', null, 3.2, CREAM],
    ['M-36 11 L-4 11 L-4 30 L-36 30 Z', YELLOW, 2.4],
    ['M-20 14 L-13 20.5 L-20 27 L-27 20.5 Z', RED, 2],
    ['M-19 -33 L-35 -40', null, 5.5],
    ['M-14 -28 L0 -28 Q7 -28 8 -19', null, 7],
    ['M-14 -28 L0 -28 Q7 -28 8 -19', null, 2.4, STONE],
    ['M-27 -22 L-25 -34 L-15 -34 L-13 -22 Z', RED],
    ['M9 -13 L11 -3', null, 3.6, BLUE],
    ['M4 2 L42 2 L38 42 L8 42 Z', CREAM],
    ['M5.5 15 L40.7 15 L38 42 L8 42 Z', '#b8482f', 2.3],
    ['M12 23 L22 20 L25 30 L15 33 Z', PINK, 2],
    ['O36 2 8.5', YELLOW, 2.5],
    ['M36 2 L36 -5 M36 2 L42 5 M36 2 L30 5', null, 2, RED],
    ['M15 -14 L31 31', null, 2.6],
    ['O20 0 5.4 O25 14 5.4', GREEN, 2.3],
    ['O21 0 1.3 O26 14 1.3', RED, 0.8],
  );

  const goldenFish = doodle(
    ['M-22 8 L-25 34 M0 10 L0 34 M20 0 L24 34', null, 4],
    ['M-43 0 C-32 -28 2 -34 21 -15 C26 -20 29 -32 40 -41 C45 -27 42 -14 35 -6 C42 0 44 9 42 18 C33 16 26 10 20 4 C4 22 -28 22 -43 0 Z', YELLOW],
    // Woven bronze ribbons.
    ['M-17 -21 Q-5 -4 -11 15 M-3 -24 Q9 -7 3 13 M10 -21 Q20 -9 14 8 M-15 14 Q-9 -10 -2 -23 M0 14 Q5 -8 13 -19 M29 -19 L37 -29 M29 2 L38 10', null, 2.4, BROWN],
    ['M-24 -18 Q-15 -2 -24 13', null, 2.6],
    ['O-31 -4 3.6', CREAM, 2.2],
    ['O-31 -4 1.2', INK, 0.8],
    ['M-43 34 Q-35 28 -27 33 Q-18 38 -9 33 Q0 28 9 33 Q18 38 27 33 Q36 28 43 34 L41 43 L-41 43 Z', BLUE],
    ['M-29 39 Q-23 36 -17 39 M7 39 Q13 36 19 39', null, 2.2, CREAM],
  );

  const leaningTowers = doodle(
    ['M-3 29 L-1.5 -17 L1.5 -17 L3 29 Z', YELLOW, 2.2],
    ['M-42 34 L-22 34 L-5 -40 L-25 -40 Z M42 34 L22 34 L5 -40 L25 -40 Z', SKY],
    ['M-27.5 -29 L-7.5 -29 M-30 -18 L-10 -18 M-32.5 -7 L-12.5 -7 M-35 4 L-15 4 M-37.5 15 L-17.5 15 M27.5 -29 L7.5 -29 M30 -18 L10 -18 M32.5 -7 L12.5 -7 M35 4 L15 4 M37.5 15 L17.5 15', null, 2.4, BLUE],
    ['M-18 -29 L-29 20 M18 -29 L29 20', null, 2.4, CREAM],
    ['M-25 -40 L-5 -40 L-6.5 -33 L-26.5 -33 Z M25 -40 L5 -40 L6.5 -33 L26.5 -33 Z', RED, 2.3],
    ['M-25 38 L-25 22 Q-25 18 -21 18 L21 18 Q25 18 25 22 L25 38 Z', BLUE],
    ['M-20 23 L-11 23 L-11 30 L-20 30 Z M-7 23 L2 23 L2 30 L-7 30 Z M6 23 L20 23 L20 30 L6 30 Z', CREAM, 1.9],
    ['O-14 38 4.4 O14 38 4.4', STONE, 2.4],
    ['M-43 43 L43 43', null, 3],
  );

  const cableCar = doodle(
    ['M-43 -32 L43 -42', null, 3],
    ['M0 -36 L0 -20', null, 4.4],
    ['O-6 -36 3.6 O6 -37.5 3.6', YELLOW, 2.2],
    ['M-30 43 L-30 26 M31 43 L31 26', null, 4.6, BROWN],
    ['M-43 29 Q-43 17 -33 17 Q-25 13 -18 20 Q-14 29 -22 31 L-38 32 Q-42 32 -43 29 Z M43 29 Q43 17 33 17 Q25 13 18 20 Q14 29 22 31 L38 32 Q42 32 43 29 Z', GREEN],
    ['M-20 -21 L20 -21 Q27 -21 27 -13 L24 16 Q23 23 16 23 L-16 23 Q-23 23 -24 16 L-27 -13 Q-27 -21 -20 -21 Z', BLUE],
    ['M-20 -14 L20 -14 L18.5 4 L-18.5 4 Z', CREAM, 2.4],
    ['O-9 -4 4.6 O9 -3 4.2', PINK, 2],
    ['M-14 -6 Q-9 -13 -4 -6 Z', INK, 1.4],
    ['M-16 4 Q-15 1 -9 1 Q-3 1 -2 4 Z M3 4 Q4 1 9 1 Q14 1 15 4 Z', RED, 1.8],
    ['M0 -14 L0 4', null, 2.6],
    ['M-23 11 L23 11', null, 4.2, YELLOW],
    ['M-41 43 L41 43', null, 3, GREEN],
  );

  // Tail eyes sit on two arcs around the bird's back.
  const eyes = (r, count, size) => Array.from({ length: count }, (_, i) => {
    const a = Math.PI * (0.04 + 0.92 * i / (count - 1));
    return `O${(-r * Math.cos(a)).toFixed(1)} ${(16 - r * Math.sin(a)).toFixed(1)} ${size}`;
  }).join(' ');
  const peacock = doodle(
    [eyes(35, 9, 8), TEAL],
    ['M-36 18 C-38 -32 38 -32 36 18 Q18 32 0 32 Q-18 32 -36 18 Z', TEAL, 0],
    ['M0 20 L-24 11 M0 20 L-18 -3 M0 20 L18 -3 M0 20 L24 11', null, 2.4, MINT],
    ['M-36 18 Q-18 32 0 32 Q18 32 36 18', null],
    [eyes(34, 9, 4.8), YELLOW, 2],
    [eyes(34, 9, 1.8), BLUE, 1],
    [eyes(20, 5, 3.4), YELLOW, 1.8],
    ['M-6 32 L-6 42 L-11 42 M6 32 L6 42 L11 42', null, 3],
    ['M0 -17 L-6 -27 M0 -17 L0 -29 M0 -17 L6 -27', null, 2.2],
    ['O-6 -27 2 O0 -29 2 O6 -27 2', RED, 1.4],
    ['M-7 -10 C-7 -20 7 -20 7 -10 C7 0 7 6 12 14 C18 26 10 36 0 36 C-10 36 -18 26 -12 14 C-7 6 -7 0 -7 -10 Z', BLUE],
    ['M-3 -7 L3 -7 L0 0 Z', YELLOW, 1.8],
    ['M-3.4 -11 L-3.3 -11 M3.4 -11 L3.5 -11', null, 3],
    ['M-6 18 Q-3 22 0 18 Q3 22 6 18 M-6 26 Q-3 30 0 26 Q3 30 6 26', null, 2.2, SKY],
  );

  const DIPPED = 'M5 -8 C-2 -24 -10 -40 3 -41 C16 -41 14 -24 10 -8';
  const RESTING = 'M24 33 C36 24 43 10 35 5 C26 0 22 16 18 33';
  const churros = doodle(
    ['M-43 33 L43 33 Q36 43 22 43 L-22 43 Q-36 43 -43 33 Z', SKY],
    ['M-24 4 C-42 -1 -43 23 -22 22', null, 8.5],
    ['M-24 4 C-42 -1 -43 23 -22 22', null, 3.6, CREAM],
    ['M-28 -9 L24 -9 C24 16 18 34 8 36 L-12 36 C-22 34 -28 16 -28 -9 Z', CREAM],
    ['M-27 4 Q-2 11 23 4 L21 13 Q-2 20 -25 13 Z', RED, 2],
    ['M-28 -9 Q-2 -20 24 -9 Q-2 3 -28 -9 Z', '#74412c'],
    [DIPPED, null, 10.5],
    [DIPPED, null, 5.6, '#eba544'],
    ['M4 -9 Q7 -5 11 -9', null, 4, '#74412c'],
    [RESTING, null, 10.5],
    [RESTING, null, 5.6, '#eba544'],
    ['M-20 -20 Q-26 -26 -20 -31 Q-15 -36 -20 -42 M-9 -20 Q-14 -25 -9 -29', null, 2.8],
  );

  const chulapa = doodle(
    ['M-42 43 C-41 25 -25 17 0 17 C25 17 41 25 42 43 Z', RED],
    ['M-27 25 L0 43 L27 25', null, 3, YELLOW],
    ['O-28 36 4.4 O28 36 4.4', PINK, 2.2],
    ['O-28 36 1.2 O28 36 1.2', YELLOW, 1],
    ['M-24 -5 C-26 -27 -14 -34 0 -34 C14 -34 26 -27 24 -5 C23 11 13 21 0 21 C-13 21 -23 11 -24 -5 Z', CREAM],
    ['M-17 -5 C-17 -20 17 -20 17 -5 C17 8 9 15 0 15 C-9 15 -17 8 -17 -5 Z', PINK],
    ['M-17 -3 C-20 -25 20 -25 17 -3 Q13 -12 2 -14 Q5 -9 0 -9 Q-13 -12 -17 -3 Z', INK, 1.4],
    ['M-9 -3 Q-6.5 -6 -4 -3 M4 -3 Q6.5 -6 9 -3', null, 2.8],
    ['M-5 6 Q0 11 5 6 Z', RED, 2],
    ['O-11 4 2 O11 4 2', RED, 0],
    ['M0 21 L-13 17 L-11 31 Z M0 21 L13 17 L11 31 Z', CREAM, 2.4],
    // Red carnation pinned above the headscarf.
    ['M9 -31 Q19 -29 22 -37 Q12 -39 9 -31 Z', GREEN, 2.2],
    ['M-9 -29 Q-15 -34 -9 -37 Q-9 -43 -3 -41 Q2 -45 6 -40 Q13 -40 11 -34 Q14 -28 7 -27 Q1 -23 -3 -27 Q-7 -25 -9 -29 Z', RED],
    ['M-4 -33 Q1 -38 5 -33 Q1 -30 -1 -33', null, 2.2, CREAM],
  );

  return {
    barcelona: [
      { point: [2.137, 41.4125], draw: blueTram }, // Tramvia Blau, Avinguda del Tibidabo
      { point: [2.118, 41.3877], draw: parakeet }, // Palau de Pedralbes gardens
      { point: [2.177, 41.3826], draw: castellers }, // Plaça de Sant Jaume
      { point: [2.1617, 41.3785], draw: vermouth }, // Sant Antoni
      { point: [2.1966, 41.386], draw: goldenFish }, // El Peix, Port Olímpic
    ],
    madrid: [
      { point: [-3.689, 40.4664], draw: leaningTowers }, // Puerta de Europa, Plaza de Castilla
      { point: [-3.7335, 40.4222], draw: cableCar }, // Teleférico, above Casa de Campo
      { point: [-3.66, 40.4262], draw: peacock }, // Quinta de la Fuente del Berro
      { point: [-3.7009, 40.433], draw: churros }, // Plaza de Olavide, Chamberí
      { point: [-3.727, 40.3985], draw: chulapa }, // Pradera de San Isidro
    ],
  };
}
