import * as T from './src/three.mjs'
import {cells,loop,step,width,axis,bed,zAt} from './river.mjs'
const half=[293, 291, 290, 288, 286, 285, 282, 280, 277, 275, 273, 270, 268, 266, 263, 260, 256, 253, 249, 246, 243, 239, 235, 231, 226, 220, 214, 209, 203, 197, 192, 187, 182, 176, 171, 166, 161, 156, 151, 144, 137, 131, 124, 117, 110, 104, 97, 87, 76, 65]
const {sin,cos,PI,exp,hypot,max,min}=Math,V=(...a)=>new T.Vector3(...a),$=s=>document.getElementById(s)
let seed=9843;const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),mix=(a,b,f)=>a+(b-a)*f,clamp=(x,l,h)=>max(l,min(h,x))
function span(z){let a=clamp((z-600)/10,0,48.99),k=Math.floor(a);return mix(half[k],half[k+1],a-k)-14}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.16,950),gl=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
document.body.prepend(gl.domElement);gl.setPixelRatio(min(devicePixelRatio,1.35))
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
scene.background=new T.Color(0xcce9e6);scene.fog=new T.FogExp2(0x92bfbd,.0067)
const sun=new T.DirectionalLight(0xffefc1,2.45);sun.position.set(82,147,95);scene.add(sun,new T.HemisphereLight(0xe6fbff,0x857556,1.48))
const mat=(color,extra={})=>new T.MeshStandardMaterial({color,...extra}),lit=color=>new T.MeshBasicMaterial({color}),bronze=mat(0xcfa66a,{metalness:.42,roughness:.32}),ink=mat(0x163641),ice=lit(0x89fcff),warm=lit(0xffedba),bark=mat(0x604022),stone=mat(0x596154,{flatShading:true})
const mesh=(g,m,x=0,y=0,z=0)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);scene.add(o);return o}
const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(.73,1,1,8),rock=new T.DodecahedronGeometry(1),batches=new Map(),obj=new T.Object3D()
function inst(g,m,x,y,z,w,h,d,yaw=0,color=0xffffff,q=null){
 if(![x,y,z,w,h,d].every(Number.isFinite))throw Error("Nonfinite instance");obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,yaw,0);if(q)obj.quaternion.copy(q);obj.updateMatrix()
 if(!batches.has(m))batches.set(m,new Map());let b=batches.get(m);if(!b.has(g))b.set(g,[]);b.get(g).push([obj.matrix.clone(),new T.Color(color)])
}
const box=(m,...a)=>inst(cube,m,...a),up=V(0,1,0)
function beam(m,p,q,r,d=r,g=cube){let a=q.clone().sub(p),b=p.clone().lerp(q,.5);inst(g,m,...b.toArray(),r,a.length(),d,0,0xffffff,new T.Quaternion().setFromUnitVectors(up,a.normalize()))}
function tex(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const hill=(x,z)=>{let dist=Math.abs(x-axis(z))-width(z),a=clamp((dist-1)/31,0,1);a=a*a*(3-2*a)
let y=bed(z)+2.84+clamp(dist*.32,-3,1)+a*(4+2.2*sin(x*.071+z*.05)+1.8*cos(z*.089)+1.3*sin(x*.122-z*.045))
for(let [cx,cz,r,h] of [[-175,759,45,27],[159,710,59,29],[92,862,48,22],[-115,890,46,21],[28,1024,38,13]])y+=a*h*exp(-((x-cx)**2+(z-cz)**2)/(r*r))
y=mix(10,y,clamp((hypot(x-78,z-790)-55)/22,0,1));return mix(y,14,clamp((z-909)/11,0,1)*clamp((994-z)/7,0,1)*clamp((Math.abs(x)-44)/11,0,1))}
const soil=tex(512,512,(c)=>{
 c.fillStyle='#dad7be';c.fillRect(0,0,512,512)
 let k=seed
 for(let i=0;i<27000;i++){
 c.fillStyle=i%2?'#4d532653':'#fffffa99'
 c.fillRect(R()*512,R()*512,1+R()*3,1+R()*6)}
 seed=k
})
soil.wrapS=soil.wrapT=T.RepeatWrapping;soil.repeat.set(42,38)
const bg=new T.PlaneGeometry(1,1,185,170),p=bg.attributes.position,colors=[],green=new T.Color()
for(let i=0;i<p.count;i++){
 let z=842+p.getY(i)*444,x=p.getX(i)*2*span(z),y=hill(x,z),bank=Math.abs(x-axis(z))-width(z)
 p.setXYZ(i,x,y,z);green.setHex(bank<3?0x71664b:0x536b32).multiplyScalar((.56+R()*.29+.16*sin(x*.3+z*.2))*(.75+.26*cos(z*.17+x*.082)))
 colors.push(...green.toArray())
}
bg.setAttribute('color',new T.Float32BufferAttribute(colors,3));bg.computeVertexNormals()
mesh(bg,mat(0xffffff,{map:soil,vertexColors:true,side:T.DoubleSide}))
// The two-deck vault, with a glazed oculus over each structural bay.
const windowMat=mat(0x457181,{roughness:.28,metalness:.3})
for(let s of [-1,1])for(let z=620;z<1064;z+=4){
 let x=s*span(z+2),a=Math.atan((span(z+4)-span(z))*s/4)
 box(windowMat,x,15,z+2,1,30,4.12/cos(a),a)
 for(let y of [9,19,29])box(y===40?warm:bronze,x-s*.6,y,z+2,.3,.35,4.12/cos(a),a)
 if(z%20===0)box(ink,s*(span(z)-1),15,z,2,30,2)
}
for(let z of [620,1064])box(ink,0,15,z,span(z)*2,30,1)
const bark2=mat(0x39291c)
let trees=[]
const leafTex=tex(256,256,(c)=>{
 for(let n=0;n<36;n++){let a=R()*6.28,r=R()*86,x=128+r*cos(a),y=128+r*sin(a)
 c.strokeStyle='#798675';c.lineWidth=2;c.beginPath();c.moveTo(128,139);c.lineTo(x,y);c.stroke()
 for(let j=0;j<65;j++){let xx=x+R()*62-31,yy=y+R()*54-27;c.fillStyle='hsl(78,30%,'+(35+R()*42-yy*.065)+'%)';c.beginPath();c.ellipse(xx,yy,3+R()*6,1.5+R()*2,a+R()*3,0,7);c.fill()}}
})
let leafM=new T.MeshLambertMaterial({map:leafTex,alphaTest:.43,side:T.DoubleSide}),plane=new T.PlaneGeometry(),shade=tex(64,64,c=>{let a=c.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#000b');a.addColorStop(1,'#0000');c.fillStyle=a;c.fillRect(0,0,64,64)}),shadow=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,color:0x091506})
function tree(x,z,h){
 let y=hill(x,z)-.6;h=min(h,47-y);let r=h*.027,base=V(x,y,z),tip=V(x+R()*5-2.5,y+h*.75,z+R()*4-2)
 trees.push([x,z,r]);beam(bark,base,tip,r,r,rod)
 inst(plane,shadow,x,y+.85,z,h*.55,h*.55,1,0,0xffffff,new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2))
 let tint=[0x709d52,0xa5cb54,0x5e9b5b,0x438353,0x98ba4c][Math.floor(R()*5)]
 for(let j=0;j<10;j++){
 let a=j*2.4+x,rad=h*(.13+R()*.16)*(1-j*.051),q=base.clone().lerp(tip,.44+j*.057),b=q.clone().add(V(rad*sin(a),(.14+R()*.12)*h,rad*cos(a)))
 beam(bark2,q,b,r*.39,r*.39,rod)
 if(j<6)beam(bark,base.clone().add(V(0,3*r,0)),V(x+r*2.8*cos(a),y-.2,z+r*2.8*sin(a)),r*.52,r*.52,rod)
 for(let k=0;k<2;k++){let w=(.25+R()*.18)*h;inst(plane,leafM,b.x+R()*4-2,b.y+R()*4-2,b.z+R()*4-2,w,w*.84,1,0,tint,new T.Quaternion().setFromEuler(new T.Euler(R()*2,2*k+a,R()*.9)))}
 }}
for(let i=0;i<345;i++){
 let z=630+R()*422,x=(2*R()-1)*(span(z)-10),d=Math.abs(x-axis(z))-width(z)
 if(hypot(x-78,z-790)<68||d<6||z>908&&z<1005&&Math.abs(x)>40||hypot(x,z-780)<41||Math.abs(z-869)<8||Math.abs(z-713)<8||Math.abs(Math.abs(x)-100)<25&&Math.abs(z-680)<30)continue
 tree(x,z,17+R()**.62*53)
}
for(let j=0;j<1440;j++){
 let z=630+R()*422,x=(2*R()-1)*(span(z)-4)
 if(j<580)x=axis(z)+(j%2?1:-1)*(width(z)+R()*7-2)
 let y=hill(x,z),r=.25+R()**3*2.7
 if(hypot(x-78,z-790)<60||z>911&&z<997&&Math.abs(x)>43||hypot(x,z-780)<37)continue
 inst(rock,stone,x,y-.5,z,r,r*.8,r*1.38,x,0xffffff)
}
// Lily beds, nursery lights and holographic specimens.
const holograms=[],pods=[],glass=mat(0x73eeff,{transparent:true,opacity:.135,roughness:.15,depthWrite:false})
const cyan=new T.MeshBasicMaterial({color:0x53eeff,transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false})
const herb=new T.SphereGeometry(1,5,3),sprout=mat(0x90c855),fern=mat(0x50a86a)
function rosette(x,y,z,r){
 for(let j=0;j<8;j++){
 let a=j*2.4,f=R()*.55+.4
 inst(herb,j%3?fern:sprout,x+sin(a)*r*.42,y+r*f*.5,z+cos(a)*r*.42,r*.174,r*.06,r*.65,0,0xffffff,new T.Quaternion().setFromEuler(new T.Euler(-f,a,0,'YXZ')))
 }}
for(let i=0;i<480;i++){
 let z=628+R()*426,x=axis(z)+(i%2?1:-1)*(width(z)+3+R()**2*28)
 if(hypot(x,z-780)>36&&!(z>910&&z<998&&Math.abs(x)>43))rosette(x,hill(x,z),z,.6+R()*2.8)
}
for(let side of [-1,1]){
 for(let j=0;j<5;j++){
 let z=927+j*13,end=span(z+5)-5
 for(let x=61;x<end;x+=21){
 let X=x*side
 if(j===2||x===61||x+19>end)continue
 for(let h of [15,20,25]){
 box(ink,X,h,z,16,.78,5);box(bronze,X,h+.43,z,16,.12,5)
 box(ice,X,h-.45,z,15.8,.12,4.8)
 for(let k=-6;k<=6;k+=2)rosette(X+k,h+.52,z,1.75)
 }
 for(let k of [-7.8,7.8])box(bronze,X+k,19.6,z,.25,11,.4)
 }
 }
 for(let x of [61,124]){
 let X=side*x,z=953
 pods.push([X,z])
 for(let [y,r,h,m] of [[14.6,5,1.2,ink],[15.3,5,.26,bronze],[15.6,4.6,.32,ice],[21.4,4.5,11,glass],[27,4.6,.25,bronze],[27.3,4.3,.12,ice]])inst(rod,m,X,y,z,r,h,r)
 let holo=new T.Group();scene.add(holo);holo.position.set(X,20,z);holograms.push(holo)
 for(let j=0;j<15;j++){let a=j*2.4,leaf=new T.Mesh(new T.SphereGeometry(1,12,7),new T.MeshBasicMaterial({color:0x28ddff,wireframe:true,transparent:true,opacity:.53,blending:T.AdditiveBlending}));leaf.position.set(1.08*sin(a),j*.37-2.6,1.08*cos(a));leaf.rotation.set(-.4,a,0,'YXZ');leaf.scale.set(.63,.17,1.51);holo.add(leaf)}
 let ring=new T.Mesh(new T.TorusGeometry(3,.054,6,56),cyan);ring.rotation.x=PI/2;holo.add(ring)
 }}
// Ring remains open through both decks. Protected rail and access ramps.
function ringpath(radius,elev){
 for(let j=0;j<80;j++){let a=(j+.5)*PI/40,x=radius*sin(a),z=780+radius*cos(a)
 box(ink,x,elev-.5,z,radius*.08,1,10,a)
 for(let r of [radius-4.6,radius+4.6]){
 if(r>radius&&Math.abs(cos(a))>.98)continue
 for(let [y,m] of [[.12,ice],[3.35,bronze]])box(m,r*sin(a),elev+y,780+r*cos(a),r*.08,.15,.18,a)
 if(j%2===0)box(bronze,r*sin(a),elev+1.7,780+r*cos(a),.16,3.4,.16)
 }}}
ringpath(36,40)
for(let z of [713,869,955]){
 let x=axis(z),len=width(z)+18,y=bed(z)+5
 for(let i=-len;i<len;i+=1.15)box(bronze,x+i,y,z,1.09,.45,9)
 for(let s of [-1,1]){
 box(ink,x,y-.42,z+s*4.25,len*2,.64,.65);box(warm,x,y+3.2,z+s*4.25,len*2,.12,.19)
 for(let k=-len;k<len;k+=5)box(ink,x+k,y+1.6,z+s*4.25,.15,3.24,.15)
 }}
// The return tank sits on a raised plinth. Twelve feet of habitat below the pump intake.
const A=78,B=790,radius=28,base=11,area=Math.PI*radius*radius
function drum(r,y,h,m){return mesh(new T.CylinderGeometry(r,r,h,80),m,A,y,B)}
drum(29.5,base-2,4,ink)
const shelf=mat(0x19414a)
for(let j=0;j<96;j++){
 let a=2*PI*j/96
 box(shelf,A+34.7*sin(a),10.06,B+34.7*cos(a),2.61,.27,11.7,a)
 for(let r of [30,39.8])box(r===30?ice:bronze,A+r*sin(a),10.26,B+r*cos(a),2.72,.1,.18,a)
}
const liquid=drum(27.92,base,1,new T.MeshBasicMaterial({color:0x0ab8cd,transparent:true,opacity:.21,depthWrite:false,side:T.DoubleSide}));liquid.renderOrder=3
const wall=mesh(new T.CylinderGeometry(28,28,37,96,1,true),new T.MeshPhongMaterial({color:0x87eeff,specular:0xffffff,shininess:72,transparent:true,opacity:.1,depthWrite:false}),A,base+18.5,B)
wall.renderOrder=4
for(let [dy,m,h] of [[0,bronze,1],[.6,ice,.22],[12,bronze,.22],[36,bronze,1],[35.3,ice,.28]])drum(28.4,base+dy,h,m).geometry=new T.CylinderGeometry(28.4,28.4,h,96,1,true)
for(let j=0;j<12;j++){
 let a=(j+.5)*PI/6
 box(bronze,A+28.1*sin(a),base+18,B+28.1*cos(a),.38,36,.43,a)
}
for(let j=0;j<75;j++){
 let a=j*2.4,r=26*R()**.5,h=2+R()*4
 inst(rock,stone,A+r*sin(a),base,B+r*cos(a),h*.68,h*.44,h,a)
 rosette(A+r*sin(a),base+h*.29,B+r*cos(a),2+R()*3)
}
const fish=new T.InstancedMesh(new T.SphereGeometry(1,14,9),mat(0xffffff,{roughness:.32,metalness:.18}),36*6)
fish.frustumCulled=false;scene.add(fish)
let school=Array.from({length:36},(_,i)=>[R()*6.28,11+R()*14,4+R()*5,.09+.068*R(),.6+R()*.75,[0xff9637,0xffdc88,0x3adbd7,0xc4efff][i%4]])
const bubbles=new T.BufferGeometry(),bp=new Float32Array(840)
bubbles.setAttribute('position',new T.BufferAttribute(bp,3))
let mist=new T.Points(bubbles,new T.PointsMaterial({size:.14,color:0xceffff,transparent:true,opacity:.7}));mist.frustumCulled=false;scene.add(mist)
function aquarium(t){
 let level=12+loop.tank/area;liquid.scale.y=level;liquid.position.y=base+level/2
 for(let i=0;i<280;i++){
 let j=i*3,u=(t*(1.3+i%8*.14)+i*7.39)%level
 bp[j]=A+sin(i*2.38)*(i%3?12:17)+sin(t+u)*.29;bp[j+1]=base+u;bp[j+2]=B+cos(i*2.38)*(i%3?12:17)
 }
 bubbles.attributes.position.needsUpdate=true
 school.forEach(([a,r,y,w,s,c],i)=>{
 a+=w*t;let x=A+r*sin(a),z=B+r*cos(a),h=base+y+.58*sin(a*7)+max(0,level-12)*(i%5)/6
 function part(k,dx,dy,dz,l,v,d,tint,b=0){
 obj.position.set(x+s*(dx*cos(a)+dz*sin(a)),h+dy*s,z+s*(dz*cos(a)-dx*sin(a)))
 obj.scale.set(l*s,v*s,d*s);obj.rotation.set(0,a,b,'YXZ');obj.updateMatrix();fish.setMatrixAt(6*i+k,obj.matrix);fish.setColorAt(6*i+k,new T.Color(tint))}
 part(0,0,0,0,1.38,.55,.38,c);part(1,-1.45,.24,.2*sin(t*6+i),.6,.22,.09,c,-.64);part(2,-1.45,-.24,.2*sin(t*6+i),.6,.22,.09,c,.64);part(3,-.21,.53,0,.54,.18,.06,c,-.44)
 for(let q of [-1,1])part(q<0?4:5,.87,.12,q*.286,.094,.094,.054,0x071923)
 })
 fish.instanceMatrix.needsUpdate=fish.instanceColor.needsUpdate=true
}

import {canopy} from './canopy.js'
const dining=canopy({scene,cam,inst,beam,mesh,mat,lit,tex,box,cube,leafM,R,V,sun})
for(let [m,geos] of batches)for(let [g,arr] of geos){
 let im=new T.InstancedMesh(g,m,arr.length)
 arr.forEach(([a,c],i)=>{im.setMatrixAt(i,a);im.setColorAt(i,c)});scene.add(im)
}
const surface=new T.PlaneGeometry(1,1,12,160),pos=surface.attributes.position
const refl=new T.WebGLRenderTarget(320,200),mirror=cam.clone(),M=new T.Matrix4()
const um={clock:{value:0},reflection:{value:refl.texture},refmat:{value:M}}
const water=mesh(surface,new T.ShaderMaterial({side:T.DoubleSide,uniforms:um,vertexShader:`
varying vec3 world;varying vec2 st;attribute float travel;varying float phase;
void main(){world=position;st=uv;phase=travel;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform float clock;uniform sampler2D reflection;uniform mat4 refmat;varying vec3 world;varying vec2 st;varying float phase;
void main(){
 vec2 p=world.xz+vec2(0.,phase);
 float a=sin(dot(p,vec2(1.24,.83))+sin(p.y*.62+clock*.46))+sin(dot(p,vec2(-.5,1.55))+cos(p.x*.87));
 float b=cos(p.y*2.+sin(p.x*1.15)+clock*.52)+sin(p.x*3.2-p.y*1.33+sin(clock*.57+p.y));
 vec3 v=normalize(cameraPosition-world),n=normalize(vec3(a*.05,1.,b*.044-.026));
 float rim=abs(st.x-.5)*2.,f=.08+.87*pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec4 r=refmat*vec4(world,1.);vec2 uv=r.xy/r.w*.5+.5;
 vec3 sky=texture2D(reflection,clamp(uv+vec2(a,b)*.008,.002,.998)).rgb;
 vec3 col=mix(vec3(.008,.104,.112),vec3(.09,.32,.24),pow(rim,3.))*(.9+.09*a+.05*b);
 col+=vec3(.046,.095,.065)*pow(max(0.,1.-abs(a+b)),3.);
 col=mix(col,sky,f*.87+.12);
 col+=vec3(1.,.86,.55)*pow(max(0.,dot(reflect(-v,n),normalize(vec3(.51,1.,.68)))),64.)*.75;
 col+=vec3(.45,.61,.52)*smoothstep(.92,1.03,rim+.025*a)*(.48+.18*b);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`}))
let travel=new T.BufferAttribute(new Float32Array(pos.count),1);surface.setAttribute('travel',travel);water.frustumCulled=false
function wave(){
 for(let i=0;i<pos.count;i++){
 let uv=surface.attributes.uv,t=1-uv.getY(i),z=1040-t*400,b=clamp(t*40-.5,0,38.9999),k=b|0,c=cells[k],d=cells[k+1],u=uv.getX(i)*2-1
 pos.setXYZ(i,axis(z)+width(z)*u,bed(z)+mix(c.v/c.area,d.v/d.area,b-k),z);travel.setX(i,mix(c.travel,d.travel,b-k))
 }
 pos.needsUpdate=travel.needsUpdate=true
}
const views={'Aquarium':[65,733,.22,.195],'Glass rail':[78,754,0,.09],'River Walk':[-32,869,0,-.21],'West ridge':[-175,759,1.51,-.25],'East ridge':[159,712,-1.18,-.21],'Headwaters':[-30,1020,-2.44,-.19],'Canopy':[0,744,0,-.17],'Seed vault':[-52,948,-1.08,.04],'Orchid lab':[51,951,1.39,.05],'Lower basin':[35,656,-1.42,-.16]}
let x,z,yaw,pitch,high,keys={},move=[0,0],look,stick
const titles=['Waterfall','Sunset','Starlight'],spots=[36,0,18],action=$('action')
let deck=false,sitting=null,closeSeat=null,zone=-1
function mood(i){
 if(zone===i)return
 zone=i;dining.lighting(i,dining.seats[spots[i]].a)
 $('spot').textContent=titles[i]+' Terrace'
}
function sit(s){
 sitting=s;deck=true;high=false;mood(s.zone)
 x=s.eye.x;z=s.eye.z;yaw=s.a+PI;pitch=-.215
 cam.position.set(x,s.eye.y,z)
 $('places').style.display='none';$('stick').hidden=true;document.querySelector('footer').hidden=true
 action.hidden=false;action.textContent='Stand up';$('hint').textContent='Drag to look around'
 move=[0,0];keys={}
}
function stand(){
 let s=sitting;if(!s)return
 let r=hypot(s.chair.x,s.chair.z-830)+3
 x=r*sin(s.a)+s.x*cos(s.a);z=830+r*cos(s.a)-s.x*sin(s.a);sitting=null;pitch=-.43
 $('stick').hidden=false;$('hint').textContent='Tap a chair to sit'
}
action.onclick=()=>sitting?stand():closeSeat&&sit(closeSeat)
function visit(name){
 if(titles.includes(name)){sit(dining.seats[spots[titles.indexOf(name)]]);return}
 sitting=null;deck=false;zone=-1;action.hidden=true;$('stick').hidden=false;document.querySelector('footer').hidden=false
 $('hint').textContent='Drag to look · Stick or WASD to walk'
 dining.lighting(0,0);scene.fog.density=.0067;
 [x,z,yaw,pitch]=views[name];high=name==='Canopy';$('spot').textContent=name;$('places').style.display='none';cam.position.y=ground(x,z)+5.5}
for(let name of [...titles,...Object.keys(views)]){let b=document.createElement('button');b.textContent=name;b.onclick=()=>visit(name);$('places').append(b)}
$('menu').onclick=()=>$('places').style.display=$('places').style.display==='block'?'none':'block'
$('pump').onclick=()=>{loop.rate=loop.rate===1?.5:loop.rate===.5?0:1;$('pump').textContent='Pump · '+loop.rate*100+'%'}
$('filter').onclick=()=>{loop.clog=0;$('filter').textContent='Rinsed ✓';setTimeout(()=>$('filter').textContent='Filter',1600)}
let dragging=e=>{if(e.pointerId===stick){let b=$('stick').getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,r=max(38,hypot(dx,dy));move=[dx/r,-dy/r];document.querySelector('i').style.transform='translate('+move[0]*35+'px,'+(-move[1]*35)+'px)'}
 if(look&&look.id===e.pointerId){yaw-=(e.clientX-look.x)*.004;pitch=clamp(pitch-(e.clientY-look.y)*.004,-1.45,1.42);look.x=e.clientX;look.y=e.clientY}}
$('stick').onpointerdown=e=>{stick=e.pointerId;$('stick').setPointerCapture(stick);dragging(e)}
gl.domElement.onpointerdown=e=>{look={ox:e.clientX,oy:e.clientY,id:e.pointerId,x:e.clientX,y:e.clientY};gl.domElement.setPointerCapture(e.pointerId)}
onpointermove=dragging;onpointerup=onpointercancel=e=>{if(e.pointerId===stick){stick=null;move=[0,0];document.querySelector('i').style.transform=''}if(e.pointerId===look?.id){
 if(deck&&!sitting&&e.type==='pointerup'&&hypot(e.clientX-look.ox,e.clientY-look.oy)<10){
 let best=85,pick
 for(let s of dining.seats){if(hypot(x-s.chair.x,z-s.chair.z)>11)continue
 for(let pt of [s.chair.clone().add(V(0,2.4,0)),s.table.clone().add(V(0,2.6,0))]){
 let v=pt.project(cam),d=hypot((1+v.x)*innerWidth/2-e.clientX,(1-v.y)*innerHeight/2-e.clientY)
 if(v.z<1&&v.z>0&&d<best){best=d;pick=s}}}if(pick)sit(pick)}
 look=null}}
onkeydown=e=>{keys[e.code]=1;if(!e.repeat&&e.code==="KeyE"&&!action.hidden)action.click()};onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={};move=[0,0];look=null}
function crossing(x,z){return [713,869,955].find(a=>Math.abs(a-z)<4&&Math.abs(x-axis(a))<width(a)+18)}
function ground(x,z){let a=crossing(x,z);return high?40:a?bed(a)+5.22:hill(x,z)}
function ok(x,z){
 let r=hypot(x,z-780)
 if(high)return r>32&&r<40
 return hypot(x-A,z-B)>31&&z>626&&z<1058&&Math.abs(x)<span(z)-3&&r>31&&(crossing(x,z)||z<640||z>1040||Math.abs(x-axis(z))>width(z)+1.5)&&!trees.some(([a,b,c])=>hypot(a-x,b-z)<c+.75)&&!pods.some(([a,b])=>hypot(x-a,z-b)<5.4)&&!(z>=923&&z<=983&&Math.abs(x)>72&&Math.abs(z-953)>5&&Math.abs(x)<span(z)-14&&Math.abs(((z-920.5)%13)-6.5)<3.25)
}
visit(titles[Number(location.hash.slice(1))]||'Waterfall');let prev=performance.now(),tick=0,acc=0
function draw(now){
 let dt=clamp((now-prev)/1000,0,.12);prev=now;acc+=dt;while(acc>=.025){step(.025);acc-=.025}
 let a=move[0]+(+!!keys.KeyD)-(+!!keys.KeyA),b=move[1]+(+!!keys.KeyW)-(+!!keys.KeyS),d=dt*15/max(1,hypot(a,b))
 let X=x+d*(b*sin(yaw)-a*cos(yaw)),Z=z+d*(b*cos(yaw)+a*sin(yaw))
 if(deck){
 if(!sitting){
 if(dining.valid(X,z))x=X;if(dining.valid(x,Z))z=Z
 let best=8;closeSeat=null
 for(let s of dining.seats){let d=hypot(x-s.chair.x,z-s.chair.z);if(d<best){best=d;closeSeat=s}}
 action.hidden=!closeSeat
 if(closeSeat){action.textContent='Sit down';mood(closeSeat.zone)}
 }
 cam.position.set(x,mix(cam.position.y,sitting?84.28:85.5,1-exp(-dt*12)),z)
 }else{
 if(ok(X,z))x=X;if(ok(x,Z))z=Z
 cam.position.set(x,mix(cam.position.y,ground(x,z)+5.5,1-exp(-dt*10)),z)}cam.rotation.set(pitch,yaw+PI,0,'YXZ')
 for(let h of holograms){h.rotation.y=now*.00048;h.children.at(-1).position.y=sin(now*.0015)*3}
 aquarium(now*.001);um.clock.value=now*.001
 if(tick%2===0){wave()
 let n=V(0,1,-.026).normalize(),e=cam.position.clone(),plane=V(0,3.3,640)
 mirror.copy(cam);mirror.position.addScaledVector(n,-2*e.sub(plane).dot(n));mirror.up.copy(up).reflect(n);mirror.lookAt(mirror.position.clone().add(cam.getWorldDirection(V()).reflect(n)));mirror.updateMatrixWorld()
 M.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 if(!deck&&(Math.abs(x-axis(z))-width(z)<85||high)||deck&&tick%12===0){water.visible=false;bgMesh.visible=false;gl.setRenderTarget(refl);gl.render(scene,mirror);gl.setRenderTarget(null);water.visible=bgMesh.visible=true}
 }
 if(tick++%6===0)$('read').innerHTML='<b>RETURN　'+loop.drain.toFixed(1)+' ft³/s</b><br>Aquarium '+(12+loop.tank/area).toFixed(1)+' ft · Filter '+Math.round((1-loop.clog)*100)+'%'
 gl.render(scene,cam);requestAnimationFrame(draw)
}
const bgMesh=scene.children.find(o=>o.geometry===bg)
requestAnimationFrame(draw)
