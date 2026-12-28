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
const fiesta=['#ff6155','#ffbc23','#41d4aa','#ff8eb6','#ad91f2','#ffe958']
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
// Find the longest readable chord through the label, in local ground units.
// Stop at the first edge on either side, including holes and concave bays.
function letteringAxis(area,x,y){
  const cos=Math.cos(y*Math.PI/180)
  let best=0, angle=0, span=0
  for(const tilt of [0,-.17,.17,-.34,.34,-.51,.51]){
    const slope=Math.tan(tilt)*cos
    let west=-Infinity,east=Infinity
    for(const ring of area.lines){
      let u=ring.at(-1)[0],prev=ring.at(-1)[1]-y+(u-x)*slope
      for(const [a,b] of ring){
        const next=b-y+(a-x)*slope
        if((prev>0)!==(next>0)){
          const dx=u-x+(a-u)*prev/(prev-next)
          if(dx<0)west=Math.max(west,dx)
          else east=Math.min(east,dx)
        }
        u=a;prev=next
      }
    }
    const length=2*Math.min(-west,east)/Math.cos(tilt)
    const score=length*(1-Math.abs(tilt)*.32)
    if(score>best){best=score;angle=tilt;span=length}
  }
  return {angle,span}
}
function district(shape,properties){
  const area={...shape,...properties}
  const [x,y]=area.label
  const anchors=[area.label]
  for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){
    const p=[x+dx*(area.right-area.left)*.16,y+dy*(area.top-area.bottom)*.16]
    if(contains(area,p))anchors.push(p)
  }
  return {...area,anchors,words:lineBreaks(area.name),...letteringAxis(area,x,y)}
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
  const soft=style==='pencil'
  c.lineCap='round'
  // Broken clusters of pigment, wrapped at the paper tile edges.
  for(let i=0;i<(soft?310:150);i++){
    const x=rand()*512,y=rand()*512,angle=-.9+rand()*.65
    const n=3+rand()*9, len=8+rand()*(soft?74:36)
    c.lineWidth=soft?2.6:1.6
    c.strokeStyle=rand()<.65?(soft?'#fff5ce4c':'#fff6d72e'):'#53204717'
    c.beginPath()
    for(let j=0;j<n;j++){
      const u=x+rand()*10,v=y+j*2.7,l=len*(.4+rand()*.65)
      const dx=l*Math.cos(angle),dy=l*Math.sin(angle),bend=rand()*2
      for(let a=u;a>=-dx;a-=512)for(let b=v%512;b<=512-dy;b+=512){
        c.moveTo(a,b);c.quadraticCurveTo(a+dx*.5,b+dy*.5+bend,a+dx,b+dy)
      }
    }
    c.stroke()
  }
  if(soft) {
    // Short, overlapping pencil passes wrap around the tile without a visible seam.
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
  const rise=Math.min(size*.25,width*.065)
  for(const method of ['strokeText','fillText']){
    let x=-width/2
    for(const {ch,w} of glyphs){
      const mid=x+w/2,t=2*mid/width
      c.save();c.translate(mid,y+rise*(t*t-.4))
      c.rotate(4*rise*t/width+.035*Math.sin(x))
      c.scale(1,1+.054*Math.sin(mid*.47))
      c[method](ch,0,0);c.restore()
      x+=w
    }
  }
}
// Paint beyond the crop for panning. Labels still lay out inside the print.
function artwork(c,map,d,grain,pad) {
  const {project,point}=frame(d)
  const pencil=d.style==='pencil'
  const detail=d.detail?.length
  const [ox,oy]=project(home(d.city))
  const left=40-pad,w=920+2*pad,h=940+2*pad
  c.fillStyle='#f8efd6';c.fillRect(left,left,w,h)
  const [west,north]=point(left-10,left-10),[east,south]=point(left+w+10,left+h+10)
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
  if(!detail){
    c.save();c.translate(-3,6)
    c.strokeStyle='#49244652';c.lineWidth=5
    for(const a of areas){path(a);c.stroke()}
    c.restore()
  }
  c.globalAlpha=detail?.43:pencil?.86:1
  for(const a of areas){
    path(a);c.fillStyle=fiesta[a.color];c.fill('evenodd')
    if(!detail){
      // A second pass of pigment collects just inside the pencil outline.
      c.save();c.clip('evenodd')
      c.strokeStyle=pencil?'#73213836':'#78214424';c.lineWidth=pencil?21:13;c.stroke()
      c.translate(2,-3);path(a);c.strokeStyle='#fff8da65';c.lineWidth=5;c.stroke()
      c.restore()
      if(d.area&&d.area!==a.name){path(a);c.fillStyle='#fff8e68c';c.fill('evenodd')}
    }
  }
  c.globalAlpha=1
  for(const a of map.parks)if(visible(a)){
    path(a);c.fillStyle='#72b963';c.fill('evenodd')
    const [x,y]=project([a.left,a.top]),[u,v]=project([a.right,a.bottom])
    if((u-x)*(v-y)>850){
      c.save();c.clip('evenodd');c.strokeStyle='#235b43';c.lineWidth=1.65
      c.fillStyle='#b9da62';c.beginPath()
      for(let i=x+7+21*Math.max(0,Math.floor((30-x)/21));i<Math.min(970,u);i+=21)for(let j=y+6+19*Math.max(0,Math.floor((30-y)/19));j<Math.min(990,v);j+=19){
        const seed=(i-x)*41+(j-y)*17
        const t=i+5*Math.sin(seed),h=j+4*Math.cos(seed*2),r=4+Math.sin(seed*.35)
        c.moveTo(t,h+6);c.lineTo(t,h)
        c.moveTo(t-r,h+1)
        if(Math.cos(seed)>.2){
          c.bezierCurveTo(t-r*2,h-r*2,t+r,h-r*3,t+r,h)
        }else c.lineTo(t+1,h-2*r)
        c.lineTo(t+r,h+1);c.closePath()
      }
      c.fill();c.stroke();c.restore()
    }
  }
  if(!detail){
    const close=d.zoom>3
    c.strokeStyle=close?'#fff9e579':'#fff9e537';c.lineWidth=Math.min(2.2,d.zoom*.48)
    for(const a of map.minor)if(visible(a)){path(a);c.stroke()}
    c.strokeStyle=close?'#fff8dddc':'#fff8dda6';c.lineWidth=Math.min(5,1.45+d.zoom*.4)
    for(const a of map.roads)if(visible(a)){path(a);c.stroke()}
  }
  for(const a of map.water)if(visible(a)){
    path(a);c.fillStyle='#54c6ef';c.fill('evenodd');c.strokeStyle='#174965';c.lineWidth=1.65;c.stroke()
    const [x,y]=project([a.left,a.top]),[u,v]=project([a.right,a.bottom])
    if((u-x)*(v-y)>500){
      c.save();c.clip('evenodd')
      c.strokeStyle='#1277b650';c.lineWidth=22;c.stroke()
      c.strokeStyle='#fff9e4b0';c.lineWidth=7;c.stroke()
      c.strokeStyle='#fff9e4';c.lineWidth=2.4;c.beginPath()
      for(let j=y+10+26*Math.max(0,Math.floor((40-y)/26));j<Math.min(980,v);j+=26)for(let i=x+18*Math.sin(j-y)+51*Math.max(0,Math.floor((20-x)/51));i<Math.min(960,u);i+=51){
        const wave=Math.sin((i-x)*37+(j-y)*19)
        const p=i+wave*11,q=j+wave*6,r=10+wave*4
        c.moveTo(p,q);c.quadraticCurveTo(p+r*.5,q+5,p+r,q);c.quadraticCurveTo(p+r*1.5,q+5,p+2*r,q)
        if(wave>.65){c.moveTo(p+5,q+8);c.quadraticCurveTo(p+10,q+10,p+16,q+8)}
      }
      c.stroke();c.restore()
    }
  }
  const streets=detail?streetArt(c,d.detail,project,pencil,pad):[]
  c.strokeStyle=ink
  for(const a of areas){
    path(a,true);c.lineWidth=pencil?1.9:3.15;c.stroke()
    // Broken pressure marks leave the thin contour visible between strokes.
    c.setLineDash(pencil?[11,5,21,9,3,7]:[32,13,9,17,3,11])
    c.lineWidth=pencil?3.5:4.7;c.globalAlpha=pencil?.52:.83;c.stroke()
    c.setLineDash([]);c.globalAlpha=1
  }
  const focus=d.area&&areas.find(a=>a.name===d.area)
  if(focus){
    path(focus,true);c.lineWidth=7;c.strokeStyle=paper;c.stroke()
    c.lineWidth=4;c.strokeStyle=ink;c.stroke()
  }
  c.save()
  c.translate(ox,oy)
  c.fillStyle=grain;c.fillRect(left-ox,left-oy,w,h)
  c.restore()
  const boxes=[]
  function reserve(x,y,w,h){
    if(x-w/2<42||x+w/2>958||y-h/2<42||y+h/2>978||boxes.some(b=>Math.abs(x-b.x)<(w+b.w)/2&&Math.abs(y-b.y)<(h+b.h)/2))return false
    boxes.push({x,y,w,h});return true
  }
  if(d.compass)reserve(898,110,102,124)
  if(d.marker){
    const [x,y]=project(d.marker);boxes.push({x,y,w:70,h:70})
    c.save();c.translate(x,y);c.beginPath();c.moveTo(0,23);c.bezierCurveTo(-54,-12,-12,-39,0,-13);c.bezierCurveTo(16,-43,51,-9,0,23)
    c.strokeStyle=paper;c.lineWidth=13;c.stroke();c.fillStyle='#ef1849';c.fill();c.strokeStyle=ink;c.lineWidth=4;c.stroke();c.restore()
  }
  const icons=landmarks[d.city]
  // Keep the central landmark pair at its true coordinates, even in a tight city center.
  const [first,second]=icons.slice(0,2).map(icon=>project(icon.point))
  const separation=Math.max(Math.abs(first[0]-second[0]),Math.abs(first[1]-second[1]))
  const primaryScale=Math.max(.65,Math.min(1.34,separation/104))
  if(d.icons!==false)for(const [i,icon] of icons.entries()){
    const [x,y]=project(icon.point)
    const target=icon.signature?1.32:icon.signature===false?.86:i<2?primaryScale:icon.scale*1.17
    let scale=Math.min(target,(x-42)/51,(958-x)/51,(y-42)/51,(978-y)/51)
    if(scale<.62)continue
    if(!reserve(x,y,102*scale,102*scale)){
      scale*=.78
      if(!reserve(x,y,102*scale,102*scale))continue
    }
    c.save();c.translate(x,y);c.scale(scale,scale);icon.draw(c);c.restore()
  }
  const [x0,y0]=point(30,30),[x1,y1]=point(970,990)
  const printed=areas.filter(a=>a.right>=x0&&a.left<=x1&&a.bottom<=y0&&a.top>=y1)
  const size=printed.length<26?37:printed.length<60?33:29
  const pixelsPerDegree=(w+20)/(east-west)
  const extent=a=>(a.right-a.left)*(a.top-a.bottom)
  if(d.labels!==false)for(const a of printed.sort((a,b)=>a===focus?-1:b===focus?1:extent(b)-extent(a))){
    const lines=a.words
    const span=a.span*pixelsPerDegree
    const ideal=a===focus?39:Math.min(size,Math.max(19,Math.round(16+span*.115)))
    const angle=a.angle+.038*Math.sin(a.label[0]*700)
    const anchors=a.anchors.map(project).filter(([x,y])=>x>42&&x<958&&y>42&&y<978)
    if(!anchors.length)continue
    fit: for(let s=ideal;;s=Math.max(19,s-3)){
      c.font=`${s}px Kalam`
      const w=Math.max(...lines.map(t=>c.measureText(t).width))
      if(a!==focus&&w>span+22&&s>19)continue
      const h=lines.length*s+Math.abs(angle)*w
      for(const [x,y] of anchors){
        if(!reserve(x,y,w+17+Math.abs(angle)*lines.length*s,h+13))continue
        c.save();c.translate(x,y);c.rotate(angle)
        c.strokeStyle=paper;c.lineWidth=s*.17;c.fillStyle=ink
        lines.forEach((t,i)=>letterLine(c,t,(i-(lines.length-1)/2+.36)*s,s))
        c.restore()
        break fit
      }
      if(s===19)break
    }
  }
  if(detail&&d.labels!==false)streetNames(c,streets,reserve)
}

function compass(c){
  c.save();c.translate(898,114);c.rotate(-.05)
  c.strokeStyle=ink;c.lineWidth=3;c.fillStyle=paper
  c.beginPath();c.arc(0,0,35,0,Math.PI*2);c.fill();c.stroke()
  c.beginPath();c.moveTo(-44,0);c.lineTo(44,0);c.stroke()
  c.beginPath();c.moveTo(0,-38);c.lineTo(13,0);c.lineTo(0,38);c.lineTo(-13,0);c.closePath();c.fill();c.stroke()
  c.fillStyle='#ff5747';c.beginPath();c.moveTo(0,-37);c.lineTo(12,0);c.lineTo(-12,0);c.fill()
  c.fillStyle=ink;c.strokeStyle=paper;c.lineWidth=6;c.font='26px Kalam';c.strokeText('N',0,-42);c.fillText('N',0,-42)
  c.restore()
}

export function draw(canvas,map,d,tile,buffer) {
  const c=canvas.getContext('2d'),scale=canvas.width/1000
  const [name,country]=cities[d.city],pencil=d.style==='pencil'
  const grain=c.createPattern(tile,'repeat')
  c.save();c.scale(scale,scale);c.lineCap='round';c.lineJoin='round';c.textAlign='center'
  c.fillStyle=paper;c.fillRect(0,0,1000,1250)
  c.fillStyle=grain;c.globalAlpha=.32;c.fillRect(0,0,1000,1250);c.globalAlpha=1
  const pad=buffer?(buffer.width/scale-920)/2:0
  const layer=buffer?buffer.getContext('2d'):c
  layer.save()
  if(buffer){
    layer.scale(scale,scale);layer.translate(pad-40,pad-40)
    layer.lineCap='round';layer.lineJoin='round';layer.textAlign='center'
  }else{
    c.beginPath();c.rect(40,40,920,940);c.clip()
  }
  artwork(layer,map,d,grain,pad)
  layer.restore()
  function crop(dx,dy,factor=1){
    const x=pad+460-(460+dx)/factor,y=pad+470-(470+dy)/factor
    const w=920/factor,h=940/factor
    if(buffer){
      if(x<0||y<0||x+w>920+2*pad||y+h>940+2*pad)return false
      c.drawImage(buffer,x*scale,y*scale,w*scale,h*scale,40,40,920,940)
    }
    if(d.compass)compass(c)
    c.strokeStyle=ink;c.lineWidth=pencil?2.5:4;c.strokeRect(40,40,920,940)
    c.lineWidth=1.6;c.beginPath();c.moveTo(37,44)
    c.quadraticCurveTo(295,36,963,39);c.quadraticCurveTo(956,660,961,983)
    c.quadraticCurveTo(673,976,38,982);c.quadraticCurveTo(44,534,39,37);c.stroke()
    return true
  }
  crop(0,0)
  drawTitle(c,name,pencil)
  c.fillStyle=ink;c.font='37px Kalam';c.fillText(d.caption.trim()||d.area||country,500,1181,892)
  c.font='16px Brush';c.fillText(map.credits,500,1225,920)
  c.restore()
  if(buffer)return (dx,dy,factor)=>{
    c.save();c.scale(scale,scale);c.lineCap='round';c.lineJoin='round';c.textAlign='center'
    const drawn=crop(dx,dy,factor)
    c.restore()
    return drawn
  }
}
