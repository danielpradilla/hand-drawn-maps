// Neighbourhood doodles for Berlin and Amsterdam; landmarks.mjs passes in its pen and palette.
export default ({ doodle, INK, CREAM, STONE, RED, YELLOW, BLUE, SKY, TEAL, MINT, GREEN, PINK, BROWN }) => {
  const currywurst = doodle(
    ['M-27 -28 Q-33 -33 -27 -37 Q-22 -40 -26 -43 M-12 -30 Q-18 -34 -12 -38 Q-8 -41 -11 -43', null, 2.8],
    // Two-pronged wooden fork.
    ['M17 2 L21 -22 Q14 -28 18 -43 L22 -42 L23 -29 L27 -28 L31 -41 L35 -39 Q35 -25 28 -20 L25 4 Z', STONE, 2.4],
    ['M-24 -20 L-12 -24 Q0 -24 1 -10 L-8 2 Z M2 -18 L10 -22 Q22 -21 23 -7 L14 4 Z', BROWN, 2.4],
    ['O-18 -9 11.5 O8 -8 11.5', PINK, 2.4],
    ['M-26 -13 Q-26 -23 -15 -22 Q-6 -22 -4 -15 Q2 -22 10 -20 Q20 -19 20 -11 Q17 -5 13 -10 Q9 -14 6 -8 Q3 -2 -1 -8 Q-6 -12 -10 -8 Q-13 -1 -17 -8 Q-23 -5 -26 -13 Z', RED, 2.3],
    ['M-20 -16 L-19.9 -16 M-11 -15 L-10.9 -15 M3 -14 L3.1 -14 M12 -15 L12.1 -15', null, 3.6, YELLOW],
    ['M-37 -3 L-30 -7 Q-18 -6 -17 7 L-22 16 L-34 16 Z M-11 -2 L-3 -6 Q9 -5 10 8 L5 16 L-8 16 Z M15 -2 L23 -6 Q36 -5 37 8 L32 16 L18 16 Z', BROWN, 2.4],
    ['O-29 6 10 O-3 6 10 O23 6 10', PINK, 2.4],
    ['M-36 3 Q-36 -6 -28 -5 Q-19 -4 -20 3 Q-23 8 -26 3 Q-29 1 -31 6 Q-34 8 -36 3 Z M16 3 Q15 -6 24 -5 Q33 -4 32 3 Q29 9 26 3 Q23 1 21 6 Q18 8 16 3 Z', RED, 2.2],
    ['M-42 12 L42 12 L33 42 L-33 42 Z', CREAM, 2.8],
    ['M-36 20 L36 20 M-33 32 L33 32', null, 4.4, BLUE],
    ['M-22 16 L-19 38 M0 16 L0 38 M22 16 L19 38', null, 4.4, SKY],
  );

  const weissenseeTram = doodle(
    ['M-43 -36 Q0 -31 43 -36', null, 2.2],
    ['M-10 -26 L0 -34 L10 -26 M-8 -34 L8 -34', null, 2.6],
    ['M-35 36 L-35 8 M35 36 L35 8', null, 4.4, BROWN],
    ['M-28 -12 Q-42 -14 -41 -1 Q-45 11 -33 14 L-25 14 Z M28 -12 Q42 -14 41 -1 Q45 11 33 14 L25 14 Z', GREEN],
    ['M-22 33 L-25 -10 Q-24 -26 -12 -27 L12 -27 Q24 -26 25 -10 L22 33 Z', YELLOW, 2.8],
    ['M-14 -23 L14 -23 L15 -15 L-15 -15 Z', INK, 1],
    ['M-9 -19 L-3 -19 M2 -19 L9 -19', null, 2.8, YELLOW],
    ['M-20 -11 L20 -11 L18 11 L-18 11 Z', SKY],
    ['M-13 5 L-6 -7 M-6 5 L-2 -2', null, 2.4, CREAM],
    ['M3 11 Q3 3 9 3 Q15 3 15 11 Z', BLUE, 2],
    ['O9 -2 4', PINK, 2],
    ['M-22 18 L22 18', null, 3.2, CREAM],
    ['O-15 24 3.6 O15 24 3.6', CREAM, 2.2],
    ['M-6 25 L6 25', null, 3],
    ['M-18 33 L18 33 L16 38 L-16 38 Z', INK, 1.4],
    ['M-14 38 L-20 43 M14 38 L20 43 M-39 43 L39 43', null, 3],
  );

  const teufelsberg = doodle(
    ['M-26 15 L-26 -4 L-10 -4 L-10 15 Z M12 15 L12 -1 L28 -1 L28 15 Z', STONE],
    ['O-20 -11 12 O22 -8 11', CREAM],
    ['M-31 -13 L-22 -8 L-9 -13 M-22 -8 L-20 0 M-22 -8 L-19 -22 M12 -10 L21 -5 L32 -10 M21 -5 L22 3 M21 -5 L22 -18', null, 1.8, BLUE],
    ['M-9 20 L-7 -21 L9 -21 L11 20 Z', PINK],
    ['O1 -31 12', CREAM, 2.8],
    ['M-10 -34 L0 -28 L12 -34 M0 -28 L1 -20 M0 -28 L2 -42', null, 1.8, BLUE],
    ['M-11 -20 L13 -20', null, 3.6],
    // Murals on the abandoned walls.
    ['M-4 -13 Q1 -17 5 -12 Q8 -6 1 -5 Q-6 -3 -3 3 Q2 7 6 2', null, 3.8, TEAL],
    ['M-22 6 L-18 2 L-14 8 M16 8 L20 4 L24 9', null, 3.4, RED],
    ['M-43 42 Q-37 18 -18 14 Q3 8 21 14 Q38 19 43 42 Z', GREEN],
    ['M-34 31 L-31 25 L-28 31 M-25 24 L-22 18 L-19 24 M29 29 L32 23 L35 29', null, 2.4, '#b9dc8a'],
    // One of the Grunewald's wild boars.
    ['M-9 37 L-9 41 M-3 37 L-3 41 M9 37 L9 41 M14 37 L14 41', null, 3.2],
    ['M-14 32 Q-13 22 -1 22 L5 20 L8 23 Q15 23 18 29 L25 31 L24 36 L16 36 Q5 40 -10 37 Z', BROWN, 2.4],
    ['M-9 25 L-6 21 L-3 23 L0 19 L4 21 M-14 30 L-18 27', null, 2.4],
    ['M15 28.5 L15.1 28.5', null, 3],
    ['M19 35 L21 31.5', null, 2.2, CREAM],
  );

  const tempelhoferFeld = doodle(
    ['M-43 43 L-31 27 L31 27 L43 43 Z', '#b9b6b0'],
    ['M-25 38 L-15 38 M-3 38 L7 38 M19 38 L28 38', null, 3, CREAM],
    ['M-43 27 L-33 27 M33 27 L43 27', null, 5, GREEN],
    ['M-8 -1 Q8 -5 21 -14', null, 2],
    ['M35 -9 Q42 -2 36 4 Q31 9 36 15', null, 2.4],
    ['M35 -2 L42 -4 L41 3 Z M35 8 L30 4 L29 11 Z', YELLOW, 2],
    ['M4 -31 L35 -43 L38 -8 L16 -10 Z', RED, 2.8],
    ['M4 -31 L35 -43 L25 -24 Z', YELLOW, 2.4],
    ['M35 -43 L38 -8 L25 -24 Z', TEAL, 2.4],
    ['M4 -31 L25 -24 L16 -10', null, 2.4],
    // Skater leaning back against the pull.
    ['M-20 11 L-10 19 L-9 29 M-24 11 L-27 20 L-29 29', null, 7],
    ['M-20 11 L-10 19 L-9 28 M-24 11 L-27 20 L-29 28', null, 3, BLUE],
    ['M-31 -9 Q-25 -14 -19 -9 L-16 12 L-27 14 Z', YELLOW],
    ['M-22 -5 L-8 -1', null, 6.4],
    ['M-22 -5 L-9 -1', null, 2.6, PINK],
    ['O-28 -19 7.5', PINK, 2.4],
    ['M-36 -18 Q-37 -29 -27 -28 Q-19 -27 -20 -21 Z', TEAL, 2.4],
    ['M-38 29 Q-35 32 -30 32 L-7 32 Q-2 32 1 28', null, 4.4, RED],
    ['O-28 36 2.6 O-9 36 2.6', INK, 1],
  );

  const spreepark = doodle(
    ['O0 -12 27', CREAM, 0],
    ['M0 -12 L-17 38 M0 -12 L17 38 M-11 21 L11 21', null, 4.6],
    ['O0 -12 25', null, 4.8],
    ['O0 -12 25', null, 1.8, SKY],
    ['M0 -37 L0 13 M-25 -12 L25 -12 M-18 -30 L18 6 M18 -30 L-18 6', null, 2],
    ['O0 -37 5.6 O25 -12 5.6 O-25 -12 5.6', RED, 2.3],
    ['O18 -30 5.6 O-18 6 5.6', YELLOW, 2.3],
    ['O-18 -30 5.6 O18 6 5.6', TEAL, 2.3],
    ['O0 13 5.6', PINK, 2.3],
    ['O0 -12 5', YELLOW, 2.4],
    ['M-43 42 Q-45 31 -37 30 Q-34 22 -27 27 Q-19 25 -18 33 Q-11 33 -10 42 Z', GREEN],
    ['M-35 37 L-32 32 L-29 37 M-23 38 L-20 34 L-17 38', null, 2.2, '#b9dc8a'],
    // The old park's dinosaur, still grazing under the wheel.
    ['M1 42 Q3 30 14 29 Q24 28 27 20 L28 12 Q29 5 36 6 Q43 7 42 13 Q41 16 35 16 Q36 30 32 42 L25 42 L24 37 L15 37 L14 42 Z', MINT],
    ['M11 34 L11.1 34 M19 33 L19.1 33 M28 27 L28.1 27', null, 4, TEAL],
    ['M35 10.5 L35.1 10.5', null, 3],
    ['M-43 43 L43 43', null, 3],
  );

  const ndsmCrane = doodle(
    ['M4 -14 L-33 -43 L-37 -38 L-4 -6 Z', YELLOW],
    ['M-29 -39 L-30 -33 L-21 -33 L-21 -25 L-12 -26 L-12 -17 L-3 -18', null, 2],
    ['M4 -14 L13 -34 L20 -14 M13 -34 L-33 -43', null, 2.6],
    // Bungee jumper off the jib.
    ['M-35 -38 Q-31 -28 -35 -20 Q-38 -14 -34 -9', null, 2.2, RED],
    ['M-36 2 L-42 9 M-31 2 L-25 9', null, 4],
    ['M-38 5 L-36 -10 L-32 -10 L-30 5 Z', TEAL, 2.3],
    ['O-34 11 5', PINK, 2.3],
    ['M-7 3 L-7 -15 L28 -15 L28 3 Z', RED],
    ['M-2 -10 L6 -10 L6 -3 L-2 -3 Z M11 -10 L18 -10 L18 -3 L11 -3 Z', SKY, 2.1],
    ['M23 -10 L23 -2', null, 3, CREAM],
    ['M-9 3 L30 3 L30 9 L-9 9 Z', YELLOW, 2.4],
    ['M-3 9 L23 24 M23 9 L-3 24', null, 2.4],
    ['M-6 9 L1 9 L-1 37 L-10 37 Z M20 9 L27 9 L31 37 L22 37 Z', TEAL],
    ['M-7 23 L28 23', null, 4],
    // Painted crate at the wharf.
    ['M3 37 L3 27 L18 27 L18 37 Z', PINK, 2.3],
    ['M7 34 Q7 29 10 32 Q13 35 15 30', null, 2.4, BLUE],
    ['M-43 35 Q-36 30 -29 34 Q-21 38 -14 36 L41 36 L41 43 L-42 43 Z', BLUE, 2.4],
    ['M-14 36 L41 36', null, 4.4],
    ['M-32 39 Q-26 37 -20 39.5', null, 2, CREAM],
  );

  const oostveer = doodle(
    ['M9 -31 L9 -43', null, 2.4],
    ['M10 -43 L22 -40 L10 -36 Z', RED, 2],
    ['M-13 -14 L-10 -31 L17 -31 L20 -14 Z', CREAM],
    ['M-7 -26 L1 -26 L1 -18 L-9 -18 Z M6 -26 L13 -26 L15 -18 L6 -18 Z', SKY, 2.1],
    ['M-15 -31 L21 -31', null, 4.4, BLUE],
    ['M-32 14 L-32 -13 L36 -13 L36 14 Z', CREAM],
    ['M-36 -13 L40 -13', null, 5.4],
    ['M-36 -13 L40 -13', null, 1.8, YELLOW],
    ['O-21 -3 4 O2 -3 4 O25 -3 4', PINK, 2.1],
    ['M-27 13 Q-27 3 -21 3 Q-15 3 -15 13 Z', RED, 2.2],
    ['M-4 13 Q-4 3 2 3 Q8 3 8 13 Z', TEAL, 2.2],
    ['M19 13 Q19 3 25 3 Q31 3 31 13 Z', YELLOW, 2.2],
    ['M-43 9 L-34 13 L36 13 L43 9 L36 32 L-34 32 Z', BLUE, 2.8],
    ['M-35 20 L37 20', null, 3.6, CREAM],
    ['O-22 26 2.4 O1 26 2.4 O24 26 2.4', YELLOW, 1.8],
    ['M-43 34 Q-35 29 -27 33 Q-18 38 -9 33 Q0 29 9 33 Q18 38 27 33 Q36 29 43 34 L41 43 L-41 43 Z', TEAL],
    ['M-30 39 Q-24 36 -18 39 M4 39 Q10 36 16 39', null, 2.2, CREAM],
  );

  const bakfiets = doodle(
    ['O-25 27 14 O33 32 9', CREAM, 4],
    ['M-25 27 L-25 14 M-25 27 L-13 33 M-25 27 L-36 34 M33 32 L33 24 M33 32 L40 36 M33 32 L26 36', null, 1.6],
    ['M-25 27 L-17 7 L-5 31 Z M-5 31 L25 31 L33 32', null, 4.4],
    ['M-5 31 L3 -3 L-4 -5', null, 3.6],
    // Dog and tulips riding up front.
    ['M27 7 L29 -12 M35 7 L38 -8', null, 2.8, GREEN],
    ['M23 -21 L26 -17 L29 -22 L32 -17 L35 -21 Q36 -10 29 -10 Q22 -10 23 -21 Z', RED, 2.2],
    ['M34 -13 L37 -10 L39 -14 L43 -12 Q43 -3 38 -3 Q33 -4 34 -13 Z', YELLOW, 2],
    ['M9 9 L9 -6 Q10 -13 17 -12 Q22 -11 22 -6 L27 -4 Q28 1 22 1 L21 9 Z', BROWN, 2.4],
    ['M10 -9 Q4 -7 7 2 Q12 2 13 -7 Z', INK, 1],
    ['M18 -7 L18.1 -7 M26 -3 L26.1 -3', null, 3],
    ['M4 7 L42 7 L36 26 L10 26 Z', TEAL, 2.8],
    ['M10 14 L37 14', null, 3, CREAM],
    // Rider.
    ['M-17 5 L-5 15 L-7 29 L-1 29', null, 7.6],
    ['M-17 5 L-5 15 L-7 28', null, 3, BLUE],
    ['M-24 6 L-11 6', null, 4.4],
    ['M-25 4 Q-28 -15 -18 -20 L-11 -18 L-9 4 Z', YELLOW],
    ['M-15 -13 L-8 -5 L2 -5', null, 6.4],
    ['M-15 -13 L-8 -5 L1 -5', null, 2.6, YELLOW],
    ['M-19 -25 L-27 -17 L-31 -20 M-18 -23 L-30 -26', null, 3.6, RED],
    ['O-12 -29 8', PINK, 2.4],
    ['M-20 -27 Q-23 -40 -11 -40 Q-3 -39 -4 -33 Q-13 -34 -16 -26 Z', BROWN, 2.4],
    ['M-7 -29 L-6.9 -29', null, 2.8],
    ['M-20 -22 L-8 -20', null, 4.4, RED],
  );

  const albertCuyp = doodle(
    ['M4 41 L4 -20 M40 41 L40 -20', null, 3.4],
    ['M4 13 L4 -14 L40 -14 L40 13 Z', '#74506a', 2],
    ['M-1 -16 L6 -36 L37 -36 L43 -16 Q39 -8 34 -15 Q30 -8 25 -15 Q21 -8 17 -15 Q12 -8 8 -15 Q3 -8 -1 -16 Z', CREAM],
    ['M-1 -16 L6 -36 L13 -36 L8 -15 Q3 -8 -1 -16 Z M17 -15 L18 -36 L25 -36 L25 -15 Q21 -8 17 -15 Z M34 -15 L31 -36 L37 -36 L43 -16 Q39 -8 34 -15 Z', RED, 2.2],
    ['M8 4 Q16 -4 25 3 L31 -1 L31 9 L25 5 Q16 12 8 4 Z', SKY, 2.3],
    ['M13 3 L13.1 3', null, 2.8],
    ['M1 12 L43 12 L41 41 L3 41 Z', YELLOW],
    ['M2 19 L42 19', null, 3.6, BROWN],
    ['M10 27 Q17 21 24 27 L29 23 L29 33 L24 29 Q17 35 10 28 Z', CREAM, 2.2],
    // A city heron waiting for scraps.
    ['M-22 21 L-23 41 L-16 41 M-29 21 L-31 41 L-25 41', null, 2.8],
    ['M-42 25 Q-40 4 -25 0 Q-13 -1 -13 10 Q-15 24 -30 23 Z', BLUE],
    ['M-38 21 Q-29 19 -25 9', null, 2.4, SKY],
    ['M-18 7 Q-9 -3 -19 -12 Q-27 -20 -20 -28', null, 11],
    ['M-18 7 Q-9 -3 -19 -12 Q-27 -20 -20 -28', null, 6, CREAM],
    ['M-14 -33 L6 -25 L-14 -24 Z', YELLOW, 2.3],
    ['O-18 -29 7', CREAM, 2.4],
    ['M-15 -35 Q-24 -40 -37 -31 Q-27 -33 -21 -30 Z', INK, 1.4],
    ['M-15.5 -29 L-15.4 -29', null, 3.2],
  );

  const houseboat = doodle(
    ['M19 -20 L19 -33 L27 -33 L27 -20 Z', RED, 2.4],
    ['M23 -37 Q18 -41 24 -43 M31 -39 Q28 -42 33 -43', null, 2.6],
    ['M-31 16 L-31 -8 L31 -8 L31 16 Z', YELLOW],
    ['M-37 -7 L-29 -22 L29 -22 L37 -7 Z', GREEN],
    ['M-27 -13 L-22 -19 M-14 -12 L-11 -18 M1 -12 L1 -18 M15 -12 L13 -18', null, 2.4, '#b9dc8a'],
    // Cat on the grass roof.
    ['M-20 -22 Q-23 -32 -14 -32 L-14 -40 L-10 -37 L-7 -37 L-3 -40 L-3 -32 Q0 -28 -2 -22 Z', INK, 2],
    ['M-20 -23 Q-29 -22 -27 -31', null, 3.6],
    ['M-11 -33 L-10.9 -33 M-6 -33 L-5.9 -33', null, 2.4, YELLOW],
    ['M-26 -2 L-13 -2 L-13 9 L-26 9 Z M13 -2 L26 -2 L26 9 L13 9 Z', SKY, 2.3],
    ['M-19.5 -2 L-19.5 9 M19.5 -2 L19.5 9', null, 1.9, CREAM],
    ['M-6 16 L-6 -2 L6 -2 L6 16 Z', RED, 2.4],
    ['M3 7 L3.1 7', null, 3, CREAM],
    ['M-43 13 L43 13 Q42 32 32 34 L-32 34 Q-42 32 -43 13 Z', BROWN, 2.8],
    ['M-39 20 L39 20', null, 3.4, CREAM],
    ['O-20 27 2.8 O0 27 2.8 O20 27 2.8', SKY, 2],
    ['M-32 13 L-31 6 M-24 13 L-24 6 M24 13 L24 6 M32 13 L32 6', null, 2.6, GREEN],
    ['O-31.5 6 3.2 O24 6 3.2', RED, 1.9],
    ['O-24 6 3.2 O32 6 3.2', PINK, 1.9],
    ['M-43 35 Q-35 30 -27 34 Q-18 38 -9 34 Q0 30 9 34 Q18 38 27 34 Q36 30 43 35 L41 43 L-41 43 Z', BLUE],
    ['M-22 39.5 Q-16 37 -10 39.5 M12 39.5 Q18 37 24 39.5', null, 2.2, CREAM],
  );

  return {
    berlin: [
      { point: [13.3885, 52.5489], draw: currywurst }, // Snack stands at Gesundbrunnen, Wedding
      { point: [13.466, 52.5535], draw: weissenseeTram }, // Berliner Allee by the Weißer See
      { point: [13.2411, 52.4972], draw: teufelsberg }, // Old listening station above the Grunewald
      { point: [13.4019, 52.4736], draw: tempelhoferFeld }, // Kites on the former runways
      { point: [13.4893, 52.4853], draw: spreepark }, // Plänterwald
    ],
    amsterdam: [
      { point: [4.8936, 52.401], draw: ndsmCrane }, // NDSM wharf, Noord
      { point: [4.9369, 52.3779], draw: oostveer }, // Ferry landing at Azartplein
      { point: [4.8686, 52.358], draw: bakfiets }, // Vondelpark
      { point: [4.8945, 52.3559], draw: albertCuyp }, // Albert Cuyp market, De Pijp
      { point: [4.912, 52.343], draw: houseboat }, // Amsteldijk, south of the Berlagebrug
    ],
  };
};
