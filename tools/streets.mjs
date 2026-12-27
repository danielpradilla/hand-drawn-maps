import { VectorTile } from '@mapbox/vector-tile'
import Pbf from 'pbf'

// A small cache for panning around the same streets. Coordinates stay in tile units.
const tiles=new Map()
const n=2**14
const radians=Math.PI/180
const tile=([x,y])=>[(x/360+.5)*n,(1-Math.asinh(Math.tan(y*radians))/Math.PI)*n/2]
const location=(x,y)=>[(x/n-.5)*360,Math.atan(Math.sinh(Math.PI*(1-2*y/n)))/radians]
let template
async function bytes(url){
  const r=await fetch(url,{signal:AbortSignal.timeout(12000)})
  if(!r.ok)throw Error('Tile unavailable')
  return r
}
async function read(url){
  const vector=new VectorTile(new Pbf(new Uint8Array(await (await bytes(url)).arrayBuffer())))
  const paths={building:[],transportation:[],transportation_name:[],water:[],park:[]}
  for(const [key,items] of Object.entries(paths)){
    const layer=vector.layers[key]
    if(!layer)continue
    for(let i=0;i<layer.length;i++){
      const f=layer.feature(i),p=f.properties
      if(f.type<2||p.brunnel==='tunnel'||['rail','aerialway','ferry','shipway'].includes(p.class))continue
      if(key==='building'&&p.hide_3d)continue
      const name=p['name:en']||p['name:latin']||p.name
      if(key==='transportation_name'&&!name)continue
      let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
      const lines=f.loadGeometry()
      for(const line of lines)for(const {x,y} of line){
        left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
      }
      items.push({lines,left,right,top,bottom,extent:f.extent,name,kind:p.class})
    }
  }
  return paths
}
export async function streets(point){
  if(!template)template=(await (await bytes('https://tiles.openfreemap.org/planet')).json()).tiles[0]
  const [x0,y0]=tile(point(40,40)),[x1,y1]=tile(point(960,980))
  const promises=[]
  for(let x=Math.floor(x0);x<=x1;x++)for(let y=Math.floor(y0);y<=y1;y++){
    const url=template.replace('{z}','14').replace('{x}',x).replace('{y}',y)
    if(!tiles.has(url)){
      if(tiles.size>=16)tiles.delete(tiles.keys().next().value)
      tiles.set(url,read(url).catch(err=>{tiles.delete(url);throw err}))
    }
    promises.push(tiles.get(url).then(paths=>({paths,nw:location(x,y),se:location(x+1,y+1)})))
  }
  return Promise.all(promises)
}
