// Grove-local feet. Its zero is 120 ft below the arena.
import * as T from './src/three.mjs'
export function canopy({scene,cam,inst,beam,mesh,mat,lit,tex,box,cube,leafM,R,V,sun}){
 const {cos,sin,PI,hypot}=Math, tau=PI*2, Z=830,H=80
 const at=(a,r,h)=>V(r*sin(a),H+h,Z+r*cos(a))
 const brass=mat(0xc59654,{roughness:.32,metalness:.26}), light=lit(0xffdf94),blue=mat(0x182339),cream=mat(0xffefce),dark=mat(0x261f1e),glass=mat(0x9eceee,{transparent:true,opacity:.092,depthWrite:false,side:T.DoubleSide})
 const disc=new T.CylinderGeometry(1,1,1,24),sphere=new T.SphereGeometry(1,8,6),plane=new T.PlaneGeometry(), down=new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)
 function grain(wood){
 let t=tex(1024,1024,c=>{
 c.fillStyle=wood?'#64402b':'#302c30';c.fillRect(0,0,1024,1024)
 for(let i=0;i<(wood?4000:700);i++){
 c.strokeStyle=wood?(i%2?'#160b0688':'#ca865535'):(i%3?'#fbd79914':'#00000035')
 c.lineWidth=R()**3*6+.4;c.beginPath()
 let x=R()*1450-250,y=R()*1150-60
 for(let k=0;k<60;k++){c.lineTo(x,y);x+=wood?R()*3-1.5:R()*10;y+=wood?4:sin(x*.03)*4+R()*6-2}
 c.stroke()}
 });t.wrapS=t.wrapT=T.RepeatWrapping; t.anisotropy=4;return t}
 const marble=mat(0xffffff,{map:grain(false),roughness:.32}),trunk=mat(0xffffff,{map:grain(true)})
 const halo=tex(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.28,'#ffffff80');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const shade=new T.MeshBasicMaterial({map:halo,transparent:true,opacity:.91,depthWrite:false,color:0x100806}),pool=shade.clone();pool.color.set(0xffb45a);pool.opacity=.27;pool.blending=T.AdditiveBlending
 const edge=a=>99-5*cos(9*a), seats=[],obstacles=[]
 // Continuous scalloped gallery, paired glass balustrades
 function band(r1,r2,y1,y2,m){
 let pts=[],uv=[],ix=[]
 for(let i=0;i<=360;i++){let a=i*tau/360
 for(let [r,y] of [[r1,y1],[r2,y2]]){let p=at(a,r(a),y);pts.push(...p.toArray());uv.push(p.x/8,(p.z+y)/8)}
 let j=i*2;if(i)ix.push(j-2,j-1,j,j-1,j+1,j)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();m.side=T.DoubleSide;mesh(g,m)}
 const outer=()=>128
 band(edge,outer,0,0,marble);band(edge,outer,-1.6,-1.6,dark)
 for(let f of [edge,outer]){
 band(f,f,-1.6,0,brass);band(f,f,.04,3.25,glass)
 for(let h of [-1.12,.06,3.28])band(f,f,h,h+(h===3.28?.055:.095),h===3.28?brass:light)
 for(let i=0;i<90;i++){let a=tau*i/90;box(brass,...at(a,f(a),1.63).toArray(),.064,3.26,.065,a)}}
 // Branching giants framed by circular brass wells
 function giant(a,r,h,rad){
 let v=at(a,r,-80)
 if(r>90){obstacles.push([v.x,v.z,rad+1.55])
 for(let [m,w,y,d] of [[brass,1.55,.23,.46],[light,1.42,.48,.07],[dark,1.3,.54,.08]])inst(disc,m,v.x,H+y,v.z,rad+w,d,rad+w)
 for(let j=0;j<28;j++){let t=tau*j/28;inst(plane,leafM,v.x+cos(t)*(rad+.5),81.2,v.z+sin(t)*(rad+.5),3,2,1,t,0x649445)}
 inst(disc,brass,v.x,77,v.z,rad+1.25,3,rad+1.25)}
 let g=new T.CylinderGeometry(rad*.68,rad*1.44,h,40,28),p=g.attributes.position
 for(let j=0;j<p.count;j++){let t=Math.atan2(p.getX(j),p.getZ(j)),y=p.getY(j),s=1+.06*sin(13*t+y*.086)+.044*sin(19*t-y*.07);p.setXYZ(j,p.getX(j)*s,y,p.getZ(j)*s)}
 g.computeVertexNormals();g.attributes.uv.array.forEach((x,i,b)=>b[i]=x*(i%2?6:2));mesh(g,trunk,v.x,h/2,v.z)
 for(let j=0;j<13;j++){let t=j*2.4+a,y=h-25+j*1.65,b=V(v.x+cos(t)*15,y+5,v.z+sin(t)*15)
 beam(trunk,V(v.x,y,v.z),b,rad*.41,rad*.41,limb)
 for(let k=0;k<7;k++)inst(plane,leafM,b.x+R()*14-7,b.y+R()*6,b.z+R()*14-7,16,13,1,0,[0xa4b743,0x588852,0x64863a][k%3],new T.Quaternion().setFromEuler(new T.Euler(R()*3,t+k,R()))) }}
 const limb=new T.CylinderGeometry(.34,1,1,9)
 for(let i=0;i<9;i++){let a=tau*(i+.5)/9;giant(a,111,110+R()*9,4.1);if(i===0||i===3||i===6)giant(a,74,110,4.8)}
 const flute=new T.CylinderGeometry(1,1,1,6,1,true),back=new T.CylinderGeometry(1,1,1,30,1,true,-1.85,3.7);blue.side=T.DoubleSide
 const stem=new T.CylinderGeometry(.72,1,1,32),shadeG=new T.CylinderGeometry(.55,1,1,32)
 function table(a,zone){
 const r=edge(a)+3.15
 const P=(x,y,z)=>at(a,r+z,y).add(V(cos(a)*x,0,-sin(a)*x))
 function part(g,m,x,y,z,w,h,d=w){inst(g,m,...P(x,y,z).toArray(),w,h,d,a)}
 function spot(m,x,y,z,w){inst(plane,m,...P(x,y,z).toArray(),w,w,1,0,0xffffff,down)}
 const pos=P(0,0,0);obstacles.push([pos.x,pos.z,2.16])
 spot(shade,0,.018,0,7)
 for(let [m,y,w,h] of [[brass,.12,1,.18],[dark,1.22,.38,2.1],[brass,2.39,2.07,.16],[marble,2.5,2.03,.1]])part(disc,m,0,y,0,w,h)
 // Ribbed table lamp
 part(disc,brass,-.55,2.62,-1.32,.26,.12);part(disc,brass,-.55,2.89,-1.32,.044,.48)
 part(shadeG,light,-.55,3.15,-1.32,.31,.42);part(disc,brass,-.55,3.38,-1.32,.175,.045)
 for(let j=0;j<18;j++){let t=tau*j/18;beam(brass,P(-.55+.31*cos(t),2.95,-1.32+.31*sin(t)),P(-.55+.17*cos(t),3.36,-1.32+.17*sin(t)),.009)}
 spot(pool,-.55,2.56,-1.3,2.3)
 part(sphere,brass,.6,2.75,-1.14,.15,.23)
 for(let j=0;j<6;j++){let t=j*2.4;let b=P(.6+.22*cos(t),3.1+R()*.25,-1.14+.22*sin(t));beam(brass,P(.6,2.9,-1.14),b,.012);inst(sphere,cream,...b.toArray(),.08,.07,.1)}
 for(let s of [-1,1]){
 let x=s*1.09,z=1.96,eye=P(x,4.28,z+.48), chair=P(x,0,z+.36)
 seats.push({eye,chair,a,zone,x:s,table:pos});obstacles.push([chair.x,chair.z,1])
 spot(shade,x,.025,z+.36,3.8)
 part(disc,brass,x,.66,z+.36,.7,1.31);part(disc,blue,x,1.47,z+.36,.91,.34)
 part(back,blue,x,2.24,z+.36,.94,1.9);part(back,brass,x,3.21,z+.36,.95,.05)
 for(let j=-9;j<=9;j++){part(flute,blue,x+.934*sin(j*.19),2.25,z+.36+.934*cos(j*.19),.101,1.86)}
 let u=x*.79
 spot(shade,u,2.564,.74,1.52)
 for(let [m,w,h] of [[cream,.54,2.59],[brass,.52,2.608],[cream,.5,2.62],[brass,.359,2.631],[cream,.344,2.638]])part(disc,m,u,h,.74,w,.018)
 part(cube,blue,u+.09,2.69,.8,.29,.082,.83);part(cube,brass,u+.09,2.739,.77,.31,.022,.13)
 for(let k of [-1,1]){part(cube,brass,u+k*.64,2.595,.78,.048,.04,.79)
 if(k===1)part(cube,brass,u+.62,2.6,.57,.081,.03,.4)
 else for(let j=-1;j<=1;j++)part(cube,brass,u-.64+j*.041,2.595,.41,.022,.036,.24)}
 part(disc,brass,u+.49,2.575,.008,.144,.028);part(stem,glass,u+.49,2.83,.008,.161,.47);part(disc,glass,u+.49,3.07,.008,.121,.009)
 }}
 for(let i=0;i<9;i++)for(let d of [0,-.12,.12])table(i*tau/9+d,i<2||i===8?1:i<=4?2:0)
 // Panoramic habitat projection outside the live grove
 const sky=new T.MeshBasicMaterial({side:T.BackSide,fog:false})
 const panorama=mesh(new T.SphereGeometry(475,96,64),sky,0,H,Z)
 const env=scene.children.find(o=>o.isHemisphereLight)
 const skies=[0,1,2].map(i=>{let t=new T.TextureLoader().load('./vista'+i+'.webp');t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.set(2,2.095);t.offset.x=.5;t.offset.y=-.5;return t})
 function lighting(i,a){
 sky.map=skies[i];sky.needsUpdate=true
 // Center the wrap on the featured table
 panorama.rotation.y=a+PI/2+(i===1?-.65:i===0?-.08:0)
 sun.color.set([0xfff2ce,0xffb261,0xffce88][i]);sun.intensity=[2.1,1.72,.84][i]
 env.color.set([0xfff5dc,0xffdec7,0x93acff][i]);env.intensity=[1.4,1.08,.63][i]
 scene.fog.color.set([0x8ba695,0xd89b72,0x13243e][i]);scene.fog.density=.0029
 }
 return {seats,lighting,valid(x,z){let r=hypot(x,z-Z);return r>edge(Math.atan2(x,z-Z))+1&&r<127&&!obstacles.some(([u,v,w])=>hypot(u-x,v-z)<w+.63)}}
}
