import travel from './travel.mjs'
import skylines from './skylines.mjs'
import harbors from './harbors.mjs'
import capitals from './capitals.mjs'
import bridges from './bridges.mjs'
import gardens from './gardens.mjs'

export default function illustrations(paints){
  return {...travel(paints),...skylines(paints),...harbors(paints),...capitals(paints),...bridges(paints),...gardens(paints)}
}
