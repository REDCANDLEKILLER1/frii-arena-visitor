import {step,total,loop,cells} from './river.mjs'
import assert from 'node:assert/strict'
const start=total()
for(let r of [1,0,.5,1]){
 loop.rate=r
 for(let i=0;i<12000;i++){
  step(.025)
  assert(Math.abs(total()-start)<1e-5)
  assert(loop.tank>=0 && loop.filter>=0 && cells.every(c=>c.v>=0))
  assert(12+loop.tank/(Math.PI*28**2)<36)
 }
 console.log(r,loop.drain,loop.tank,12+loop.tank/(Math.PI*28**2))
}
