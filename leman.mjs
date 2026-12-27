// Geneva and Paris street-life doodles, same path syntax and ±43 box as landmarks.mjs.
export default ({ doodle, INK, CREAM, STONE, RED, YELLOW, BLUE, SKY, TEAL, MINT, GREEN, PINK, BROWN }) => {
  const SKIN = '#d98c5f';
  const CRUST = '#e0a04e';
  const ORANGE = '#f08c3c';
  const PALLOR = '#c9d08a';

  // Mouette water taxi passing the Pâquis lighthouse, with a gull along for the ride.
  const mouette = doodle(
    ['M-40 36 L-35 -20 L-22 -20 L-17 36 Z', CREAM],
    ['M-37 2 L-20 2 L-19 11 L-38 11 Z', RED, 2],
    ['M-34 -21 L-34 -31 L-23 -31 L-23 -21 Z', YELLOW, 2.3],
    ['M-37 -31 Q-35 -40 -28.5 -42 Q-22 -40 -20 -31 Z', TEAL, 2.4],
    ['M-38 -20 L-19 -20', null, 3.4],
    ['M-3 -14 L-3 -41', null, 2.6],
    ['M-3 -41 L15 -41 L15 -25 L-3 -25 Z', RED, 2.3],
    ['M6 -38 L6 -28 M1 -33 L11 -33', null, 4, CREAM],
    ['M-9 9 L-9 -8 L26 -8 L34 9 Z', SKY],
    ['M3 -8 L3 8 M15 -8 L15 8', null, 2.4],
    ['M-14 -7 Q-14 -14 -7 -14 L25 -14 Q31 -14 32 -7 Z', RED],
    ['M19 -15 Q17 -23 25 -24 Q27 -31 33 -28 L38 -25 L33 -23 Q33 -15 26 -15 Z', CREAM, 2.2],
    ['M21 -19 L28 -20', null, 2.4],
    ['M-22 8 L42 6 Q40 27 30 32 L-13 32 Q-21 24 -22 8 Z', YELLOW],
    ['M-19 18 L38 17', null, 4.4, RED],
    ['M-43 33 Q-36 28 -28 33 Q-19 38 -10 33 Q-1 28 8 33 Q17 38 26 33 Q35 28 43 33 L41 43 L-41 43 Z', BLUE],
    ['M-31 39 Q-25 36 -19 39 M-1 39 Q5 42 11 39 M24 39 Q30 36 35 39', null, 2.2, CREAM],
  );

  // Broken Chair, Place des Nations, with a tiny visitor beneath the splintered leg.
  const brokenChair = doodle(
    ['M-39 43 L41 43', null, 3],
    ['M-17 13 L-10 13 L-11 36 L-16 36 Z M11 13 L18 13 L17 36 L12 36 Z', BROWN, 2.4],
    ['M-10 -34 L-4 -34 L-5 2 L-11 2 Z M-3 -34 L3 -34 L3 2 L-3 2 Z M4 -34 L10 -34 L11 2 L5 2 Z', ORANGE, 2.1],
    ['M-22 -42 L-14 -42 L-14 4 L-21 4 Z M14 -42 L22 -42 L21 4 L14 4 Z', BROWN],
    ['M-20 -38 L20 -38 L20 -28 L-20 -28 Z', ORANGE],
    ['M-21 0 L21 0 L31 11 L-31 11 Z', ORANGE],
    ['M-31 11 L31 11 L31 18 L-31 18 Z', BROWN],
    ['M22 18 L31 18 L30 42 L23 42 Z', BROWN],
    ['M-32 20 L-19 20 L-19 36 L-23 28 L-26 34 L-28 27 L-32 31 Z', YELLOW, 2.2],
    ['M-32 17 L-19 17 L-19 25 L-23 23 L-27 26 L-32 23 Z', BROWN, 2.2],
    ['M-6 42 L-4 32 L4 32 L6 42 Z', RED, 2.2],
    ['O0 28 4', SKIN, 2.2],
  );

  // Orange tram rolling past Carouge's shuttered houses and plane trees.
  const carougeTram = doodle(
    ['M-42 38 L-42 -6 L-12 -6 L-12 38 Z', PINK],
    ['M-43 -6 L-37 -17 L-14 -17 L-12 -6 Z', BROWN],
    ['M-37 1 L-31 1 L-31 11 L-37 11 Z M-37 18 L-31 18 L-31 28 L-37 28 Z', CREAM, 2],
    ['M-39.5 1 L-39.5 11 M-28.5 1 L-28.5 11 M-39.5 18 L-39.5 28 M-28.5 18 L-28.5 28', null, 3.8, GREEN],
    ['M29 38 L30 6 L35 6 L36 38 Z', BROWN, 2.3],
    ['M20 7 Q14 -2 21 -8 Q19 -20 30 -20 Q41 -21 40 -9 Q45 0 38 8 Q29 14 20 7 Z', GREEN],
    ['M28 -11 Q32 -15 35 -11 M29 1 Q33 4 37 0', null, 2.3, '#b9dc8a'],
    ['M-26 -42 L26 -42', null, 2.4],
    ['M0 -22 L-8 -32 L0 -41 L8 -32 Z', null, 2.6],
    ['M-20 34 L-21 -10 Q-20 -23 -10 -23 L10 -23 Q20 -23 21 -10 L20 34 Q0 39 -20 34 Z', ORANGE],
    ['M-9 -18.5 L9 -18.5', null, 4.6, YELLOW],
    ['M-16 -12 L16 -12 L16 9 L-16 9 Z', SKY],
    ['M-11 5 L-3 -8 M-4 5 L1 -3', null, 2.6, CREAM],
    ['M-20 15 L20 15 L20 21 L-20 21 Z', CREAM, 2.1],
    ['O-12.5 27 3.6 O12.5 27 3.6', YELLOW, 2.1],
    ['M-4 27 L4 27', null, 3],
    ['M-15 37 L-20 43 M15 37 L20 43 M-42 40 L-26 40 M26 40 L42 40', null, 2.8],
  );

  // Frankie, Plainpalais' creature statue, off to the skatepark on the red gravel.
  const frankie = doodle(
    ['M-41 43 Q-39 35 -25 36 L25 36 Q39 35 41 43 Z', '#d9705a'],
    ['M-14 12 L-13 35 L-2 35 L0 22 L2 35 L13 35 L14 12 Z', BLUE],
    ['M-17 40 Q-18 33 -10 33 L-2 33 L-2 40 Z M17 40 Q18 33 10 33 L2 33 L2 40 Z', INK, 1.4],
    ['M-17 -13 Q-32 -9 -32 6 L-33 18 L-22 18 L-19 3 Z', BROWN],
    ['M-33 18 L-22 18 Q-21 27 -27 28 Q-34 27 -33 18 Z', PALLOR, 2.4],
    ['M-18 -14 Q0 -20 18 -14 L19 20 L12 16 L7 23 L0 17 L-6 23 L-12 17 L-19 21 Z', BROWN],
    ['M-7 -15 L0 3 L7 -15 Z', CREAM, 2.2],
    ['M-13 8 L-6 8 L-6 14 L-13 14 Z', YELLOW, 1.9],
    ['M24 -19 Q31 -28 38 -19 L38 25 Q31 34 24 25 Z', RED],
    ['M26.5 -13 L35.5 -13 M26.5 20 L35.5 20', null, 5, YELLOW],
    ['M16 -14 Q25 -10 27 -1 L35 1 L34 11 L20 10 L16 3 Z', BROWN],
    ['O35 6 5', PALLOR, 2.3],
    ['M-12 -30 Q-10 -40 0 -40 Q10 -40 12 -30 L11 -19 Q9 -11 0 -11 Q-9 -11 -11 -19 Z', PALLOR],
    ['M-16 -13 Q-19 -30 -12 -38 Q-3 -46 8 -40 Q19 -34 16 -13 L11 -19 L11 -29 Q4 -29 2 -34 Q-3 -27 -11 -28 L-11 -18 Z', INK, 1.6],
    ['M-5 -24 L-4.9 -24 M5 -24 L5.1 -24', null, 4],
    ['M-5 -17 Q0 -14 6 -18', null, 2.3],
    ['M8 -22 L11 -17 M11 -21 L8 -18', null, 1.6, RED],
  );

  // Summer drifter where the blue Rhône meets the silty Arve at La Jonction.
  const rhoneFloat = doodle(
    ['M-43 14 Q-33 8 -23 14 Q-11 19 2 14 L5 43 L-41 43 Z', BLUE],
    ['M2 14 Q12 9 22 14 Q33 19 43 13 L41 43 L5 43 Z', '#c4a56f'],
    ['M-36 14 C-36 -5 36 -5 36 14 C36 40 -36 40 -36 14 Z', RED],
    ['M-32 5 L-19 9 L-22 14 L-36 15 Z M32 5 L19 9 L22 14 L36 15 Z M-15 20 L-5 21 L-6 33 L-20 31 Z M15 20 L5 21 L6 33 L20 31 Z', CREAM, 1.8],
    ['M-20 11 C-20 1 20 1 20 11 C20 20 -20 20 -20 11 Z', '#266fae'],
    ['M-3 9 L15 -6 L25 15', null, 11.5],
    ['M-3 9 L15 -6 L25 15', null, 6.6, SKIN],
    ['M-14 13 L-15 -7 Q-9 -12 -2 -7 L4 12 Q-5 17 -14 13 Z', YELLOW],
    ['M-14 -4 L-28 -2 L-31 9', null, 9.5],
    ['M-14 -4 L-28 -2 L-31 9', null, 4.8, SKIN],
    ['M-3 -5 L11 -14 L13 -24', null, 9.5],
    ['M-3 -5 L11 -14 L13 -24', null, 4.8, SKIN],
    // Ice cream held high and dry.
    ['M8 -27 L20 -27 L14 -14 Z', CRUST, 2.2],
    ['M7 -28 Q5 -39 14 -40 Q23 -39 21 -28 Z', PINK, 2.4],
    ['O-9 -20 9.5', SKIN],
    ['M-19 -18 Q-22 -33 -9 -33 Q3 -33 1 -21 Q-7 -22 -10 -27 Q-13 -21 -19 -18 Z', INK, 1.6],
    ['O-15 -35 4.6', INK, 1.4],
    ['M-11 -20 L-6 -20 M-1 -20 L0 -20', null, 5],
    ['M-7 -14 Q-4 -12 -1 -15', null, 2],
    ['M-36 37 Q-30 34 -24 38 M24 38 Q30 34 36 37', null, 2.4, CREAM],
  );

  // Janus, the Natural History Museum's two-headed tortoise, dressed for his birthday.
  const janus = doodle(
    ['M-39 43 L41 43', null, 3, GREEN],
    ['M-13 20 L-17 40 L-4 40 L1 22 Z M16 22 L20 40 L33 40 L31 20 Z', MINT],
    ['M31 18 Q40 18 42 26 Q35 27 29 25 Z', MINT, 2.3],
    ['M-6 12 Q-15 2 -15 -15', null, 15],
    ['M-6 12 Q-15 2 -15 -15', null, 10, MINT],
    ['M-6 17 Q-20 21 -32 11', null, 15],
    ['M-6 17 Q-20 21 -32 11', null, 10, MINT],
    ['M-7 -17 Q-7 -27 -16 -27 Q-28 -26 -28 -17 Q-28 -10 -18 -9 Q-7 -8 -7 -17 Z', MINT],
    ['M-23 9 Q-22 -1 -31 -2 Q-42 -2 -42 8 Q-42 15 -33 16 Q-24 16 -23 9 Z', MINT],
    ['M-23 -25 L-15 -42 L-9 -23 Q-16 -28 -23 -25 Z', RED, 2.3],
    ['M-39 0 L-36 -16 L-26 0 Q-33 -4 -39 0 Z', YELLOW, 2.3],
    ['O-20 -19 1.6 O-35 6 1.6', INK, 1],
    ['M-26 -14 Q-22 -12 -19 -14 M-40 11 Q-36 13 -33 11', null, 2],
    ['M-9 25 C-12 -7 1 -21 15 -21 C31 -21 40 -4 37 25 Q14 32 -9 25 Z', GREEN],
    ['M8 -10 L21 -10 L27 2 L20 12 L7 12 L1 2 Z', YELLOW, 2.4],
    ['M8 -10 L4 -16 M21 -10 L25 -17 M27 2 L37 1 M20 12 L23 26 M7 12 L4 26 M1 2 L-8 3', null, 2.4],
    ['M-9 22 Q14 30 37 22', null, 4.6, BROWN],
  );

  // One of the peacocks that roam the Ariana park around the Palais des Nations.
  const peacock = doodle(
    ['M-24 30 Q-36 30 -36 19 Q-44 13 -39 4 Q-45 -5 -37 -12 Q-39 -23 -28 -25 Q-26 -36 -15 -35 Q-9 -44 0 -39 Q9 -44 15 -35 Q26 -36 28 -25 Q39 -23 37 -12 Q45 -5 39 4 Q44 13 36 19 Q36 30 24 30 Z', TEAL],
    ['M0 22 L-28 13 M0 18 L-28 -4 M0 14 L-19 -20 M0 10 L0 -27 M0 14 L19 -20 M0 18 L28 -4 M0 22 L28 13', null, 2.4, '#247b70'],
    ['O-29 14 5.4 O-29 -4 5.4 O-19 -21 5.4 O0 -28 5.4 O19 -21 5.4 O29 -4 5.4 O29 14 5.4', YELLOW, 2.1],
    ['O-29 14 2 O-29 -4 2 O-19 -21 2 O0 -28 2 O19 -21 2 O29 -4 2 O29 14 2', BLUE, 1.2],
    ['M-5 32 L-6 42 M5 32 L6 42 M-10 42 L-3 42 M3 42 L10 42', null, 2.8],
    ['M-13 26 C-15 12 -6 9 -6 -4 C-6 -15 7 -15 7 -4 C7 9 15 12 13 26 Q9 36 0 36 Q-9 36 -13 26 Z', BLUE],
    ['M0 -12 L-4 -18 M1 -12 L1 -19 M2 -12 L6 -18', null, 2.2],
    ['M6 -7 L14 -3 L6 -1 Z', YELLOW, 2],
    ['M1.5 -5 L1.6 -5', null, 5.4, CREAM],
    ['M2 -5 L2.1 -5', null, 2.8],
    ['M-6 20 Q-3 24 0 20 Q3 24 6 20 M-4 27 Q0 31 4 27', null, 2.2, SKY],
    ['M-41 42 L-34 42 M-31 42 L-28 36 M-27 42 L-22 42 M22 42 L27 42 M28 36 L31 42 M34 42 L41 42', null, 3, GREEN],
  );

  // Guimard's lily-stalk métro entrance, Porte Dauphine.
  const STALKS = 'M-25 41 C-23 14 -19 -10 -23 -26 Q-27 -40 -35 -33 M25 41 C23 14 19 -10 23 -26 Q27 -40 35 -33';
  const guimardMetro = doodle(
    ['M-24 38 L-24 0 L24 0 L24 38 Z', '#3b3a52'],
    ['M-20 38 L-17 32 L17 32 L20 38 Z M-16 32 L-14 27 L14 27 L16 32 Z', STONE, 2],
    // Commuter in a red beret coming up the steps.
    ['M-9 27 Q-9 15 0 15 Q9 15 9 27 Z', BLUE, 2.2],
    ['O0 10 5.6', SKIN, 2.2],
    ['M-9 8 Q-7 0 2 1 Q10 2 8 7 Z', RED, 2.2],
    ['M-41 42 L-41 19 Q-33 13 -24 19 L-24 42 Z M41 42 L41 19 Q33 13 24 19 L24 42 Z', TEAL],
    ['M-37 37 Q-40 25 -33 22 Q-26 25 -29 37 M37 37 Q40 25 33 22 Q26 25 29 37', null, 2.6, MINT],
    [STALKS, null, 8],
    [STALKS, null, 3.6, GREEN],
    ['M-22 -7 Q-17 -26 0 -26 Q17 -26 22 -7 Q0 -13 -22 -7 Z', YELLOW],
    ['M-13 -14 Q-10 -20 -7 -16 Q-4 -13 -2 -18 Q1 -22 3 -17 Q6 -13 8 -17 Q10 -20 13 -14', null, 2.6, '#247b70'],
    ['M-39 -31 Q-46 -13 -35 -10 Q-24 -13 -31 -31 Z M39 -31 Q46 -13 35 -10 Q24 -13 31 -31 Z', ORANGE, 2.5],
    ['M-40 -31 Q-35 -38 -30 -31 Z M40 -31 Q35 -38 30 -31 Z', GREEN, 2.3],
    ['M-37 -23 L-37.5 -17 M33 -23 L32.5 -17', null, 3.4, CREAM],
    ['M-43 43 L43 43', null, 2.6],
  );

  // Temple de la Sibylle on its cliff above the Buttes-Chaumont lake.
  const buttesChaumont = doodle(
    ['M14 3 Q28 12 42 4', null, 6],
    ['M14 3 Q28 12 42 4', null, 2.4, YELLOW],
    ['M34 32 L35 5 L43 3 L43 32 Z', STONE, 2.4],
    ['M-20 34 L-22 18 L-17 10 L-20 1 L-12 -9 L13 -9 L19 2 L16 12 L22 20 L21 34 Z', STONE],
    ['M-9 -2 L-11 8 L-6 14 L-9 24 M8 0 L6 9 L11 17 L9 25', null, 2.4, BROWN],
    ['M-3 34 L-4 23 Q0 16 5 23 L5 34 Z', '#3b3a52', 1.8],
    ['M-11 -12 L-11 -27 L11 -27 L11 -12 Z', SKY, 1.6],
    ['M-10 -12 L-10 -26 M-3.5 -12 L-3.5 -26 M3.5 -12 L3.5 -26 M10 -12 L10 -26', null, 5.4],
    ['M-10 -12 L-10 -26 M-3.5 -12 L-3.5 -26 M3.5 -12 L3.5 -26 M10 -12 L10 -26', null, 2, CREAM],
    ['M-16 -27 Q-13 -40 0 -41 Q13 -40 16 -27 Z', MINT],
    ['M-15 -12 L15 -12 L16 -7 L-16 -7 Z', CREAM, 2.3],
    ['M-41 34 Q-45 24 -37 20 Q-38 8 -28 8 Q-18 9 -20 20 Q-13 26 -18 34 Z', GREEN],
    ['M-32 17 Q-28 13 -25 17 M-34 27 Q-29 23 -26 27', null, 2.3, '#b9dc8a'],
    ['M-43 34 Q-34 29 -25 34 Q-15 38 -5 34 Q4 30 13 34 Q23 38 32 34 Q38 31 43 34 L41 43 L-41 43 Z', BLUE],
    // Rowing boat on the lake.
    ['M13 33 Q13 24 19 24 Q25 24 25 33 Z', YELLOW, 2.2],
    ['O19 19.5 4.2', SKIN, 2.2],
    ['M5 32 L33 32 Q31 41 25 41 L13 41 Q7 40 5 32 Z', RED, 2.4],
    ['M20 30 L9 41', null, 2.4],
    ['M-31 39 Q-25 36 -19 39 M-9 40 Q-4 37 1 40', null, 2.1, CREAM],
  );

  // Bouquiniste's green bookstall on the quai, Notre-Dame's towers across the water.
  const bouquiniste = doodle(
    ['M-3 -18 L0 -43 L3 -18 Z', TEAL, 2.2],
    ['M-26 6 L-26 -36 L-9 -36 L-9 -21 L9 -21 L9 -36 L26 -36 L26 6 Z', STONE],
    ['M-28 -36 L-7 -36 M28 -36 L7 -36', null, 4],
    ['M-21 -16 L-21 -27 Q-19.5 -31 -18 -27 L-18 -16 Z M-15 -16 L-15 -27 Q-13.5 -31 -12 -27 L-12 -16 Z M12 -16 L12 -27 Q13.5 -31 15 -27 L15 -16 Z M18 -16 L18 -27 Q19.5 -31 21 -27 L21 -16 Z', INK, 0.8],
    ['O0 -11 6.5', PINK, 2.3],
    ['M0 -16 L0 -6 M-5 -11 L5 -11', null, 1.7],
    ['M-41 1 Q0 -4 41 1 L37 11 L-37 11 Z', GREEN],
    ['M-37 24 L-37 11 L37 11 L37 24 Z', '#3b3a52', 1.6],
    ['M-34 25 L-34 13 L-28 13 L-28 25 Z M-13 25 L-13 14 L-7 14 L-7 25 Z', RED, 2],
    ['M-28 25 L-28 15 L-22 15 L-22 25 Z M-2 25 L-2 13 L4 13 L4 25 Z', YELLOW, 2],
    ['M-20 25 L-17 13 L-12 14 L-14 25 Z M4 25 L4 15 L9 15 L9 25 Z', SKY, 2],
    ['M-7 25 L-7 16 L-2 16 L-2 25 Z', CREAM, 2],
    // The bookseller's cat, asleep on the stock.
    ['M12 25 Q10 14 20 15 L20 9 L24 12 L29 12 L33 9 L34 18 Q36 25 31 25 Z', ORANGE, 2.3],
    ['M23 18 L25 18 M29 18 L31 18', null, 2],
    ['M-41 24 L41 24 L39 36 L-39 36 Z', GREEN],
    ['M0 25 L0 35', null, 2.2],
    ['M-7 30 L-5 30 M5 30 L7 30', null, 3.6, YELLOW],
    ['M-43 36 L43 36 L43 43 L-43 43 Z', STONE, 2.4],
  );

  // Market-morning bicycle on rue Daguerre: baguettes up front, pigeon on the rack.
  const FRAME = 'M-24 25 L-13 0 L13 0 L-3 25 Z M-3 25 L-15 -7 M24 25 L12 -12';
  const LOAVES = 'M20 -9 L13 -36 M26 -9 L26 -38 M32 -9 L38 -34';
  const daguerreBike = doodle(
    ['O-24 26 15 O24 26 15', CREAM, 5],
    ['O-24 26 14.6 O24 26 14.6', null, 1.4, SKY],
    ['M-24 14 L-24 38 M-36 26 L-12 26 M24 14 L24 38 M12 26 L36 26', null, 1.6],
    ['M-40 6 L-14 6 M-37 7 L-25 25', null, 3],
    [FRAME, null, 8],
    [FRAME, null, 3.8, RED],
    ['O-3 25 4.6', YELLOW, 2.3],
    ['M-3 25 L3 34 M0 35 L7 34', null, 2.8],
    ['M-23 -8 Q-15 -14 -6 -9 Q-13 -4 -22 -4 Z', BROWN, 2.4],
    [LOAVES, null, 11],
    [LOAVES, null, 6, CRUST],
    ['M15 -30 L18 -32 M17 -21 L20 -23 M25 -31 L28 -30 M25 -21 L28 -20 M35 -29 L38 -27 M33 -20 L36 -18', null, 1.9, CREAM],
    ['M14 -11 L41 -11 L37 8 L18 8 Z', STONE],
    ['M16 -2 L39 -2 M23 -10 L25 7 M32 -10 L31 7', null, 2, BROWN],
    ['M12 -12 Q8 -19 1 -16', null, 3.4],
    ['M-42 -5 L-34 -9 Q-32 -14 -29 -18 Q-28 -25 -22 -23 L-18 -19 L-23 -17 Q-21 -3 -30 0 Q-36 1 -42 -5 Z', '#a8b7c9', 2.3],
    ['M-25 -20 L-24.9 -20', null, 2.6],
    ['M-29 -13 Q-26 -11 -24 -13', null, 2.6, TEAL],
    ['M-29 0 L-29 5', null, 2.2, ORANGE],
    ['M-42 43 L42 43', null, 2.6],
  );

  // Lunar New Year lion dancing through the 13th arrondissement's Chinatown.
  const lionDance = doodle(
    ['M-17 20 L-19 37 L-7 37 L-3 22 Z M17 20 L19 37 L7 37 L3 22 Z', YELLOW],
    ['M-17 30 L-8 30 M17 30 L8 30', null, 3.4, RED],
    ['M-24 42 Q-24 36 -17 36 L-6 36 L-6 42 Z M24 42 Q24 36 17 36 L6 36 L6 42 Z', INK, 1.4],
    ['M-28 -18 Q-43 -28 -42 -9 Q-38 -2 -29 -6 Z M28 -18 Q43 -28 42 -9 Q38 -2 29 -6 Z', YELLOW],
    ['M-33 8 C-39 -17 -22 -32 0 -32 C22 -32 39 -17 33 8 Q29 22 0 22 Q-29 22 -33 8 Z', RED],
    ['M-6 -29 Q-7 -39 0 -43 Q7 -39 6 -29 Z', TEAL, 2.4],
    ['M-14 -28 Q-15 -35 -22 -36 M14 -28 Q15 -35 22 -36', null, 2.6],
    ['O-24 -36 5 O24 -36 5', PINK, 2.2],
    ['O0 -21 4.6', SKY, 2.2],
    ['M-29 -10 Q-31 -20 -22 -19 Q-18 -26 -12 -20 Q-4 -22 -4 -13 Q-16 -17 -29 -10 Z M29 -10 Q31 -20 22 -19 Q18 -26 12 -20 Q4 -22 4 -13 Q16 -17 29 -10 Z', CREAM, 2.3],
    ['O-14 -6 7.4 O14 -6 7.4', CREAM, 2.5],
    ['O-12 -5 3.2 O12 -5 3.2', INK, 1],
    ['M-7 4 Q-7 -3 0 -3 Q7 -3 7 4 Q0 8 -7 4 Z', YELLOW, 2.3],
    ['M-23 8 Q0 14 23 8 Q21 23 0 23 Q-21 23 -23 8 Z', '#3b3a52', 2.4],
    ['M-7 18 Q0 13 7 18 L6 23 L-6 23 Z', PINK, 1.6],
    ['M-18 10 Q0 15 18 10 L16 15 Q0 19 -16 15 Z', CREAM, 1.8],
    ['M-9 12 L-8 17 M0 13 L0 18 M9 12 L8 17', null, 1.6],
    ['M-36 7 Q-28 13 -24 19 Q-12 25 0 25 Q12 25 24 19 Q28 13 36 7 Q40 17 32 20 Q31 30 21 27 Q16 35 8 30 Q0 37 -8 30 Q-16 35 -21 27 Q-31 30 -32 20 Q-40 17 -36 7 Z', CREAM, 2.4],
  );

  return {
    geneva: [
      { point: [6.1587, 46.2151], draw: mouette },
      { point: [6.139, 46.2223], draw: brokenChair },
      { point: [6.1398, 46.1822], draw: carougeTram }, // Place du Marché
      { point: [6.1396, 46.1972], draw: frankie },
      { point: [6.1218, 46.2008], draw: rhoneFloat },
      { point: [6.159, 46.1985], draw: janus },
      { point: [6.1428, 46.2295], draw: peacock },
    ],
    paris: [
      { point: [2.2767, 48.8717], draw: guimardMetro },
      { point: [2.3817, 48.8785], draw: buttesChaumont },
      { point: [2.3525, 48.8517], draw: bouquiniste }, // Quai de la Tournelle
      { point: [2.3285, 48.8345], draw: daguerreBike },
      { point: [2.3659, 48.8246], draw: lionDance }, // Les Olympiades
    ],
  };
};
