import {cities,home,styles,frame,prepare,texture,draw,contains} from './poster.mjs'
import {streets} from './vendor/streets.mjs'

const $=id=>document.getElementById(id)
const poster=$('poster'), download=$('download'), query=$('query'), results=$('results')
const design={city:'geneva',center:home('geneva'),zoom:2,marker:null,caption:'',style:'pop'}
const create=(width,height)=>Object.assign(document.createElement('canvas'),{width,height})
const textures={}, thumbs={}, cache=new Map()
const viewButtons=document.querySelectorAll('.views button')
const tabs=document.querySelectorAll('[aria-controls]')
const still=create(poster.width*1.25,poster.width*1.27)
const tile=style=>textures[style]??=texture(create,style)
const fonts=Promise.all(['Brush','Kalam'].map(f=>document.fonts.load(`32px ${f}`)))
let map,revision=0,searchId=0,pending=false,drag,loading=false,saving=false,fetching=false
let detailTimer,viewId=0,stale=false,painted,settleTimer,crop

// Narrow screens open one panel at a time. Wide screens always show them all.
function show(id){
  for(const tab of tabs){
    const panel=$(tab.getAttribute('aria-controls')),open=panel.id===id
    if(!open&&panel.contains(document.activeElement))tab.focus()
    tab.setAttribute('aria-expanded',open)
    panel.classList.toggle('open',open)
  }
}
for(const tab of tabs)tab.onclick=()=>show(tab.getAttribute('aria-expanded')==='true'?null:tab.getAttribute('aria-controls'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')show()})
function redraw(){stale=true;refresh()}
function refresh(){
  if(!map||pending)return
  pending=true
  requestAnimationFrame(()=>{pending=false;if(stale||!slide())paint()})
}
function paint(){
  stale=false;clearTimeout(settleTimer)
  crop=draw(poster,map,design,tile(design.style),still)
  painted=design.center
}
// Moving the last full drawing keeps up with the pointer; a full repaint follows when it rests.
function slide(){
  if(!drag||!crop)return false
  const [x,y]=frame(design).project(painted)
  if(!crop(x-500,y-510))return false
  clearTimeout(settleTimer);settleTimer=setTimeout(redraw,160)
  return true
}
function samples(){
  const sample=create(520,650)
  for(const [style,canvas] of Object.entries(thumbs)){
    draw(sample,map,{city:design.city,center:home(design.city),zoom:2,style,caption:''},tile(style))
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
const ids=Object.keys(cities).sort((a,b)=>cityName(a).localeCompare(cityName(b),'en'))
for(const id of ids)$('city').add(new Option(cityName(id),id))
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')
async function json(url){
  const r=await fetch(url,{signal:AbortSignal.timeout(20000)})
  if(!r.ok)throw Error('Could not load data.')
  return r.json()
}
async function load(id){
  if(cache.has(id))return cache.get(id)
  const [data,layers]=await Promise.all(['','-layers'].map(s=>json(new URL(`data/${id}${s}.json`,import.meta.url))))
  const result={map:prepare(data,layers),data,layers}
  if(cache.size>=4)cache.delete(cache.keys().next().value)
  cache.set(id,result)
  return result
}
function ready(){
  download.disabled=!map||loading||fetching||saving
  const label=saving?'Preparing PNG…':'Download PNG'
  if(download.textContent!==label)download.textContent=label
  poster.setAttribute('aria-busy',loading)
}
function mark(p){design.marker=p;$('heart').checked=!!p;$('hint').hidden=!p;redraw()}
const width=()=>cities[design.city][4]
const minZoom=1.35
const maxZoom=()=>width()*3
function viewChanged(sliding=false){
  const token=++viewId
  clearTimeout(detailTimer)
  const close=width()*2/design.zoom<=2.4
  const mode=close?'street':design.zoom>2.7?'district':'overview'
  for(const b of viewButtons)b.setAttribute('aria-pressed',b.id===mode)
  fetching=close;ready()
  const status=close?'Loading streets…':''
  if($('detailStatus').textContent!==status)$('detailStatus').textContent=status
  if(!close)design.detail=null
  if(sliding)refresh();else redraw()
  if(close)detailTimer=setTimeout(async()=>{
    try{
      const detail=await streets(frame(design).point)
      if(token!==viewId)return
      design.detail=detail
      $('detailStatus').textContent=''
    }catch{
      if(token!==viewId)return
      design.detail=null
      $('detailStatus').textContent='Street tiles unavailable. Showing the neighborhood map. Zoom out or retry Street.'
    }
    fetching=false;ready();redraw()
  },170)
}
function zoom(z){
  design.zoom=Math.max(minZoom,Math.min(maxZoom(),z))
  $('zoom').value=100*Math.log(design.zoom/minZoom)/Math.log(maxZoom()/minZoom)
  viewChanged()
}
function focusArea(index){
  show()
  $('area').value=index
  const area=map.areas[index]
  if(!area)return reset()
  design.center=area.label
  design.area=area.name
  $('caption').placeholder=area.name
  const [x,y]=area.label
  const radiusKm=111.32*Math.max(y-area.bottom,area.top-y,Math.cos(y*Math.PI/180)*Math.max(x-area.left,area.right-x))
  zoom(Math.max(2.8,Math.min(width()*.72,width()/(radiusKm*1.25))))
}
function clearArea(){
  $('area').value=''
  design.area=''
  $('caption').placeholder=cities[design.city][1]
}
function reset(){design.center=home(design.city);clearArea();zoom(2)}
function credit(data,layers){
  const node=$('credit');node.replaceChildren()
  const [name,source]=data.credit.split(/(?:;| —) (?=https:)/)
  for(const [text,href] of [[name,data.source||source],[layers.credit,layers.source],['OpenStreetMap license','https://www.openstreetmap.org/copyright']]){
    const a=document.createElement('a');a.textContent=text;a.href=href;a.target='_blank';a.rel='noopener';node.append(a,document.createElement('br'))
  }
  const estimated=map.areas.filter(a=>a.approximate).length
  $('geography').textContent=estimated?`${map.areas.length} areas · ${estimated} estimated ${estimated===1?'boundary':'boundaries'}`:`${map.areas.length} mapped districts`
}
async function select(id,point=null){
  const rev=++revision;++searchId;results.replaceChildren();$('notice').textContent='Drawing '+cityName(id)+'…'
  loading=true;ready();$('area').disabled=true;$('city').value=id
  try{
    const [{map:next,data,layers}]=await Promise.all([load(id),fonts])
    if(rev!==revision)return
    drag=null;map=next;design.city=id;design.detail=null
    const options=map.areas.map((a,i)=>new Option(a.approximate?`${a.name} (estimated)`:a.name,i)).sort((a,b)=>a.text.localeCompare(b.text))
    $('area').replaceChildren(new Option('All areas',''),...options)
    design.center=point||home(id);zoom(point?width()*1.5:2);mark(point)
    clearArea();$('notice').textContent='';$('message').textContent=''
    credit(data,layers);samples();redraw()
    history.replaceState(null,'','#'+id)
  }catch(e){
    if(rev!==revision)return
    $('city').value=design.city;$('notice').textContent=`Could not draw ${cityName(id)}. Please retry.`
    show('place')
    console.error(e)
  }finally{
    if(rev===revision){loading=false;$('area').disabled=!map;ready()}
  }
}
$('city').onchange=e=>{query.value='';select(e.target.value)}
$('area').onchange=e=>focusArea(e.target.value)
$('surprise').onclick=()=>{
  const others=ids.filter(id=>id!==design.city)
  query.value='';select(others[Math.floor(Math.random()*others.length)])
}
function result(label,choose){
  const button=document.createElement('button');button.textContent=label
  button.onclick=()=>{query.value=label;show();results.replaceChildren();$('notice').textContent='';choose()}
  results.append(button)
}
query.oninput=()=>{
  ++searchId;results.replaceChildren();$('notice').textContent=''
  const q=norm(query.value);if(q.length<2)return
  for(const id of ids.filter(id=>norm(cityName(id)).startsWith(q)).slice(0,4))result(cityName(id),()=>select(id))
  map?.areas.forEach((a,i)=>{if(results.childElementCount<6&&norm(a.name).startsWith(q))result(`${a.name}, ${cityName(design.city)}`,()=>focusArea(i))})
}
$('search').onsubmit=async e=>{
  e.preventDefault();const text=query.value.trim(),token=++searchId
  results.replaceChildren();if(!text)return
  const match=ids.find(id=>[id,norm(cities[id][0])].includes(norm(text)))
  if(match){show();return select(match)}
  const index=map?.areas.findIndex(a=>a.name===text||(norm(text)&&norm(a.name)===norm(text)))
  if(index>=0)return focusArea(index)
  $('notice').textContent='Looking up address…'
  try{
    const reply=await fetch('search.php',{method:'POST',headers:{'X-Paper-Atlas':'address'},body:new URLSearchParams({q:text}),signal:AbortSignal.timeout(15000)})
    if(token!==searchId)return
    if(reply.status===429){$('notice').textContent='Please wait a second, then search again.';return}
    if(!reply.ok)throw Error('Address lookup unavailable')
    const {features}=await reply.json()
    const seen=new Set()
    for(const {geometry:{coordinates:p},properties:a} of features){
      if(token!==searchId)return
      const id=ids.find(k=>Math.abs(p[0]-cities[k][2])<.58&&Math.abs(p[1]-cities[k][3])<.4)
      if(!id||!(await load(id)).map.areas.some(area=>contains(area,p)))continue
      if(token!==searchId)return
      const label=[a.street?[a.street,a.housenumber].filter(Boolean).join(' '):a.name,a.postcode,cityName(id)].filter(Boolean).join(', ')
      if(seen.has(label))continue
      seen.add(label);result(label,()=>select(id,p))
    }
    if(token===searchId)$('notice').textContent=seen.size?'Select a result to mark it.':'No match in the mapped areas. Include the city in your address.'
  }catch{if(token===searchId)$('notice').textContent='Address lookup unavailable. Select a city and place a heart manually.'}
}
$('caption').oninput=e=>{design.caption=e.target.value;redraw()}
$('heart').onchange=e=>mark(e.target.checked?design.center:null)
for(const key of ['labels','icons','compass'])$(key).onchange=e=>{design[key]=e.target.checked;redraw()}
$('zoom').oninput=e=>zoom(minZoom*(maxZoom()/minZoom)**(+e.target.value/100))
$('minus').onclick=()=>zoom(design.zoom/1.35);$('plus').onclick=()=>zoom(design.zoom*1.35)
$('reset').onclick=$('overview').onclick=reset
$('district').onclick=()=>zoom(Math.min(6,width()*.72))
$('street').onclick=()=>zoom(width()*1.5)
function pan(p){
  const [x,y]=p
  if(!map?.areas.some(a=>a.left<=x&&x<=a.right&&a.bottom<=y&&y<=a.top))return
  design.center=p
  const named=design.area
  if(named)clearArea()
  viewChanged(drag&&!named)
}
poster.onpointerdown=e=>{
  show()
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
  const {moved}=drag
  drag=null
  if(moved)redraw()
}
poster.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;redraw()}}
poster.onkeydown=e=>{
  const move={ArrowLeft:[-50,0],ArrowRight:[50,0],ArrowUp:[0,-50],ArrowDown:[0,50]}[e.key]
  if(move){e.preventDefault();pan(frame(design).point(500+move[0],510+move[1]))}
  if(e.key==='+'||e.key==='-')zoom(design.zoom*(e.key==='+'?1.35:1/1.35))
}
download.onclick=async()=>{
  saving=true;ready();$('message').textContent=''
  try{
    const canvas=create(4000,5000),filename=design.city+'-poster.png'
    draw(canvas,map,design,tile(design.style))
    const blob=await new Promise(resolve=>canvas.toBlob(resolve))
    if(!blob)throw Error('PNG export failed. Try another browser.')
    const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }catch(e){$('message').textContent=e.message}finally{saving=false;ready()}
}
const initial=location.hash.slice(1)
select(ids.includes(initial)?initial:'geneva')
