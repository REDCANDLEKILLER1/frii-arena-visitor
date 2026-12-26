// Grove-local feet. Its zero is 120 ft below the arena.
import * as T from './src/three.mjs'
export function canopy({scene,cam,inst,beam,mesh,mat,lit,tex,box,cube,leafM,R,V,sun}){
 const {cos,sin,PI,hypot}=Math, tau=PI*2, Z=830,H=80
 const at=(a,r,h)=>V(r*sin(a),H+h,Z+r*cos(a))
 const brass=mat(0xc59654,{roughness:.32,metalness:.26}), light=lit(0xffdf94),blue=mat(0x182339),cream=mat(0xffefce),dark=mat(0x261f1e),glass=mat(0x9eceee,{transparent:true,opacity:.092,depthWrite:false,side:T.DoubleSide})
 const disc=new T.CylinderGeometry(1,1,1,24),sphere=new T.SphereGeometry(1,8,6),plane=new T.PlaneGeometry(), down=new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)
 const load=(name,u=1,v=1)=>{
 const t=new T.TextureLoader().load('./'+name+'.webp');t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.repeat.set(u,v);t.anisotropy=4;return t}
 const marble=mat(0xf4eeeb,{map:load('stone'),roughness:.31,metalness:.14})
 const trunk=mat(0xc39f7c,{map:load('redwood'),roughness:.96})
 const satin=load('satin'),silk=load('silk',3)
 brass.map=satin;brass.metalness=.78;brass.roughness=.26;brass.color.set(0xffebc6)
 const linen=mat(0xffda94,{map:silk,emissiveMap:silk,emissive:0xffca7e,emissiveIntensity:1.04,side:T.DoubleSide})
 const studio=tex(512,256,(c,w,h)=>{
 let g=c.createLinearGradient(0,0,0,h)
 for(let [y,color] of [[0,'#b3c9d4'],[.31,'#fff3dc'],[.45,'#58422e'],[.53,'#141119'],[.62,'#d8a569'],[1,'#2a1811']])g.addColorStop(y,color)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<24;i++){c.fillStyle=i%3?'#fff5df':'#14202c';c.fillRect(i*22,52,3+(i%4)*2,88)}
 })
 studio.mapping=T.EquirectangularReflectionMapping
 for(let m of [brass,marble,glass,blue,cream]){m.envMap=studio;m.envMapIntensity=m===brass?1.62:.55}
 glass.opacity=.145;glass.roughness=.13;glass.metalness=.35
 const textile=tex(128,128,c=>{c.fillStyle='#b6bccc';c.fillRect(0,0,128,128);for(let j=0;j<128;j+=3){c.fillStyle='#ffffff65';c.fillRect(0,j,128,1);c.fillRect(j,0,1,128)}})
 blue.map=textile;blue.color.set(0x273b60)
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
 for(let j=0;j<p.count;j++){let t=Math.atan2(p.getX(j),p.getZ(j)),y=p.getY(j),s=1+.06*sin(13*t+y*.086)+.044*sin(19*t-y*.07);s*=1-.945*Math.pow(Math.max(0,1+(y-h/2)/23),2);p.setXYZ(j,p.getX(j)*s,y,p.getZ(j)*s)}
 g.computeVertexNormals();g.attributes.uv.array.forEach((x,i,b)=>b[i]=x*(i%2?6:2));mesh(g,trunk,v.x,h/2,v.z)
 // Each limb forks into smaller tapered branches. Leaf sprays attach at the stem.
 function fork(start,t,length,rise,w,depth){
 const end=start.clone().add(V(cos(t)*length,rise,sin(t)*length))
 const mid=start.clone().lerp(end,.48);mid.y-=w*.68;mid.x+=sin(t)*w;mid.z-=cos(t)*w
 beam(trunk,start,mid,w,w,limb);beam(trunk,mid,end,w*.69,w*.69,depth?limb:twig);inst(joint,trunk,...mid.toArray(),w*.72,w*.72,w*.72);if(depth)inst(joint,trunk,...end.toArray(),w*.51,w*.51,w*.51)
 if(depth){
 for(let side of [-1,1])fork(end,t+side*(.32+R()*.75),length*(.51+R()*.36),rise*(.29+R()*.74),w*.41,depth-1)
 }else{
 for(let k=0;k<3;k++){
 let l=7+R()*7,rot=new T.Quaternion().setFromEuler(new T.Euler(.4+R()*1.35,PI/2-t+(k-1)*1.41,R()*.7-.35,'YXZ'))
 let center=V(0,l*.36,0).applyQuaternion(rot).add(mid)
 inst(plane,leafM,...center.toArray(),l*1.3,l,1,0,[0xffedb4,0xb4cf99,0xf1efcd][k],rot)
 }}}
 for(let j=0;j<12;j++){
 let t=j*2.4+a+R()*.7,y=h-19+j*1.49
 fork(V(v.x,y,v.z),t,(9+R()*6)*(1-j*.039),5+R()*5,rad*(.23+R()*.14),2)}
 }
 const joint=new T.SphereGeometry(1,8,6),limb=new T.CylinderGeometry(.69,1,1,9,1,true),twig=new T.CylinderGeometry(.03,1,1,6,1,true)
 for(let i=0;i<9;i++){let a=tau*(i+.5)/9;giant(a+(i%3===1?.176:0),115,110+R()*10,4.1);if(i===0||i===3||i===6)giant(a+.04,74,116,4.45)}
 const flute=new T.CylinderGeometry(1,1,1,6,1,true),back=new T.CylinderGeometry(1,1,1,30,1,true,-1.85,3.7);blue.side=T.DoubleSide
 const tumbler=new T.CylinderGeometry(.157,.137,.46,32,1,true),lip=new T.CylinderGeometry(.16,.16,.006,32,1,true)
 const lathe=profile=>new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),40)
 const foot=lathe([[0,0],[.236,0],[.25,.017],[.25,.032],[.227,.04],[.237,.06],[.225,.082],[.118,.098],[.083,.12],[.048,.154],[.038,.183],[.038,.345],[.067,.37],[.068,.408],[0,.408]])
 const vase=lathe([[0,0],[.12,0],[.165,.11],[.158,.195],[.08,.26],[.061,.3],[.061,.35],[.07,.36],[0,.36]])
 const stalk=mat(0x385126),petal=mat(0xfff3e3,{emissive:0x483327})
 const pleat=new T.CylinderGeometry(.19,.315,.406,96,1,true)
 const pp=pleat.attributes.position
 for(let j=0;j<pp.count;j++){let scale=j%97%2?1.024:.978;pp.setXYZ(j,pp.getX(j)*scale,pp.getY(j),pp.getZ(j)*scale)}
 pleat.computeVertexNormals()
 const glow=tex(32,128,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);for(let [y,col] of [[0,"#72432c"],[.16,"#db9768"],[.65,"#fff6dc"],[1,"#d49964"]])g.addColorStop(y,col);c.fillStyle=g;c.fillRect(0,0,w,h)});linen.emissiveMap=glow;linen.emissiveIntensity=.84
 function table(a,zone){
 const r=edge(a)+3.15
 const P=(x,y,z)=>at(a,r+z,y).add(V(cos(a)*x,0,-sin(a)*x))
 function part(g,m,x,y,z,w,h,d=w){inst(g,m,...P(x,y,z).toArray(),w,h,d,a)}
 function spot(m,x,y,z,w){inst(plane,m,...P(x,y,z).toArray(),w,w,1,0,0xffffff,down)}
 const pos=P(0,0,0);obstacles.push([pos.x,pos.z,2.16])
 spot(shade,0,.018,0,7)
 for(let [m,y,w,h] of [[brass,.12,1,.18],[dark,1.22,.38,2.1],[brass,2.39,2.07,.16],[marble,2.5,2.03,.1]])part(disc,m,0,y,0,w,h)
 // Turned bronze foot, pleated fabric, rolled rims and warm spill.
 const lx=-1.49,lz=-.68
 spot(shade,lx,2.562,lz,1.44);spot(pool,lx,2.567,lz,2.55)
 part(foot,brass,lx,2.555,lz,1,1)
 part(pleat,linen,lx,3.18,lz,1,1)
 part(disc,brass,lx,2.974,lz,.32,.018)
 part(disc,brass,lx,3.388,lz,.196,.019)
 part(sphere,brass,lx,3.41,lz,.037,.046)
 part(sphere,light,lx,2.93,lz,.082,.072)
 spot(shade,.64,2.563,-1.07,.79);part(vase,brass,.64,2.555,-1.07,1,1)
 for(let j=0;j<6;j++){let t=j*2.4;let b=P(.64+.23*cos(t),3.11+R()*.25,-1.07+.23*sin(t));beam(stalk,P(.64,2.88,-1.07),b,.009)
 for(let k=0;k<5;k++){let angle=k*tau/5+t;inst(sphere,petal,b.x+.047*cos(angle),b.y+.015,b.z+.047*sin(angle),.05,.024,.034,-angle,0xffffff,new T.Quaternion().setFromEuler(new T.Euler(0,-angle,.48,'YXZ')))}
 inst(sphere,brass,...b.toArray(),.024,.03,.024)}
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
 part(disc,glass,u+.49,2.58,.008,.144,.036);part(tumbler,glass,u+.49,2.814,.008,1,1);part(lip,brass,u+.49,3.045,.008,1,1)
 }}
 for(let i=0;i<9;i++)for(let d of [0,-.12,.12])table(i*tau/9+d,i<2||i===8?1:i<=4?2:0)
 // Panoramic habitat projection outside the live grove
 // Blend the projection into the sky before the source image runs out.
 const sky=new T.MeshBasicMaterial({side:T.BackSide,fog:false})
 const zenith={value:new T.Color()},horizon={value:new T.Color()}
 sky.onBeforeCompile=sh=>{
 Object.assign(sh.uniforms,{zenith,horizon})
 sh.fragmentShader='uniform vec3 zenith,horizon;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 float altitude=(vMapUv.y-.5475)/2.095;
 vec3 atm=mix(horizon,zenith,smoothstep(.09,.41,altitude));
 diffuseColor.rgb=mix(diffuseColor.rgb,atm,smoothstep(.095,.213,altitude));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.026,.023),smoothstep(.15,.255,-altitude));
 `)}
 // Bronze radial conservatory glazing, concentric transoms and a central skylight
 const rail=new T.CylinderGeometry(1,1,1,8,1,true)
 const roof=(a,t)=>V(294*cos(a)*cos(t),103+80*sin(t),Z+294*sin(a)*cos(t))
 const count=36
 for(let j=0;j<count;j++){
 let a=tau*j/count
 for(let k=0;k<16;k++){
 let t=.47+k*.99/16,n=.47+(k+1)*.99/16
 beam(brass,roof(a,t),roof(a,n),.76,.76,rail)
 if(j%3===0)beam(light,roof(a,t).add(V(0,-.73,0)),roof(a,n).add(V(0,-.73,0)),.155,.155,rail)
 if(k===0)beam(brass,roof(a,t),roof(a+tau/count,t),.82,.82,rail);if(k%2===1)beam(brass,roof(a,n),roof(a+tau/count,n),k===15?.96:.29,k===15?.96:.29,rail)
 }}
 for(let r of [31,34,29])mesh(new T.TorusGeometry(r,r===31?.46:.17,8,96),r===31?brass:light,0,182,Z).rotation.x=PI/2
 const glazing=new T.MeshBasicMaterial({transparent:true,opacity:.085,color:0x8eb9cf,side:T.BackSide,depthWrite:false})
 mesh(new T.SphereGeometry(1,72,24,0,tau,0,PI/2),glazing,0,103,Z).scale.set(294,80,294)

 const panorama=mesh(new T.SphereGeometry(475,96,64),sky,0,H,Z)
 const env=scene.children.find(o=>o.isHemisphereLight)
 const skies=[0,1,2].map(i=>{let t=new T.TextureLoader().load('./vista'+i+'.webp');t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.set(2,2.095);t.offset.x=.5;t.offset.y=-.5;return t})
 function lighting(i,a){
 zenith.value.set([0x4277a1,0x6a6380,0x020617][i]);horizon.value.set([0xfff5df,0xffac60,0x183656][i])
 sky.map=skies[i];sky.needsUpdate=true
 // Center the wrap on the featured table
 panorama.rotation.y=a+PI/2+(i===1?-.65:i===0?-.08:0)
 sun.color.set([0xfff2ce,0xffb261,0xffce88][i]);sun.intensity=[2.1,1.72,.84][i]
 env.color.set([0xfff5dc,0xffdec7,0x93acff][i]);env.intensity=[1.4,1.08,.63][i]
 scene.fog.color.set([0x8ba695,0xd89b72,0x13243e][i]);scene.fog.density=.0029
 }
 return {seats,lighting,valid(x,z){let r=hypot(x,z-Z);return r>edge(Math.atan2(x,z-Z))+1&&r<127&&!obstacles.some(([u,v,w])=>hypot(u-x,v-z)<w+.63)}}
}
