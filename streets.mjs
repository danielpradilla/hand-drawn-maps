const ink='#24273b',paper='#fff6dd'
const roofs=['#f27458','#ffb438','#273452','#e65785','#139e86','#ffd16a']
const main=new Set(['motorway','primary','secondary','trunk','tertiary'])

// Draw each tile inside its unbuffered bounds. Labels are placed across tile seams.
export function streetArt(c,tiles,project,pencil,pad){
  const labels=[]
  for(const {paths,nw,se} of tiles){
    const [x,y]=project(nw),[u,v]=project(se)
    if(x>960+pad||u<40-pad||y>980+pad||v<40-pad)continue
    c.save();c.beginPath();c.rect(x-.25,y-.25,u-x+.5,v-y+.5);c.clip()
    function draw(feature){
      const {lines,left,right,top,bottom,extent}=feature,sx=(u-x)/extent,sy=(v-y)/extent
      if(x+left*sx>965+pad||x+right*sx<35-pad||y+top*sy>985+pad||y+bottom*sy<35-pad)return false
      c.beginPath()
      for(const line of lines){
        c.moveTo(x+line[0].x*sx,y+line[0].y*sy)
        for(let i=1;i<line.length;i++)c.lineTo(x+line[i].x*sx,y+line[i].y*sy)
      }
      return true
    }
    for(const f of paths.park)if(draw(f)){c.fillStyle='#78bd76';c.fill('evenodd')}
    for(const f of paths.water)if(draw(f)){c.fillStyle='#54bce4';c.fill('evenodd')}
    c.globalAlpha=pencil?.64:.92
    for(const f of paths.building)if(draw(f)){
      const k=((f.left*73856093 ^ f.bottom*19349663 ^ f.right*83492791)>>>0)%roofs.length
      c.fillStyle=roofs[k];c.fill('evenodd')
      const large=(f.right-f.left)*(f.bottom-f.top)*((u-x)/f.extent)**2>160
      c.strokeStyle=large?'#302541bd':paper;c.lineWidth=large?1.2:.85;c.stroke()
    }
    c.globalAlpha=1
    for(const f of paths.transportation)if(draw(f)){
      const major=main.has(f.kind)
      c.lineWidth=major?11:f.kind==='path'?1.5:4
      c.strokeStyle=paper;c.stroke()
      if(major){c.setLineDash([8,6]);c.strokeStyle='#843f36a1';c.lineWidth=1.5;c.stroke();c.setLineDash([])}
    }
    c.restore()
    for(const f of paths.transportation_name){
      const sx=(u-x)/f.extent,sy=(v-y)/f.extent
      for(const line of f.lines){
        const a=line[0],b=line.at(-1),dx=(b.x-a.x)*sx,dy=(b.y-a.y)*sy
        const length=Math.hypot(dx,dy)
        if(length<95)continue
        const px=x+(a.x+b.x)*sx/2,py=y+(a.y+b.y)*sy/2
        if(px<60||px>940||py<60||py>960)continue
        labels.push({x:px,y:py,name:f.name,angle:Math.atan2(dx<0?-dy:dy,Math.abs(dx)),length})
      }
    }
  }
  return labels
}

export function streetNames(c,labels,reserve){
  const placed=new Set()
  c.font='18px Kalam';c.strokeStyle=paper;c.lineWidth=5;c.fillStyle=ink
  for(const {x,y,name,angle,length} of labels.sort((a,b)=>b.length-a.length)){
    if(placed.size>=20)break
    if(placed.has(name))continue
    const w=c.measureText(name).width
    if(w>length||!reserve(x,y,w*Math.cos(angle)+30,w*Math.abs(Math.sin(angle))+30))continue
    placed.add(name);c.save();c.translate(x,y);c.rotate(angle)
    c.strokeText(name,0,6);c.fillText(name,0,6);c.restore()
  }
}
