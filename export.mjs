import {readFileSync} from 'node:fs'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {cities,styles,prepare,texture,draw} from './poster.mjs'

const design=JSON.parse(readFileSync(0,'utf8'))
const point=p=>Array.isArray(p)&&p.length===2&&Number.isFinite(p[0])&&Math.abs(p[0])<=180&&Number.isFinite(p[1])&&Math.abs(p[1])<=90
if(!Object.hasOwn(cities,design.city)||typeof design.city!=='string'||!Object.hasOwn(styles,design.style)||
  !point(design.center)||!(design.marker===null||point(design.marker))||
  !Number.isFinite(design.zoom)||design.zoom<1||design.zoom>8||typeof design.caption!=='string'||[...design.caption].length>60)throw Error('Invalid poster')
const file=path=>readFileSync(new URL(path,import.meta.url))
GlobalFonts.register(file('fonts/CaveatBrush-Regular.ttf'),'Brush')
GlobalFonts.register(file('fonts/Kalam-Bold.ttf'),'Kalam')
const data=suffix=>JSON.parse(file(`data/${design.city}${suffix}.json`))
const canvas=createCanvas(4000,5000)
draw(canvas,prepare(data(''),data('-layers')),design,texture(createCanvas,design.style))
process.stdout.write(await canvas.encode('png'))
