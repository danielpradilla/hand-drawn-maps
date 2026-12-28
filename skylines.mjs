export default function skylines({doodle,INK,CREAM,STONE,RED,YELLOW,BLUE,SKY,TEAL,GREEN,PINK,BROWN}){
  const steps=['M-35 33 L35 33 38 38 -38 38 Z',STONE]
  const windows=(n,x,y,gap,height)=>[Array.from({length:n},(_,i)=>`M${x+i*gap} ${y} L${x+i*gap} ${y+height}`).join(' '),null,3]
  return {
    milan:{'Duomo di Milano':doodle(
      ['M-34 33 L-34 -11 -28 -6 -21 -16 -15 -10 0 -29 15 -10 22 -16 28 -6 34 -11 34 33Z',CREAM],
      ...[-33,-21,-12,0,12,21,33].map(x=>{const y=x===0?-38:Math.abs(x)>28?-21:-26;return [`M${x-2} ${y+16} L${x} ${y} ${x+2} ${y+16}Z`,STONE,1.8]}),
      ['M-34 6 L-23 -4 -16 1 0 -16 16 1 23 -4 34 6 M-34 14 L34 14',null,2],
      ['M-7 32 L-7 21 Q0 8 7 21 L7 32Z M-28 32 L-28 23 Q-23 13 -18 23 L-18 32Z M18 32 L18 23 Q23 13 28 23 L28 32Z',BROWN],
      ['O0 2 6',SKY],['M-12 0 L-12 33 M12 0 L12 33 M0 -5 L0 8 M-6 2 L6 2',null,1.7],['O0 -36 3',YELLOW,1.5],steps)},
    seoul:{'Namsan Seoul Tower':doodle(
      ['M-39 32 Q-26 13 -16 20 Q0 0 16 18 Q32 17 39 32Z',GREEN],
      ['M-5 21 L-3 -18 4 -18 5 21Z',CREAM],['M0 -39 L0 -18 M-4 -28 L4 -28',null,3,RED],
      ['M-11 -20 L11 -20 9 -7 -8 -7Z',CREAM],['M-11 -17 L11 -17 10 -12 -10 -12Z',SKY,2],['M-9 -5 L9 -5 M-12 -23 L12 -23',null,3],
      ['M-36 8 L-7 -4 M-23 3 L-23 10',null,1.6],['M-30 9 L-16 9 -17 20 -29 20Z',RED],['M-27 13 L-20 13',null,3,CREAM],['M-13 25 L-13 17 14 17 14 26Z',RED],['M-20 17 Q-9 16 0 8 Q8 15 20 17 L15 20 -15 20Z',TEAL])},
    osaka:{'Umeda Sky Building':doodle(
      ['M-32 31 L-31 -26 -12 -21 -12 32Z M12 32 L12 -21 31 -26 32 31Z',SKY],
      ['M-31 -26 L-24 -21 -24 31 -32 31Z M24 31 L24 -21 31 -26 32 31Z',BLUE],
      ['M-33 -27 Q0 -42 33 -27 L31 -16 Q0 -9 -31 -16Z',STONE],['M-15 -25 Q0 -31 15 -25 Q0 -18 -15 -25Z',INK],
      ['M-30 -18 Q0 -11 30 -18 M-12 16 L12 -10 M-12 -10 L12 16',null,3],
      ...[-8,1,10,19,27].map(y=>[`M-31 ${y} L-12 ${y+1} M12 ${y+1} L31 ${y}`,null,1.6]),steps)},
    losangeles:{'Griffith Observatory':doodle(
      ['M-40 31 Q-24 13 -5 19 Q20 9 40 31Z',GREEN],['M-34 23 L-34 -1 34 -1 34 23Z',CREAM],
      ['M-37 0 Q-29 -25 -20 0Z M20 0 Q28 -25 37 0Z',TEAL],['M-18 21 L-18 -9 18 -9 18 21Z',STONE],
      ['M-20 -9 C-19 -34 17 -38 20 -9Z',TEAL],['M-6 -29 Q-14 -20 -10 -10 M-18 -4 L18 -4',null,2],windows(5,-12,2,6,11),windows(2,-31,6,6,6),windows(2,25,6,6,6),
      ['M-8 24 L-8 16 8 16 8 24Z',BROWN],['M-15 25 L15 25 M-19 29 L19 29',null,3,CREAM],['M28 -34 L28 -20 M21 -27 L35 -27',null,3,YELLOW])},
    taipei:{'Taipei 101':doodle(
      ['M0 -41 L0 -27 M-5 -23 L-5 -30 5 -30 5 -23',CREAM],['M-15 37 L-9 16 9 16 15 37Z',TEAL],
      ...Array.from({length:8},(_,i)=>{const y=23-i*6;return [`M-10 ${y} L-13 ${y-7} 13 ${y-7} 10 ${y}Z`,i%2?TEAL:SKY,1.9]}),
      ['M2 -25 L2 33',null,2],['O-10 15 4 O10 15 4',YELLOW,1.7],['M-31 34 L-31 17 -21 17 -21 24 -14 24 -14 34Z M14 34 L14 23 25 23 25 11 31 11 31 34Z',STONE],steps)},
    hongkong:{'Victoria Peak':doodle(
      ['M-40 23 L-24 0 -13 8 6 -13 19 5 27 1 40 25Z',GREEN],['M-8 -4 L-8 -21 24 -21 24 3Z',STONE],['M-23 -32 Q8 -25 37 -32 Q32 -8 9 -11 Q-16 -9 -23 -32Z',SKY],
      ['M-17 -22 Q9 -17 33 -22 M-8 -6 L24 -6',null,2],['M-38 36 L23 6 M-19 36 L34 9',null,2],
      ['M-28 12 L9 -6 16 12 -22 31Z',RED],['M-25 14 L8 -2 11 5 -22 21Z',CREAM],['M-16 10 L-12 19 M-7 6 L-3 15 M1 2 L5 11',null,2])},
    orlando:{'ICON Park':doodle(
      ['O0 -4 31',SKY,4],...Array.from({length:8},(_,i)=>{const x=Math.round(Math.cos(i*Math.PI/4)*31),y=Math.round(Math.sin(i*Math.PI/4)*31)-4;return [`M0 -4 L${x} ${y} O${x} ${y} 4`,i%2?YELLOW:RED,2]}),
      ['M-19 35 L0 -5 17 35 M-13 35 L0 4 11 35',null,3],['O0 -4 6',CREAM],steps)},
    munich:{'Nymphenburg Palace':doodle(
      ['M-37 18 L-37 -2 37 -2 37 18Z',YELLOW],['M-36 -2 L-31 -11 31 -11 37 -2Z',RED],['M-18 20 L-18 -17 18 -17 18 20Z',CREAM],
      ['M-21 -15 L-13 -29 14 -29 21 -15Z',BLUE],['M-15 -12 L0 -21 15 -12Z',STONE],['O0 -15 2',YELLOW,1],windows(5,-12,-6,6,5),windows(5,-12,7,6,6),windows(2,-33,4,7,8),windows(2,26,4,7,8),
      ['M-20 23 L20 23 35 35 -35 35Z',SKY],['M-11 30 L-3 30 M4 27 L14 27',null,2,CREAM])},
    florence:{'Duomo di Firenze':doodle(
      ['M-10 -2 Q-10 -22 10 -32 Q30 -22 30 -2Z',RED],['M10 -33 Q-2 -18 0 -3 M10 -33 Q21 -18 20 -3',null,2.4,CREAM],['M10 -40 L10 -32',null,4],
      ['M-10 -3 L30 -3 30 27 -10 27Z',CREAM],windows(4,-4,4,9,5),['M-32 29 L-32 -19 -20 -19 -20 29Z',STONE],['M-34 -18 L-18 -18 M-33 -4 L-19 -4 M-33 10 L-19 10 M-10 12 L30 12',null,3,TEAL],
      ['M-22 33 L-22 11 -7 -1 9 11 9 33Z',CREAM],['O-7 12 5',PINK],['M-12 33 L-12 25 Q-7 17 -2 25 L-2 33Z',BROWN],steps)},
    kualalumpur:{'Petronas Towers':doodle(
      ...[-15,15].flatMap(x=>[[`M${x} -40 L${x} -27`,null,2.8],[`M${x-11} 33 L${x-10} -9 ${x-6} -12 ${x-6} -22 ${x} -32 ${x+6} -22 ${x+6} -12 ${x+10} -9 ${x+11} 33Z`,SKY],...[-18,-12,-6,0,6,12,18,24,30].map(y=>{const r=y< -9?6:10;return [`M${x-r} ${y} L${x+r} ${y}`,null,1.9]})]),
      ['M-7 13 L0 4 7 13 M-8 -2 L8 -2 8 4 -8 4Z',CREAM],steps)},
    athens:{'Parthenon':doodle(
      ['M-39 30 L-31 19 32 20 39 33 -40 35Z',BROWN],['M-32 -12 L32 -12 32 21 -32 21Z',BROWN],
      ...Array.from({length:8},(_,i)=>{const x=-28+8*i;return [`M${x-3} 21 L${x-2} -11 ${x+2} -11 ${x+3} 21Z`,CREAM,1.6]}),
      ['M-35 -10 L-35 -17 0 -31 35 -17 35 -10Z',STONE],['M-21 -17 L0 -25 21 -17Z',YELLOW,1.7],['M-33 21 L33 21 M-35 25 L35 25',null,3,CREAM])},
    lasvegas:{'The Strat':doodle(
      ['M-14 34 L-3 -12 4 -12 15 34Z',CREAM],['M0 33 L0 -13 M0 -22 L0 -41',null,3],['M-18 -23 L18 -23 10 -9 -10 -9Z',SKY],['M-17 -18 L17 -18 M-10 -27 L10 -27',null,4,RED],
      ['M-35 27 L-35 11 -24 11 -24 18 -17 18 -17 27Z M16 27 L16 4 28 4 28 11 35 11 35 27Z',YELLOW],['M-28 -18 L-28 0 M-37 -9 L-19 -9 M25 -39 L25 -25 M18 -32 L32 -32',null,3,RED],steps)},
    melbourne:{'Flinders Street railway station':doodle(
      ['M-34 30 L-34 -6 35 -6 35 30Z',YELLOW],['M-18 30 L-18 -13 17 -13 17 30Z',STONE],['M-20 -12 Q-20 -27 -4 -28 L0 -38 4 -28 Q19 -26 20 -12Z',TEAL],['M-19 -11 L19 -11 M-34 7 L34 7',null,3,BROWN],['O0 -3 7',CREAM],['M0 -7 L0 -3 4 -2',null,1.7],windows(2,-30,-1,7,5),windows(2,23,-1,7,5),windows(2,-30,14,7,7),windows(2,23,14,7,7),
      ['M-12 30 L-12 21 C-13 8 13 8 12 21 L12 30Z',INK],['O-8 19 2 O0 19 2 O8 19 2',CREAM,1],steps)},
    vienna:{"St. Stephen's Cathedral, Vienna":doodle(
      ['M-34 32 L-34 5 19 5 19 32Z',STONE],['M-37 5 L-23 -17 9 -17 23 5Z',TEAL],['M-29 -4 L-22 1 -12 -12 -3 1 7 -12 17 2',null,4,YELLOW],
      ['M7 33 L8 -11 14 -16 18 -40 22 -16 27 -10 29 33Z',CREAM],['M10 0 L18 -12 26 0 M9 9 L27 9 M17 33 L17 19 Q20 10 23 19 L23 33Z',BROWN],windows(4,-28,13,9,11),steps)},
    prague:{'Charles Bridge':doodle(
      ['M-38 20 Q-12 11 38 16 L37 32 -38 32Z',SKY],['M-33 2 L-33 -21 -11 -21 -11 3Z',STONE],['M-37 -19 L-31 -34 -13 -34 -7 -19Z',INK],['M-27 0 L-27 -8 Q-22 -17 -17 -8 L-17 0Z',BROWN],
      ['M-38 24 L-38 0 38 0 38 23 33 23 Q25 2 17 23 L11 23 Q1 1 -8 23 L-14 23 Q-23 3 -32 23Z',STONE],['M-36 5 L36 5 M-4 -1 L-4 -12 M14 -1 L14 -9 M31 0 L31 -13',null,3],['O-4 -13 3 O14 -11 3 O31 -14 3',INK],['M-27 28 L-15 28 M7 26 L17 26',null,2,CREAM])},
    dublin:{'Dublin Castle':doodle(
      ['M-37 28 L-37 -2 32 -2 32 28Z',RED],['M-39 -2 L-28 -15 26 -15 36 -2Z',BLUE],windows(3,-31,6,8,11),
      ['M-8 28 L-9 -27 -3 -27 -3 -21 4 -21 4 -27 11 -27 11 -21 18 -21 18 -27 25 -27 25 28 Q9 34 -8 28Z',STONE],['M-8 -15 Q9 -10 25 -15 M-8 0 Q10 6 25 0',null,2],windows(3,-2,-9,10,7),windows(3,-2,9,10,10),['M11 -27 L11 -40 28 -37 11 -32Z',GREEN],steps)},
    shanghai:{'Oriental Pearl Tower':doodle(
      ['M-24 35 L0 0 23 35 M0 -39 L0 29',null,5],['M-5 9 L-4 -23 4 -23 5 9Z',SKY],['O0 9 15 O0 -19 9',PINK],['M-15 8 Q0 13 15 8 M-9 -20 Q0 -17 9 -20',null,3],['O-5 3 3 O-3 -23 2',CREAM,0],['M-35 33 L-35 4 -26 -5 -26 33 M25 33 L25 -8 31 -14 34 33',SKY],steps)}
  }
}
