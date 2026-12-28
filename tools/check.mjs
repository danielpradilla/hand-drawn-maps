import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {cities,home,styles,texture,draw,frame,prepare,contains} from '../poster.mjs'
import {landmarks} from '../landmarks.mjs'
import destinations from '../destinations.json' with {type:'json'}

GlobalFonts.registerFromPath('fonts/CaveatBrush-Regular.ttf','Brush')
GlobalFonts.registerFromPath('fonts/Kalam-Bold.ttf','Kalam')
const canvas=createCanvas(200,250)
const tiles=Object.keys(styles).map(style=>texture(createCanvas,style))
assert.equal(new Set(destinations.map(d=>d.id)).size,100)
let districts=0, estimated=0
for(const city in cities){
  const read=s=>JSON.parse(readFileSync(`data/${city}${s}.json`))
  const data=read('')
  const map=prepare(data,read('-layers'))
  assert(map.areas.length>=2,`${city}: no selectable neighborhoods`)
  assert(landmarks[city].length>=2&&landmarks[city].every(p=>typeof p.draw==='function'),`${city}: missing artwork`)
  const local=landmarks[city].filter(p=>p.signature!==false)
  const projection=frame({city,center:home(city),zoom:2})
  assert(local.some(({point})=>{
    const [x,y]=projection.project(point)
    return x>=74&&x<=926&&y>=74&&y<=946
  }),`${city}: no local illustration inside default crop`)
  districts+=map.areas.length
  if(data.approximate)estimated++
  const center=home(city)
  for(const area of map.areas){
    assert(area.anchors.every(p=>contains(area,p)),`${city}: misplaced ${area.name}`)
    assert(Number.isFinite(area.span)&&area.span>0,`${city}: no space for ${area.name}`)
    assert(Number.isInteger(area.color)&&area.color>=0&&area.color<6&&area.name.trim(),`${city}: invalid neighborhood`)
  }
  const moving={city,center,zoom:2}
  const start=frame(moving)
  for(const dx of [5,10,20,10,0]){
    moving.center=start.point(500-dx,510)
    const [x]=frame(moving).project(center)
    assert(Math.abs(x-500-dx)<1e-6,`${city}: drag drift at ${dx}`)
  }
  const images=new Set()
  for(const [index,style] of Object.keys(styles).entries()){
    const d={city,center,marker:center,zoom:2,style}
    const {point,project}=frame(d)
    assert.deepEqual(point(...project(center)),center)
    draw(canvas,map,d,tiles[index])
    const ctx=canvas.getContext('2d')
    const title=ctx.getImageData(0,204,200,30).data
    let ink=0
    for(let i=0;i<title.length;i+=4)if(title[i]<90)ink++
    assert(ink>350,`${city}: missing city lettering`)
    const pixels=ctx.getImageData(8,8,184,188).data
    let colored=0
    for(let i=0;i<pixels.length;i+=4)if(Math.max(...pixels.subarray(i,i+3))-Math.min(...pixels.subarray(i,i+3))>65)colored++
    assert(colored>2000,`${city} ${style}: empty or faded print`)
    images.add(pixels.reduce((sum,n)=>sum+n,0))
  }
  assert.equal(images.size,2)
  if(city==='geneva'){
    const ctx=canvas.getContext('2d')
    for(const [paper,rgb] of [[undefined,[255,253,249]],['#fff8e6',[255,248,230]],['#ebebeb',[235,235,235]]]){
      draw(canvas,map,{city,center,zoom:2,style:'pop',paper},tiles[0])
      assert.deepEqual([...ctx.getImageData(1,240,1,1).data],[...rgb,255])
    }
    const scroll=draw(canvas,map,{city,center,zoom:2,style:'pop',compass:true},tiles[0],createCanvas(250,254))
    const strip=()=>ctx.getImageData(15,70,95,60).data
    const before=strip(),title=ctx.getImageData(0,200,200,50).data
    assert(scroll(100,0))
    assert.deepEqual(ctx.getImageData(35,70,95,60).data,before)
    assert.deepEqual(ctx.getImageData(0,200,200,50).data,title)
    assert(!scroll(200,0))
    assert(scroll(0,0,2))
    assert(!scroll(0,0,.5))
    assert.deepEqual(ctx.getImageData(0,200,200,50).data,title)
  }
}
console.log(`${Object.keys(cities).length} cities · ${districts} districts · ${estimated} cities using estimates · both styles passed`)
