import {landmarks,drawTitle} from './landmarks.mjs'
import {streetArt,streetNames} from './streets.mjs'
import destinations from './destinations.json' with {type:'json'}

// Local names, center and initial frame width in km. Keep wide municipal outskirts accessible by zooming out.
export const cities = {
  geneva: ['Genève','Switzerland',6.144,46.205,6.65],
  paris: ['Paris','France',2.344,48.858,13],
  london: ['London','United Kingdom',-.119,51.507,34],
  madrid: ['Madrid','Spain',-3.699,40.421,12],
  barcelona: ['Barcelona','Spain',2.161,41.394,10.8],
  newyork: ['New York','United States',-73.965,40.747,18],
  berlin: ['Berlin','Germany',13.403,52.51,30],
  amsterdam: ['Amsterdam','Netherlands',4.898,52.371,11]
}
for(const {id,name,country,lon,lat,width} of destinations){
  cities[id]??=[name,country,lon,lat,width]
}
const fiesta=['#ff6861','#ffbc32','#5bd5b2','#f798bf','#b49aee','#ffed73']
export const styles = {pop:'Pop ink',pencil:'Pencil'}
export const home = city => cities[city].slice(2,4)
// A drag measures every displacement from the same pointer-down center.
export const frame = ({city,zoom,center:[lon0,lat0]}) => {
  const [, , ,lat,width] = cities[city]
  const sy = 920*111.32*zoom/(width*2)
  const sx = sy*Math.cos(lat*Math.PI/180)
  return {project:([x,y])=>[500+(x-lon0)*sx,510-(y-lat0)*sy],
    point:(x,y)=>[lon0+(x-500)/sx,lat0-(y-510)/sy]}
}
function coords(g) {
  if(g.type==='LineString') return [g.coordinates]
  if(g.type==='MultiPolygon') return g.coordinates.flat()
  return g.coordinates
}
// Even-odd ring membership matches the fill, including islands and holes.
export function contains(area,[x,y]){
  if(x<area.left||x>area.right||y<area.bottom||y>area.top)return false
  let hit=false
  for(const ring of area.lines){
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [a,b]=ring[i],[u,v]=ring[j]
      if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)hit=!hit
    }
  }
  return hit
}
function lineBreaks(name){
  const text=name.replaceAll(' - ',' – ')
  if(text.length<12)return [text]
  let best=0
  for(let i=3;i<text.length-3;i++){
    if(/[ /–-]/.test(text[i])&&Math.abs(i-text.length/2)<Math.abs(best-text.length/2))best=i
  }
  return best?[text.slice(0,best+1).trimEnd(),text.slice(best+1).trimStart()]:[text]
}
function district(shape,properties){
  const area={...shape,...properties}
  const [x,y]=area.label
  const anchors=[area.label]
  for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){
    const p=[x+dx*(area.right-area.left)*.16,y+dy*(area.top-area.bottom)*.16]
    if(contains(area,p))anchors.push(p)
  }
  return {...area,anchors,words:lineBreaks(area.name)}
}
export function prepare(data,layers) {
  function shape(geometry) {
    const lines=coords(geometry)
    let left=180,right=-180,top=-90,bottom=90
    for(const line of lines) for(const [x,y] of line){
      left=Math.min(left,x);right=Math.max(right,x);top=Math.max(top,y);bottom=Math.min(bottom,y)
    }
    return {lines,left,right,top,bottom}
  }
  const mixed=data.approximate&&data.features.some(f=>!f.properties.approximate)
  const source=mixed?'Overture Maps Foundation + estimates':data.approximate?'Estimated areas':data.credit.split(/(?:;| —) (?=https:)| · © OpenStreetMap/)[0]
  return {areas:data.features.map(f=>district(shape(f.geometry),f.properties)),
    parks:layers.parks.map(shape),roads:layers.roads.map(shape),water:layers.water.map(shape),
    minor:(layers.minor||[]).map(shape),
    credits:[source,layers.credit,'openstreetmap.org/copyright'].join('  ·  ')}
}
const ink='#20212b', paper='#fff8e6'
function random(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
// Reuse a seamless sheet of pigment for every redraw and for the print.
export function texture(create,style) {
  const tile=create(512,512), c=tile.getContext('2d'), rand=random(812)
  for(let i=0;i<24000;i++) {
    c.fillStyle=rand()<.52?'#39270820':'#ffffff53'
    c.fillRect(rand()*512,rand()*512,rand()*3,rand()*2)
  }
  if(style==='pencil') {
    // Short, overlapping pencil passes wrap around the tile without a visible seam.
    c.lineCap='round'
    for(let i=0;i<2400;i++){
      const x=rand()*512,y=rand()*512,length=16+rand()*48
      const angle=-.78+.23*Math.sin(x*Math.PI/128)+.16*Math.sin(y*Math.PI/64)+rand()*.16
      const dx=length*Math.cos(angle),dy=length*Math.sin(angle)
      c.strokeStyle=rand()<.8?'#fff9df50':'#47372028'
      c.lineWidth=.7+rand()*1.7
      c.beginPath()
      for(let u=x;u>=-dx;u-=512)for(let v=y;v<=512-dy;v+=512){
        c.moveTo(u,v)
        c.quadraticCurveTo(u+dx*.5,v+dy*.5+1,u+dx,v+dy)
      }
      c.stroke()
    }
  }
  return tile
}
// Give larger names a curved baseline. Stroke the entire word before inking it
// so neighboring letters don't erase each other at the joins.
function letterLine(c,text,y,size){
  if(size<25||text.length<4||/[^\p{Script=Latin}\p{Script=Common}]/u.test(text)){
    c.strokeText(text,0,y);c.fillText(text,0,y);return
  }
  const glyphs=Array.from(text.normalize('NFC'),ch=>({ch,w:c.measureText(ch).width}))
  const width=glyphs.reduce((sum,g)=>sum+g.w,0)
  const rise=Math.min(size*.2,width*.05)
  for(const method of ['strokeText','fillText']){
    let x=-width/2
    for(const {ch,w} of glyphs){
      const mid=x+w/2,t=2*mid/width
      c.save();c.translate(mid,y+rise*(t*t-.4))
      c.rotate(4*rise*t/width+.035*Math.sin(x))
      c[method](ch,0,0);c.restore()
      x+=w
    }
  }
}
export function draw(canvas,map,d,tile) {
  const c=canvas.getContext('2d'), scale=canvas.width/1000, {project,point}=frame(d)
  const [name,country]=cities[d.city]
  const pencil=d.style==='pencil'
  const detail=d.detail?.length
  const [ox,oy]=project(home(d.city))
  c.save(); c.scale(scale,scale);c.lineCap='round';c.lineJoin='round';c.textAlign='center'
  c.fillStyle=paper;c.fillRect(0,0,1000,1250)
  c.save();c.beginPath();c.rect(40,40,920,940);c.clip()
  c.fillStyle='#f3e7c9';c.fillRect(40,40,920,940)
  const [west,north]=point(30,30),[east,south]=point(970,990)
  const visible=a=>a.right>=west&&a.left<=east&&a.bottom<=north&&a.top>=south
  const areas=map.areas.filter(visible)
  function path(a,rough=false) {
    c.beginPath()
    for(const line of a.lines){
      let px,py
      for(let i=0;i<line.length;i++){
        let [x,y]=project(line[i])
        if(rough){
          // The displacement field is continuous across neighboring polygons.
          x+=1.35*Math.sin((y-oy)*.19)+.75*Math.cos((x-ox)*.41);y+=1.15*Math.sin((x-ox)*.23)
        }
        if(!i)c.moveTo(x,y)
        else if(rough && Math.abs(px-x)+Math.abs(py-y)>13)c.quadraticCurveTo((x+px)/2+2*Math.sin(x+y-ox-oy),(y+py)/2+2*Math.cos(x+y-ox-oy),x,y)
        else c.lineTo(x,y)
        px=x;py=y
      }
    }
  }
  c.globalAlpha=detail?.43:pencil?.82:1
  for(const a of areas){
    path(a);c.fillStyle=fiesta[a.color];c.fill('evenodd')
    if(!detail&&d.area&&d.area!==a.name){c.fillStyle='#fff8e672';c.fill('evenodd')}
  }
  c.globalAlpha=1
  for(const a of map.parks)if(visible(a)){
    path(a);c.fillStyle='#72b963';c.fill('evenodd')
    const [x,y]=project([a.left,a.top]),[u,v]=project([a.right,a.bottom])
    if((u-x)*(v-y)>850){
      c.save();c.clip('evenodd');c.strokeStyle='#265940';c.lineWidth=1.8
      c.beginPath()
      for(let i=x+6+17*Math.max(0,Math.floor((36-x)/17));i<Math.min(970,u);i+=17)for(let j=y+7+18*Math.max(0,Math.floor((36-y)/18));j<Math.min(990,v);j+=18){
        const t=i+3*Math.sin(j-y+i-x);c.moveTo(t-3,j);c.lineTo(t,j-6);c.lineTo(t+3,j);c.moveTo(t,j-5);c.lineTo(t,j+4)
      }
      c.stroke();c.restore()
    }
  }
  if(!detail){
    c.strokeStyle='#fffae591';c.lineWidth=Math.min(2.2,d.zoom*.5)
    for(const a of map.minor)if(visible(a)){path(a);c.stroke()}
    c.strokeStyle='#fffae5dc';c.lineWidth=Math.min(5,1.5+d.zoom*.4)
    for(const a of map.roads)if(visible(a)){path(a);c.stroke()}
  }
  for(const a of map.water)if(visible(a)){
    path(a);c.fillStyle='#59c7ee';c.fill('evenodd');c.strokeStyle='#174965';c.lineWidth=1.4;c.stroke()
    const [x,y]=project([a.left,a.top]),[u,v]=project([a.right,a.bottom])
    if((u-x)*(v-y)>500){
      c.save();c.clip('evenodd');c.strokeStyle='#fff9e4';c.lineWidth=2.4;c.beginPath()
      for(let j=y+10+26*Math.max(0,Math.floor((40-y)/26));j<Math.min(980,v);j+=26)for(let i=x+18*Math.sin(j-y)+51*Math.max(0,Math.floor((20-x)/51));i<Math.min(960,u);i+=51){
        c.moveTo(i,j);c.quadraticCurveTo(i+6,j+5,i+12,j);c.quadraticCurveTo(i+18,j+5,i+24,j)
      }
      c.stroke();c.restore()
    }
  }
  const streets=detail?streetArt(c,d.detail,project,pencil):[]
  c.strokeStyle=ink;c.lineWidth=pencil?2.2:3.7
  for(const a of areas){path(a,true);c.stroke()}
  const focus=d.area&&areas.find(a=>a.name===d.area)
  if(focus){
    path(focus,true);c.lineWidth=7;c.strokeStyle=paper;c.stroke()
    c.lineWidth=4;c.strokeStyle=ink;c.stroke()
  }
  c.save()
  c.translate(ox,oy)
  c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(40-ox,40-oy,920,940)
  c.restore()
  const boxes=[]
  function reserve(x,y,w,h){
    if(x-w/2<42||x+w/2>958||y-h/2<42||y+h/2>978||boxes.some(b=>Math.abs(x-b.x)<(w+b.w)/2&&Math.abs(y-b.y)<(h+b.h)/2))return false
    boxes.push({x,y,w,h});return true
  }
  if(d.compass){
    reserve(898,110,102,124)
    c.save();c.translate(898,114);c.rotate(-.05)
    c.strokeStyle=ink;c.lineWidth=3;c.fillStyle=paper
    c.beginPath();c.arc(0,0,35,0,Math.PI*2);c.fill();c.stroke()
    c.beginPath();c.moveTo(-44,0);c.lineTo(44,0);c.stroke()
    c.beginPath();c.moveTo(0,-38);c.lineTo(13,0);c.lineTo(0,38);c.lineTo(-13,0);c.closePath();c.fill();c.stroke()
    c.fillStyle='#ff5747';c.beginPath();c.moveTo(0,-37);c.lineTo(12,0);c.lineTo(-12,0);c.fill()
    c.fillStyle=ink;c.strokeStyle=paper;c.lineWidth=6;c.font='26px Kalam';c.strokeText('N',0,-42);c.fillText('N',0,-42)
    c.restore()
  }
  if(d.marker){
    const [x,y]=project(d.marker);boxes.push({x,y,w:70,h:70})
    c.save();c.translate(x,y);c.beginPath();c.moveTo(0,23);c.bezierCurveTo(-54,-12,-12,-39,0,-13);c.bezierCurveTo(16,-43,51,-9,0,23)
    c.strokeStyle=paper;c.lineWidth=13;c.stroke();c.fillStyle='#ef1849';c.fill();c.strokeStyle=ink;c.lineWidth=4;c.stroke();c.restore()
  }
  const icons=landmarks[d.city]
  // Keep the central landmark pair at its true coordinates, even in a tight city center.
  const [first,second]=icons.slice(0,2).map(icon=>project(icon.point))
  const separation=Math.max(Math.abs(first[0]-second[0]),Math.abs(first[1]-second[1]))
  const primaryScale=Math.max(.65,Math.min(1,separation/98))
  if(d.icons!==false)for(const icon of icons){
    const [x,y]=project(icon.point)
    const scale=icon.scale??primaryScale
    if(!reserve(x,y,96*scale,96*scale))continue
    c.save();c.translate(x,y);c.scale(scale,scale);icon.draw(c);c.restore()
  }
  const size=areas.length<26?30:areas.length<60?28:23
  const extent=a=>(a.right-a.left)*(a.top-a.bottom)
  if(d.labels!==false)for(const a of areas.sort((a,b)=>a===focus?-1:b===focus?1:extent(b)-extent(a))){
    const lines=a.words
    const ideal=Math.min(size,Math.max(19,Math.round(330/Math.max(...lines.map(t=>t.length)))))
    const angle=Math.sin(a.label[0]*700)*.09
    const anchors=a.anchors.map(project).filter(([x,y])=>x>42&&x<958&&y>42&&y<978)
    if(!anchors.length)continue
    fit: for(let s=ideal;s>=19;s-=4){
      c.font=`${s}px Kalam`
      const w=Math.max(...lines.map(t=>c.measureText(t).width))
      const h=lines.length*s+Math.abs(angle)*w
      for(const [x,y] of anchors){
        if(!reserve(x,y,w+13,h+9))continue
        c.save();c.translate(x,y);c.rotate(angle)
        c.strokeStyle=paper;c.lineWidth=s*.17;c.fillStyle=ink
        lines.forEach((t,i)=>letterLine(c,t,(i-(lines.length-1)/2+.36)*s,s))
        c.restore()
        break fit
      }
    }
  }
  if(detail&&d.labels!==false)streetNames(c,streets,reserve)
  c.restore()
  c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(40,40,920,940)
  drawTitle(c,name,pencil)
  c.fillStyle=ink;c.font='37px Kalam';c.fillText(d.caption.trim()||d.area||country,500,1181,892)
  c.font='16px Brush';c.fillText(map.credits,500,1225,920)
  c.restore()
}
