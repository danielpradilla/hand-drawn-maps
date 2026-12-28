// Hand-cut capitals. Each outline uses a 100-unit cap height, with a little overshoot.
const letters = {
  A:[73,'M0 98 Q9 59 29 2 L50 0 Q57 36 73 97 L53 101 48 78 24 80 19 101 Z M28 63 L45 61 39 24 Z'],
  B:[65,'M1 99 L4 3 C53 -10 78 13 48 46 C78 55 69 102 11 101 Z M23 16 L22 41 C45 39 51 9 23 16 Z M21 56 L20 84 C54 82 53 53 21 56 Z'],
  C:[65,'M63 16 L49 31 C31 2 17 38 20 65 C21 89 37 91 51 68 L65 79 C49 116 -3 110 0 52 C2 7 39 -19 63 16 Z'],
  D:[67,'M2 101 L4 1 C48 -5 68 13 66 49 C64 88 39 102 2 101 Z M24 18 L21 82 C48 77 57 21 24 18 Z'],
  E:[57,'M1 100 L4 1 Q29 3 57 0 L54 19 23 18 22 40 48 38 47 56 21 58 20 82 56 79 56 98 Z'],
  G:[73,'M68 17 L51 28 C33 1 17 36 21 65 C24 90 49 90 52 62 L37 64 37 47 72 43 C76 115 3 122 1 62 C-2 7 42 -20 68 17 Z'],
  I:[25,'M1 99 Q5 48 3 2 L25 0 Q20 49 22 100 Z'],
  K:[68,'M2 100 L4 1 23 0 22 41 Q35 22 49 -2 L67 6 36 49 68 94 49 103 21 61 20 99 Z'],
  L:[54,'M0 100 Q4 49 3 0 L24 1 20 81 54 79 53 99 Z'],
  M:[89,'M0 98 L7 1 26 0 44 49 65 0 82 2 89 98 68 100 66 42 46 79 39 80 23 42 19 101 Z'],
  N:[70,'M0 100 L4 2 21 0 49 59 49 1 69 0 65 98 49 101 21 44 19 100 Z'],
  O:[72,'M37 -2 C88 -5 80 102 34 102 C-16 102 -4 0 37 -2 Z M38 16 C19 16 13 84 34 84 C55 84 57 15 38 16 Z'],
  P:[62,'M0 100 L4 2 C80 -14 77 61 21 65 L20 99 Z M23 17 L22 47 C47 45 52 12 23 17 Z'],
  R:[69,'M1 99 L4 2 C69 -12 78 37 43 57 L69 94 50 103 25 62 21 63 20 99 Z M24 17 L22 47 C48 45 52 13 24 17 Z'],
  S:[62,'M61 13 L48 27 C37 6 6 21 34 39 C96 78 38 125 0 89 L10 72 C29 96 58 76 25 57 C-26 27 25 -24 61 13 Z'],
  T:[67,'M0 20 L2 2 67 0 65 19 43 19 40 100 20 99 23 18 Z'],
  V:[72,'M0 3 L21 0 32 72 53 -2 72 2 Q60 44 41 100 L20 101 Z'],
  W:[99,'M0 1 L21 0 26 63 44 15 59 14 69 63 80 0 99 2 Q93 44 77 100 L59 98 50 49 32 100 13 101 Z'],
  Y:[71,'M0 5 L20 -1 36 39 53 -2 71 4 45 58 44 99 23 101 25 58 Z'],
  F:[57,'M1 100 L4 1 57 0 55 18 24 20 22 42 48 41 47 59 21 60 20 99 Z'],
  H:[70,'M0 99 L4 1 24 0 22 40 48 38 50 0 70 2 65 100 46 99 47 58 21 60 20 100 Z'],
  J:[54,'M0 78 C26 93 33 78 33 48 L34 0 54 1 51 59 C50 95 33 110 0 98 Z'],
  U:[70,'M3 0 L23 2 21 66 C19 92 46 91 47 64 L50 0 70 1 66 66 C64 112 -1 116 1 67 Z'],
  X:[71,'M1 5 L20 0 36 33 53 -1 71 4 46 49 69 96 50 101 34 66 16 101 -1 95 24 49 Z'],
  Z:[66,'M3 2 L65 0 64 16 24 81 62 80 61 99 0 100 1 83 40 19 2 21 Z'],
  '.':[18,'O9 92 9'],
  ',':[19,'M0 83 L19 82 Q18 106 5 113 L0 109 7 98 0 98 Z'],
  '-':[34,'M0 46 L34 43 33 58 0 60 Z'],
  ' ':[24,'']
}
letters.È=[57,letters.E[1]+' M9 -19 L23 -25 42 -7 28 -5 Z']
letters.Ã=[73,letters.A[1]+' M14 -10 C25 -37 46 -6 56 -24 L63 -17 C51 9 33 -20 21 -5 Z']
letters.Ğ=[73,letters.G[1]+' M19 -23 Q38 -9 55 -24 L58 -17 Q39 4 16 -15 Z']
for(const [ch,base] of [['Ú','U'],['Á','A'],['Ó','O']]){
  letters[ch]=[letters[base][0],letters[base][1]+' M30 -8 L47 -25 60 -19 40 -5 Z']
}

export function makeTitle(parse,trace,ink){
  const glyphs=Object.fromEntries(Object.entries(letters).map(([key,[width,path]])=>[key,{width,steps:path&&parse(path)}]))
  return (ctx,name,pencil)=>{
    const word=[...name.toUpperCase()].map(ch=>glyphs[ch])
    const width=word.reduce((total,g)=>total+g.width+12,-12)
    const scale=Math.min(1.16,740/width)
    ctx.save();ctx.translate(500,1096);ctx.scale(scale,Math.min(1,scale*1.35))
    let x=-width/2
    for(const [i,{width:w,steps}] of word.entries()){
      const mid=x+w/2, t=mid/width
      x+=w+12
      if(!steps)continue
      ctx.save();ctx.translate(mid,14*t*t+Math.sin(i*12.1)*4)
      ctx.rotate(.07*t+.046*Math.sin(i*5+2));ctx.transform(1,0,-.055,1+.035*Math.cos(i*3),-w/2,-49)
      ctx.save();ctx.translate(-4,5)
      trace(ctx,steps);ctx.fillStyle=pencil?'#efaf8b':'#ff8461';ctx.fill('evenodd')
      ctx.restore()
      trace(ctx,steps);ctx.fillStyle=ink;ctx.fill('evenodd')
      ctx.restore()
    }
    ctx.restore()
    for(const side of [-1,1]){
      ctx.save();ctx.translate(500+side*(width*scale/2+40),1096);ctx.scale(side,1)
      ctx.fillStyle=ink
      for(const i of [-1,0,1]){
        ctx.save();ctx.translate(0,i*17);ctx.rotate(i*.54)
        ctx.beginPath();ctx.moveTo(-2,1);ctx.quadraticCurveTo(8,-5,35,-6)
        ctx.lineTo(32,3);ctx.quadraticCurveTo(6,5,-2,1);ctx.fill();ctx.restore()
      }
      ctx.restore()
    }
  }
}
