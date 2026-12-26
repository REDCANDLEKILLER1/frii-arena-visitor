// Feet, seconds, cubic feet. Finite storage reaches ordered from bow to stern.
export const count=40, dz=10, top=1040, zAt=i=>top-i*dz
export function axis(z){return -31-49*Math.exp(-(((z-780)/75)**2))+22*Math.sin((z-850)/40)+10*Math.sin((z-940)/22)}
export function width(z){return 11+3*Math.sin(z*.058)+24*Math.exp(-(((z-658)/21)**2))+8*Math.exp(-(((z-1029)/15)**2))}
export const bed=z=>.8+(z-640)*.026
export const cells=Array.from({length:count},(_,i)=>{
 let z=zAt(i+.5),ds=Math.hypot(dz,axis(z+5)-axis(z-5)),area=ds*width(z)*2
 return {z,ds,area,v:area*2.5,q:0,travel:0}
})
export const loop={tank:21000,filter:2700,rate:1,clog:0,feed:0,drain:0,clean:0}
export const total=()=>loop.tank+loop.filter+cells.reduce((n,c)=>n+c.v,0)
export function step(dt){
 let L=loop
 L.clog=Math.min(.8,L.clog+dt*.00022)
 L.feed=Math.min(L.tank/dt,110*L.rate)
 L.clean=Math.min(L.filter/dt,145*(1-L.clog),L.filter/17)
 L.tank+=dt*(L.clean-L.feed)
 let input=L.feed
 for(let i=0;i<count;i++){
  let c=cells[i],down=cells[i+1],depth=c.v/c.area
  let slope=Math.max(0,(bed(c.z)+depth-(down?bed(down.z)+down.v/down.area:bed(640)+1.85))/c.ds)
  let q=Math.min(c.v/dt,110*Math.pow(depth/2.5,1.65)*Math.sqrt(slope*c.ds/.26))
  c.travel+=dt*q*c.ds/Math.max(c.v,.1)
  c.v+=(input-q)*dt;c.q=q;input=q
 }
 L.drain=input;L.filter+=(input-L.clean)*dt
}
