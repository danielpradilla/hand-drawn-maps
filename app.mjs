import {cities,home,styles,frame,prepare,texture,draw,contains} from './poster.mjs'
const $=id=>document.getElementById(id)
const poster=$('poster'), download=$('download'), query=$('query'), results=$('results')
const design={city:'geneva',center:home('geneva'),zoom:2,marker:null,caption:'',style:'pop'}
const create=(width,height)=>Object.assign(document.createElement('canvas'),{width,height})
const textures={}, thumbs={}, cache=new Map()
let map,mode,revision=0,searchId=0,pending=false,drag
const tile=style=>textures[style]??=texture(create,style)
const fonts=Promise.all(['Brush','Kalam'].map(f=>document.fonts.load(`32px ${f}`)))
function redraw(){
  if(!map||pending)return
  pending=true
  requestAnimationFrame(()=>{pending=false;if(map)draw(poster,map,design,tile(design.style))})
}
function samples(){
  if(!map)return
  const sample=create(520,650)
  for(const [style,canvas] of Object.entries(thumbs)){
    draw(sample,map,{...design,center:home(design.city),zoom:2,style,marker:null},tile(style))
    canvas.getContext('2d').drawImage(sample,110,180,300,150,0,0,300,150)
  }
}
for(const [style,title] of Object.entries(styles)){
  const button=document.createElement('button')
  thumbs[style]=create(300,150)
  button.append(thumbs[style],title)
  button.setAttribute('aria-pressed',design.style===style)
  button.onclick=()=>{
    design.style=style
    for(const b of $('styles').children)b.setAttribute('aria-pressed',b===button)
    redraw()
  }
  $('styles').append(button)
}
const cityName=id=>id==='geneva'?'Geneva':cities[id][0]
for(const id in cities)$('city').add(new Option(cityName(id),id))
async function json(url,options){
  const r=await fetch(url,options)
  if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||'Could not load data. Try again.')
  return r.json()
}
async function load(id){
  if(cache.has(id))return cache.get(id)
  const [data,layers]=await Promise.all(['','-layers'].map(s=>json(`data/${id}${s}.json`)))
  const result={map:prepare(data,layers),data,layers};cache.set(id,result);return result
}
function ready(){
  if(!mode)return
  download.disabled=!map||mode==='disabled'
  download.textContent=mode==='paid'?'Download PNG · CHF 0.99':mode==='local'?'Download PNG':'Checkout unavailable'
  $('mode').textContent='4,000 × 5,000 px'+(mode==='local'?' · Local export, no charge':' · PNG')
}
function mark(p){design.marker=p;$('heart').checked=!!p;$('hint').hidden=!p;redraw()}
function zoom(z){design.zoom=Math.max(1,Math.min(8,z));$('zoom').value=design.zoom;redraw()}
async function select(id,point=null){
  const rev=++revision;++searchId;results.replaceChildren();$('notice').textContent='Drawing '+cityName(id)+'…';download.disabled=true
  try{
    const [{map:next,data,layers}]=await Promise.all([load(id),fonts])
    if(rev!==revision)return
    map=next;design.city=id;$('city').value=id;design.center=point||home(id);zoom(point?4:2);mark(point)
    $('caption').placeholder=cities[id][1];$('notice').textContent='';$('message').textContent=''
    $('credit').replaceChildren()
    const [credit,source]=data.credit.split(/(?:;| —) (?=https:)/)
    for(const [text,href] of [[credit,data.source||source],[layers.credit,layers.source],['OpenStreetMap license','https://www.openstreetmap.org/copyright']]){
      const a=document.createElement('a');a.textContent=text;a.href=href;a.target='_blank';a.rel='noopener';$('credit').append(a,document.createElement('br'))
    }
    samples();redraw();ready()
  }catch(e){if(rev===revision){$('city').value=design.city;$('notice').textContent=`Could not draw ${cityName(id)}. ${e.message}`;ready()}}
}
$('city').onchange=e=>{query.value='';select(e.target.value)}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')
query.oninput=()=>{++searchId;results.replaceChildren();$('notice').textContent=''}
$('search').onsubmit=async e=>{
  e.preventDefault();const text=query.value.trim(),token=++searchId
  results.replaceChildren();if(!text)return
  const match=Object.keys(cities).find(id=>[id,norm(cities[id][0])].includes(norm(text)))
  if(match)return select(match)
  $('notice').textContent='Looking up address…'
  try{
    const {features}=await json(`https://photon.komoot.io/api/?limit=8&q=${encodeURIComponent(text)}`,{referrerPolicy:'no-referrer'})
    const seen=new Set()
    for(const {geometry:{coordinates:p},properties:a} of features){
      if(token!==searchId)return
      const id=Object.keys(cities).find(k=>Math.abs(p[0]-cities[k][2])<.58&&Math.abs(p[1]-cities[k][3])<.4)
      if(!id||!(await load(id)).map.areas.some(area=>contains(area,p)))continue
      if(token!==searchId)return
      const label=[a.street?[a.street,a.housenumber].filter(Boolean).join(' '):a.name,a.postcode,cityName(id)].filter(Boolean).join(', ')
      if(seen.has(label))continue
      seen.add(label);const button=document.createElement('button');button.textContent=label
      button.onclick=()=>{query.value=label;select(id,p)};results.append(button)
    }
    if(token===searchId)$('notice').textContent=seen.size?'Select a result to mark it.':'No match in the eight cities. Include the city in your address.'
  }catch{if(token===searchId)$('notice').textContent='Address lookup unavailable. Select a city and place a heart manually.'}
}
$('caption').oninput=e=>{design.caption=e.target.value;redraw()}
$('heart').onchange=e=>mark(e.target.checked?design.center:null)
$('zoom').oninput=e=>zoom(+e.target.value)
$('minus').onclick=()=>zoom(design.zoom/1.3);$('plus').onclick=()=>zoom(design.zoom*1.3)
$('reset').onclick=()=>{design.center=home(design.city);zoom(2)}
function pan(p){
  const [x,y]=p
  if(map?.areas.some(a=>a.left<=x&&x<=a.right&&a.bottom<=y&&y<=a.top)){design.center=p;redraw()}
}
poster.onpointerdown=e=>{
  if(!map||drag||e.button!==0)return
  poster.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,scale:1000/poster.getBoundingClientRect().width,point:frame(design).point,moved:false}
}
poster.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&dx*dx+dy*dy<=16)return
  drag.moved=true
  pan(drag.point(500-dx*drag.scale,510-dy*drag.scale))
}
poster.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if(!drag.moved&&design.marker){
    const r=poster.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*1250/r.height
    if(x>60&&x<940&&y>60&&y<960)mark(drag.point(x,y))
  }
  drag=null
}
poster.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null}
poster.onkeydown=e=>{
  const move={ArrowLeft:[-50,0],ArrowRight:[50,0],ArrowUp:[0,-50],ArrowDown:[0,50]}[e.key]
  if(move){e.preventDefault();pan(frame(design).point(500+move[0],510+move[1]))}
  if(e.key==='+'||e.key==='-')zoom(design.zoom*(e.key==='+'?1.3:1/1.3))
}
function save(blob,filename){
  if(!blob)throw Error('PNG export failed. Try another browser.')
  const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
download.onclick=async()=>{
  download.disabled=true;$('message').textContent=''
  try{
    if(mode==='local'){
      const canvas=create(4000,5000),filename=design.city+'-poster.png'
      draw(canvas,map,design,tile(design.style));save(await new Promise(resolve=>canvas.toBlob(resolve)),filename)
    }else if(mode==='paid'){
      const {url}=await json('checkout.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({design})})
      location.assign(url)
    }
  }catch(e){$('message').textContent=e.message}finally{ready()}
}
async function checkout(){
  try{
    mode=(await json('checkout.php?mode=status')).mode
    const id=new URLSearchParams(location.search).get('session_id')
    if(id){
      $('message').textContent='Preparing your paid download…'
      const r=await fetch('checkout.php?session_id='+encodeURIComponent(id))
      if(!r.ok)throw Error((await r.json()).error)
      save(await r.blob(),'paper-atlas.png');$('message').textContent='Download started. Reload this page to download again.'
    }
  }catch(e){mode??='disabled';$('message').textContent=e.message}finally{ready()}
}
await select('geneva');checkout()
