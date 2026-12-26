import * as T from './three.mjs'
import fs from 'node:fs'
const read=n=>fs.readFileSync(n,'utf8'),data=JSON.parse(read('assets.json'));data.routes=JSON.parse(read('routes.json'))
const a=Function(read('scene.js')+';return makeWorld')()(T,data,null)
a.choose('Bridge');a.update(19);a.world.updateMatrixWorld(true)
const hull=a.world.getObjectByName('A03S shell')
let rc=new T.Raycaster()
hull.traverse(o=>{if(o.material)o.material.side=T.DoubleSide})
let out=[]
for(let z=600;z<=1100;z+=5){
let row=[z]
for(let y of [-40,-80,-120,-132,-140,-160]){
rc.set(new T.Vector3(-900,y,z),new T.Vector3(1,0,0))
let xs=rc.intersectObject(hull,true).map(i=>i.point.x)
row.push(Math.floor(Math.min(-xs.filter(x=>x<0).at(-1),xs.find(x=>x>0))||0))
}
out.push(row);if(z%50==0)console.log(row.join(' '))}
fs.writeFileSync('../sections.json',JSON.stringify(out))
