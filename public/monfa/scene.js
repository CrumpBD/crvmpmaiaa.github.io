import {bathroom} from './bath.js'
import * as T from './three.module.min.js'
function ease(t,a,b){let s=T.MathUtils.clamp((t-a)/(b-a),0,1);return s*s*(3-2*s)}
export function makeScene(canvas){
const scene=new T.Scene(), camera=new T.PerspectiveCamera(44,1,.04,100)
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
scene.background=new T.Color(0xcadfe3)
scene.fog=new T.FogExp2(0xe4ebe4,.016)
const sky=new T.HemisphereLight(0xfff7ec,0xd0c5b0,1.55)
const sun=new T.DirectionalLight(0xffead0,2.25)
sun.position.set(-6,9,7);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:38})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.012;sun.shadow.bias=-.00012;sun.shadow.radius=3
scene.add(sky,sun)
let seed=9024
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
const mat=(color,spec={})=>new T.MeshStandardMaterial({color,roughness:.76,...spec})
function pattern(bg,fn,x,y){
 const c=document.createElement('canvas');c.width=c.height=1024
 const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,1024,1024);fn(ctx)
 for(let i=0;i<90000;i++){ctx.fillStyle=random()>.5?'#5e42301a':'#ffffff25';ctx.fillRect(random()*1024,random()*1024,1.5,1.5)}
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(x,y);map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 return mat(0xffffff,{map})
}
const floor=pattern('#988877',c=>{
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle='hsl(34 23% '+(73+random()*6)+'%)';c.fillRect(i*128,j*128,127,127)}
},1,1.35)
const stone=pattern('#efece2',c=>{
 for(let i=0;i<18;i++){let x=random()*1500;c.beginPath();c.moveTo(x,0);for(let j=0;j<=100;j++){x+=random()*18-15;c.lineTo(x,j*11)}c.strokeStyle='#82756740';c.lineWidth=1+random()*3;c.stroke()}
},1,1)
const iron=mat(0x232529), plaster=mat(0xe4dac7),chalk=mat(0xf9f3dd),pine=mat(0x274839),panel=mat(0x315843),brass=mat(0xbc8d4b,{metalness:.25}),oak=mat(0x99613f),black=mat(0x1f211e)
const glass=mat(0x94c6cd,{transparent:true,opacity:.22,depthWrite:false,roughness:.13,side:T.DoubleSide})
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,24,18),cylinder=new T.CylinderGeometry(1,1,1,28)
let parentRoot=scene
function mesh(g,m,x,y,z,w,h,d,p=parentRoot){
 const o=new T.Mesh(g,m);o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o)
 o.castShadow=o.receiveShadow=!m.transparent;return o
}
const box=(...args)=>mesh(cube,...args), oval=(...args)=>mesh(sphere,...args)
const cyl=(m,x,y,z,r,h,p)=>mesh(cylinder,m,x,y,z,r,h,r,p)
function group(p=parentRoot){let g=new T.Group();p.add(g);return g}
const tracks=[]
function move(o,a,b,dy=0,dx=0,dz=0,axis){
 const orig=o.position.clone(),offset=new T.Vector3(dx,dy,dz),size=o.scale.clone()
 tracks.push(t=>{let s=ease(t,a,b);o.visible=s>0;o.position.copy(orig).addScaledVector(offset,1-s);if(axis)o.scale[axis]=size[axis]*s})
 return o
}
if(canvas.id==='bathModel')return bathroom({scene,camera,renderer,tracks,box,glass,move,pattern,mat,oval,cyl,group,mesh,brass,plaster,black,sky,sun,ease})
// A Liverpool terrace seen from its enclosed yard. All dimensions are in metres.
const slate=mat(0x424a50),putty=mat(0xd2bda1),pipe=mat(0x242527),oxide=mat(0x914d34)
const terracotta=mat(0xb7613e),soffit=mat(0xf1e6d2),zinc=mat(0x394143),timber=mat(0x925c3d)
const warmLight=mat(0xffecbb,{emissive:0xffbe73,emissiveIntensity:1.05})
const masonry=pattern('#c0a994',c=>{
 for(let j=0;j<32;j++)for(let i=-1;i<10;i++){
 const x=(i+(j%2)*.5)*102.4,y=j*32
 c.fillStyle='hsl('+(9+random()*10)+' '+(31+random()*17)+'% '+(35+random()*16)+'%)'
 c.fillRect(x,y,99.5,29.7)
 c.fillStyle='#3c120e25';c.fillRect(x,y,99,2)
 for(let k=0;k<22;k++){c.fillStyle=random()<.5?'#281a110d':'#e4dcc40c';c.fillRect(x+random()*72,y+random()*25,random()*25,4)}
 }
},1,1)
const tile=pattern('#30383e',c=>{
 for(let j=0;j<16;j++)for(let i=-1;i<12;i++){
 c.fillStyle='hsl(210 8% '+(27+random()*10)+'%)';c.fillRect((i+.5*(j%2))*1024/12,j*64,84,60)}
},1,1)
function cladding(m,x,y,z,w,h,d,p=scene){
 const o=box(m,x,y,z,w,h,d,p)
 const g=o.geometry=cube.clone(),uv=g.attributes.uv
 for(let i=0;i<24;i++){const face=i>>2
 uv.setXY(i,uv.getX(i)*(face<2?d:w)/2.25,uv.getY(i)*(face===2||face===3?d:h)/2.40+(y-h/2)/2.4)}
 return o
}
const wall=(...args)=>cladding(masonry,...args)
const skyPane=pattern('#758b93',c=>{
 const grad=c.createLinearGradient(0,0,0,1024);grad.addColorStop(0,'#a4b6b6');grad.addColorStop(.55,'#62777c');grad.addColorStop(1,'#243139');c.fillStyle=grad;c.fillRect(0,0,1024,1024)
 c.fillStyle='#29313299';for(let x=0;x<1100;x+=320){c.fillRect(x,680,320,344);c.fillRect(x+170,528,45,200)}
 for(const x of [0,827])for(let j=0;j<20;j++){c.fillStyle='#e0e5d917';c.fillRect(x+j*10,0,5,1024)}
},1,1)
function sash(x,y,w,h,z,p=scene){
 box(putty,x,y+h/2+.11,z+.055,w+.23,.18,.16,p)
 box(putty,x,y-h/2-.074,z+.087,w+.22,.132,.24,p)
 box(black,x,y,z+.02,w+.11,h+.09,.04,p)
 box(chalk,x,y,z+.06,w,h,.077,p)
 box(skyPane,x,y,z+.104,w-.126,h-.135,.01,p)
 box(chalk,x,y+.167*h,z+.116,w,.055,.05,p)
 box(chalk,x,y,z+.117,.052,h,.048,p)
}
for(let i=-2;i<=2;i++){
 const x=i*6.8,level=i===-1?.18:0
 wall(x,4.405+level/2,-2.35,6.8,3.11+level,4.7)
 if(i){
 wall(x,1.42,-2.35,6.8,2.86,4.7)
 sash(x-1.4,1.49,1.77,1.38,0)
 sash(x+1.55,1.15,1.05,2.25,0)
 }
 for(const s of [-1,1])sash(x+s*1.57,4.53,i%2?1.28:1.49,1.64,0)
 box(chalk,x,5.952+level,.065,6.82,.16,.28)
 box(pipe,x,5.932+level,.24,6.84,.123,.13)
 cladding(tile,x,6.89+level,-1.78,6.82,.143,4.57).rotation.x=.426
 box(slate,x,7.83+level,-3.82,6.82,.15,.21)
 if(Math.abs(i)<2){
 const j=x+3.4
 wall(j,7.41,-2.83,.82,2.26,.94)
 box(putty,j,8.55,-2.83,.95,.14,1.05)
 for(let u of [-.202,.202]){
 cyl(terracotta,j+u,8.842,-2.72,.129,.46)
 cyl(oxide,j+u,9.04,-2.72,.15,.08)}
 cyl(pipe,j-.1,2.93,.20,.058,6.01)
 for(let k=0;k<5;k++)cyl(pipe,j-.1,.38+k*1.22,.2,.072,.04)
 }
}
// Existing rear elevation remains until the steel is in place.
const old=group()
old.position.z=.028
wall(0,1.33,-.158,5.6,3.05,.32,old)
sash(-1.52,1.48,1.55,1.26,0,old);sash(.96,1.114,1.96,2.18,0,old)
tracks.push(t=>{old.scale.y=1-ease(t,.074,.125);old.visible=old.scale.y>.001})
for(const s of [-1,1]){
 wall(3.1*s,1.42,-2.4,.6,2.87,4.8)
 box(plaster,2.837*s,1.4,-2.135,.12,3,4.2)
}
box(plaster,0,1.43,-4.3,5.8,2.94,.17)
// Panelled hallway door on the far wall gives the turn a fixed point.
const hall=group();hall.position.set(.84,0,-4.2)
box(chalk,0,1.105,.024,1.105,2.21,.06,hall)
box(iron,0,1.066,.059,.98,2.134,.02,hall)
box(soffit,0,1.061,.084,.962,2.12,.038,hall)
for(const x of [-.207,.207])for(const y of [.548,1.548]){
 box(plaster,x,y,.111,.349,.844,.025,hall)
 box(soffit,x,y,.132,.294,.787,.022,hall)
}
oval(brass,-.388,1.041,.176,.052,.052,.039,hall)
box(brass,-.307,1.042,.218,.184,.026,.028,hall)

box(plaster,0,2.89,-2.132,5.66,.16,4.23)
box(floor,0,-.085,-2.09,5.62,.17,4.22)
const flags=pattern('#877e71',c=>{
 for(let j=0;j<13;j++)for(let i=-1;i<9;i++){
 c.fillStyle='hsl(36 13% '+(64+random()*11)+'%)';c.fillRect((i+(j%2)*.5)*128,j*1024/13,126.6,1024/13-1.5)}
},1,1)

const plants=[0x596a37,0x627743,0x899469,0x394b34,0x8a9a67].map(c=>mat(c))
const foliage=new T.IcosahedronGeometry(1,1)
for(const s of [-1,1]){
 wall(s*3.4,.48,5.7,.21,1.45,11.4)
 box(putty,s*3.4,1.245,5.7,.275,.085,11.4)
 for(let i=0;i<8;i++){
 wall(s*3.4,.82,1.57*i,.316,2.17,.35)
 box(putty,s*3.4,1.95,1.57*i,.407,.09,.43)}
 for(let i=0;i<5;i++)box(timber,s*3.4,1.35+i*.115,5.7,.081,.097,11.36)
 box(zinc,s*2.91,.002,7.6,.71,.45,5.4)
 for(let j=0;j<47;j++){
 let x=s*(2.73+random()*.48),z=4.96+random()*5.3
 mesh(foliage,plants[j%5],x,.29+random()*.36,z,.21,.18+random()*.3,.207)
 }
}
// Instanced sprays of leaves break up the crowns without a draw call per leaf.
const leafGeo=new T.OctahedronGeometry(1,0)
const hedge=new T.InstancedMesh(leafGeo,mat(0xffffff),12020)
let leafCount=0
const stemDummy=new T.Object3D(),leafTint=new T.Color()
function spray(x,y,z,rx,ry,rz,count,base){
 for(let n=0;n<count;n++){
 const a=random()*6.283,b=random()*2-1,r=Math.cbrt(random()),d=Math.sqrt(1-b*b)*r
 stemDummy.position.set(x+Math.cos(a)*d*rx,y+b*r*ry,z+Math.sin(a)*d*rz)
 stemDummy.scale.set(.105+random()*.055,.034+random()*.04,.083)
 stemDummy.rotation.set(random()*3,a,random()*2);stemDummy.updateMatrix()
 leafTint.setHSL(base+random()*.04,.22+random()*.21,.24+.11*b+.135*random())
 hedge.setMatrixAt(leafCount,stemDummy.matrix);hedge.setColorAt(leafCount++,leafTint)
 }
}
for(const s of [-1,1]){
 wall(10.2*s,.57,5.33,.22,1.65,10.67)
 box(putty,10.2*s,1.43,5.33,.31,.083,10.67)
 box(flags,6.8*s,-.253,1.25,6.55,.072,2.5)
 for(let j=0;j<2;j++){
 const x=s*(5+j*3.45),z=2.83+j*.79
 cyl(timber,x,.86,z,.073,2.17)
 for(let k=0;k<6;k++){
 const a=1.047*k,dx=.56*Math.cos(a),dz=.56*Math.sin(a),y=1.76+random()*.78
 const branch=cyl(timber,x+dx/2,(y+1.21)/2,z+dz/2,.033,Math.hypot(y-1.21,.56))
 branch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,y-1.21,dz).normalize())
 spray(x+dx,y,z+dz,.61,.69,.59,316,.194+j*.027)
 }
 spray(x,2.85,z,.83,.71,.84,510,.188+j*.024)
 }
 for(let i=0;i<10;i++)spray(s*2.953,.586+random()*.21,5.24+i*.511,.354,.35,.38,93,.209)
}
// A neighbouring return, slate roof, rainwater goods and television aerials.
wall(-8.17,1.224,1.47,3.22,2.93,2.946)
sash(-8.17,1.42,1.84,1.25,2.956)
cladding(tile,-8.17,2.984,1.49,3.46,.158,3.37).rotation.x=.199
box(pipe,-8.17,2.638,3.128,3.53,.122,.12)
for(const x of [-3.81,9.675]){
 cyl(pipe,x,8.44,-2.92,.018,2.98)
 box(pipe,x,9.73,-2.92,1.29,.02,.02)
 for(let i=0;i<6;i++)box(pipe,x-.55+i*.22,9.73,-2.92,.016,.018,.72-i*.082)
}
hedge.count=leafCount;hedge.castShadow=true;hedge.receiveShadow=true;scene.add(hedge)
// Brick orangery. A full-depth structural opening, side lights and a roof lantern.
// Ground works use real recesses in the plot. The perimeter cut is deeper
// than the bed of the slab. The local timeline r runs from 0 to 1.
const groundTracks=[]
const soil=pattern('#604735',c=>{
 for(let j=0;j<38000;j++){c.fillStyle=random()>.55?'#a0795455':'#392b2166';c.fillRect(random()*1024,random()*1024,4+random()*12,4+random()*8)}
},3,2)
const gravel=pattern('#978978',c=>{
 for(let j=0;j<35000;j++){c.fillStyle=random()>.55?'#665b4799':'#d3c9afaa';c.fillRect(random()*1024,random()*1024,5+random()*7,5+random()*7)}
},2,2)
const grass=pattern('#758548',c=>{
 for(let j=0;j<9;j++){c.fillStyle=j%2?'#56663138':'#a9b05e42';c.fillRect(0,j*114,1024,114)}
},1,1)
const dry=mat(0xa5a099),wet=mat(0x828580,{roughness:.38}),form=mat(0xc7965f)
box(grass,0,-.383,8.64,6.8,.295,8.61)
for(const s of [-1,1]){
 box(grass,10.061*s,-.387,6,13.75,.28,15)
 box(soil,3.3*s,-.78,2.15,.23,1.1,4.34)
}
box(soil,0,-.84,4.47,6.65,1.2,.28)
wall(0,-.793,-.179,6.8,1.43,.356)
box(soil,0,-1.355,2.175,6.44,.16,4.37)
box(soil,0,-.881,1.78,4.954,.789,3.56)

function ground(o,a,b,axis,dir=1){
 const original=o.position[axis],len=o.scale[axis]
 groundTracks.push(r=>{
 const q=ease(r,a,b);o.visible=q>0
 o.scale[axis]=len*q;o.position[axis]=original-dir*(1-q)*len*.5

 })
 return o
}
// Lift the turf, dig the bed, then cut three deeper runs for footings.
for(let j=0;j<9;j++){
 const x=(j-4)*.709,z=2.167
 const turf=box(grass,x,-.251,z,.71,.041,4.334)
 const earth=box(soil,x,-.392,z,.709,.207,4.334)
 for(const [o,delay] of [[turf,0],[earth,.017]]){
 groundTracks.push(r=>{const q=1-ease(r,.008+j*.004+delay,.03+j*.004+delay)
 o.visible=q>0;o.scale.z=4.334*q;o.position.z=4.334-2.167*q})
 }
}
function run(x,z,w,d,axis,start){
 const dirt=box(soil,x,-.871,z,w,.773,d)
 const n=dirt.scale[axis],a=dirt.position[axis]
 groundTracks.push(r=>{const q=1-ease(r,start,start+.028)
 dirt.visible=q>0;dirt.scale[axis]=q*n;dirt.position[axis]=a+(1-q)*n*.5})
 const when=.124+(start-.067)*1.25
 ground(box(dry,x,-.853,z,w-.027,.847,d-.024),when,when+.032,axis)
 ground(box(mat(0x73746e),x,-.312,z,axis==='z'?.45:w,.236,axis==='z'?d:.453),when+.025,when+.051,axis)
}
for(const s of [-1,1])run(s*2.835,1.78,.712,3.56,'z',.066+(s+1)*.005)
run(0,3.95,6.38,.78,'x',.086)
const spoil=group();spoil.position.set(-1.58,-.24,5.52)
for(let i=0;i<46;i++){
 const a=random()*Math.PI*2,k=random()
 mesh(new T.IcosahedronGeometry(1,0),soil,k*Math.sin(a)*.99,.23*(1-k),k*Math.cos(a)*.72,.26+random()*.28,.22+random()*.19,.34,spoil)
}
groundTracks.push(r=>{const s=ease(r,.017,.115)*(1-ease(r,.176,.22));spoil.visible=s>0;spoil.scale.setScalar(s)})
ground(box(gravel,0,-.353,1.802,5.246,.237,3.604),.157,.184,'z')
const steel=group()
for(let i=0;i<26;i++)box(pipe,i*.2-2.5,-.17,1.8,.013,.012,3.56,steel)
for(let j=0;j<17;j++)box(pipe,0,-.157,.128+j*.209,5.19,.012,.013,steel)
groundTracks.push(r=>{const s=ease(r,.18,.203);steel.visible=s>0&&r<.31;steel.scale.z=s})
for(const s of [-1,1])ground(box(form,s*3.07,-.124,2,.055,.24,4.1),.142,.183,'z')
ground(box(form,0,-.12,4.183,6.2,.21,.06),.17,.2,'x')
// A suspended delivery hose traverses the reinforcing mesh. Each part of
// the surface rises as the pour reaches it, then levels behind the nozzle.
const g=new T.PlaneGeometry(6.05,4.146,82,62)
g.rotateX(-Math.PI/2);g.translate(0,0,2.073)
const concrete=new T.Mesh(g,wet);concrete.receiveShadow=true;scene.add(concrete)
const hose=group(),rubber=mat(0x343331)
cyl(rubber,0,6.42,0,.092,12.07,hose)
cyl(oxide,0,.472,0,.107,.146,hose)
cyl(wet,0,.127,0,.064,.562,hose)
const lip=cyl(wet,0,-.061,0,.211,.052,hose)
groundTracks.push(r=>{
 const p=ease(r,.208,.309)
 hose.visible=p>0&&p<1
 hose.position.set(-2.59*Math.cos(p*3*Math.PI),.002, .27+3.64*p)
 lip.scale.x=lip.scale.z=.19+.03*Math.sin(p*55)
 concrete.visible=r>.207&&r<.565
 if(r<.207||r>.565)return
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),z=pos.getZ(i)
 let h=0
 for(let j=0;j<3;j++){
 const t0=(j+Math.acos(T.MathUtils.clamp((j%2?x:-x)/2.65,-1,1))/Math.PI)/3
 const delta=Math.abs(z-(.27+3.64*t0))
 h=Math.max(h,ease(p,t0-.05+delta*.033,t0+.025+delta*.054)*(1-ease(delta,.77,1.25)))
 }
 h=Math.max(h,ease(p,.71,1))
 pos.setY(i,-.26+.213*h)
 }
 pos.needsUpdate=true;g.computeVertexNormals()
})
ground(box(floor,0,-.024,2.066,5.985,.046,4.14),.502,.546,'z')
ground(box(putty,0,-.16,4.418,6.07,.146,.68),.53,.571,'x')
const limestoneFlag=mat(0xc7bba8)
for(let i=0;i<6;i++){
 const x=(i-2.5)*.88
 for(let k=0;k<9;k++)ground(box(k%3===0?putty:limestoneFlag,x,-.228,5.092+k*.689,.871,.036,.677),.52+.003*i+k*.005,.535+.003*i+k*.005,'z')
}
// Individual bricks with staggered half-bond courses around the piers and side lights.
const bricks=new T.InstancedMesh(cube,mat(0xffffff),1350)
bricks.castShadow=bricks.receiveShadow=true;scene.add(bricks)
const pieces=[],mortar=mat(0xc6af98),brickD=new T.Object3D()
function bond(x,z,w,d,axis,row,side){
 const length=axis==='x'?w:d,step=.225
 const start=.314+row*.00391+(side+1)*.001
 const joint=box(mortar,x,.0375+row*.075,z,w-.009,.075,d-.009)
 ground(joint,start+.003,start+.012,axis)
 for(let q=row%2?-.1125:0;q<length-.001;q+=step){
 const left=Math.max(q,0),right=Math.min(q+step,length),width=right-left-.01
 if(width<.005)continue
 const shift=(right+left-length)*.5
 bricks.setColorAt(pieces.length,new T.Color().setHSL(.022+random()*.019,.41+random()*.12,.409+random()*.11,T.SRGBColorSpace))
 pieces.push([x+(axis==='x'?shift:0),.0375+row*.075,z+(axis==='z'?shift:0),axis==='x'?width:w,axis==='z'?width:d,start+.009*left/length])
 }
}
for(let j=0;j<32;j++)for(const s of [-1,1]){
 bond(2.49*s,3.93,1.08,.436,'x',j,s)
 for(const [z,d] of j<12?[[1.857,3.714]]:s===-1?[[1.146,2.292],[3.58,.266]]:[[.345,.69],[3.353,.72]])bond(2.834*s,z,.376,d,'z',j,s)
}
if(pieces.length>1350)throw Error('Too many bricks')
let lastBrick=-1
groundTracks.push(r=>{
 bricks.visible=r>.313
 const t=Math.min(r,.47)
 if(t===lastBrick||!bricks.visible)return
 lastBrick=t
 for(let i=0;i<pieces.length;i++){
 const [x,y,z,w,d,a]=pieces[i],f=ease(t,a,a+.006)
 brickD.scale.set(w*f,.066*f,d*f);brickD.position.set(x,y+.094*(1-f),z)
 brickD.updateMatrix();bricks.setMatrixAt(i,brickD.matrix)
 }
 bricks.count=pieces.length;bricks.instanceMatrix.needsUpdate=true;bricks.frustumCulled=false
})
const lintel=group()
for(const dy of [-.129,.129])box(oxide,0,2.677+dy,.035,5.91,.033,.28,lintel)
box(oxide,0,2.677,.035,5.89,.24,.037,lintel)
move(lintel,.025,.074,.46,0,0,'x')
move(box(soffit,0,2.68,.042,5.64,.342,.318),.192,.251,0,0,0,'x')
const leaves=[]
for(const s of [-1,1]){
 const x=s*2.834
 move(box(plaster,s*2.626,.45,1.85,.046,.9,3.73),.14,.198,-.45,0,0,'y')
 for(const z of s<0?[1.146,3.58]:[.345,3.36])move(box(plaster,s*2.626,1.65,z,.046,1.5,s<0?(z<2?2.292:.277):.74),.14,.214,-.75,0,0,'y')
 move(box(plaster,s*2.307,1.2,3.7,.712,2.4,.05),.147,.217,-1.2,0,0,'y')
 move(box(putty,x,.93,s<0?2.87:1.845,.52,.085,s<0?1.204:2.4),.12,.166,.19)
 const window=group();window.position.set(x,.94,s<0?2.87:1.845);if(s<0)window.scale.z=.502
 for(let j=0;j<=3;j++)box(iron,0,.74,-1.147+.765*j,.111,1.50,.066,window)
 for(const y of [.044,1.423])box(iron,0,y,0,.12,.079,2.32,window)
 box(glass,0,.74,0,.023,1.39,2.29,window)
 move(window,.163,.225,0,0,0,'y')
 for(let i=0;i<2;i++){
 const leaf=group();leaf.position.set(s*(i*.97+.485),0,i?3.93:4.029)
 for(const k of [-1,1])box(iron,.46*k,1.18,0,.053,2.36,.077,leaf)
 for(const y of [.045,2.333])box(iron,0,y,0,.939,.074,.083,leaf)
 box(glass,0,1.18,0,.866,2.26,.026,leaf)
 if(!i){box(brass,-s*.395,1.113,.06,.026,.362,.041,leaf);leaves.push([s,leaf])}
 move(leaf,.252+i*.014,.342,0,0,0,'x')
 }
 const sconce=group();sconce.position.set(2.46*s,1.583,4.177)
 box(zinc,0,0,0,.155,.323,.12,sconce)
 for(const y of [-.161,.161])box(warmLight,0,y,0,.137,.017,.111,sconce)
 move(sconce,.285,.34,0,0,0,'y')
 const wash=new T.SpotLight(0xffce8b,2.5,2.21,.57,.73)
 wash.position.set(2.46*s,1.39,4.273);wash.target.position.set(2.46*s,.51,4.08);scene.add(wash,wash.target)
 tracks.push(t=>wash.intensity=2.5*ease(t,.32,.35))
}
// Deep fascia, lined soffit and a broad, low hipped rooflight over the centre.
move(box(oxide,0,2.529,3.94,5.94,.271,.209),.155,.196,.39,0,0,'x')
for(let i=0;i<9;i++){
 const x=(i-4)*.716
 for(const z of Math.abs(i)<3?[.46,3.65]:[2.055]){
 const d=Math.abs(i)<3?.92:4.11
 move(box(timber,x,2.603,z,.082,.165,d),.163+i*.004,.207+i*.004,.47)
 }
}
const deck=group()
for(const s of [-1,1]){
 box(soffit,2.424*s,2.456,2.065,1.281,.159,4.2,deck)
 box(zinc,2.424*s,2.68,2.065,1.281,.3,4.2,deck)
}
for(const z of [.43,3.66]){
 box(soffit,0,2.456,z,3.56,.159,.995,deck)
 box(zinc,0,2.68,z,3.56,.3,.995,deck)
}
move(deck,.21,.269,.52)
const rim=group()
box(zinc,0,2.629,4.207,6.24,.453,.256,rim)
box(pipe,0,2.863,4.212,6.31,.064,.33,rim)
box(iron,0,2.387,4.192,6.254,.044,.287,rim)
for(const s of [-1,1]){
 box(zinc,3.074*s,2.635,2.05,.107,.46,4.31,rim)
 box(pipe,3.075*s,2.862,2.05,.163,.067,4.35,rim)
}
move(rim,.22,.276,.38,0,0,'x')
const lantern=group();lantern.position.set(0,2.82,2.05)
function rafter(a,b,w=.058){
 const v=new T.Vector3(...a),u=new T.Vector3(...b),mid=v.clone().lerp(u,.5)
 const beam=box(iron,mid.x,mid.y,mid.z,w,w,v.distanceTo(u),lantern)
 beam.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),u.sub(v).normalize())
}
function pane(a,b,c){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));g.computeVertexNormals();lantern.add(new T.Mesh(g,glass))
}
rafter([-.723,.585,0],[.723,.585,0],.089)
for(const s of [-1,1]){
 const a=[-1.81,.04,s*1.14],b=[1.81,.04,s*1.14],c=[.723,.585,0],d=[-.723,.585,0]
 rafter(a,b,.095);rafter(a,d);rafter(b,c);pane(a,b,c);pane(a,c,d)
 for(const x of [-.72,0,.72])rafter([x,.04,s*1.14],[x,.585,0])
 const e=[s*1.81,.04,-1.14],f=[s*1.81,.04,1.14],g=[s*.723,.585,0]
 rafter(e,f,.095);pane(e,f,g)
}
move(lantern,.242,.327,.47,0,0,'y')
tracks.push(t=>leaves.forEach(([s,o])=>{o.position.x=s*(.485+.969*ease(t,.355,.458))}))
// Rotate the cabinet elevation to the visitor's left. Local +x is screen right
// after the turn. No island interrupts the route between the rooms.
const kitchen=group()
kitchen.position.set(1.596,0,-.95);kitchen.rotation.y=Math.PI/2
const original=parentRoot;parentRoot=kitchen
function door(p,x,y,z,w,h){
 box(pine,x,y,z,w,h,.035,p)
 for(const s of [-1,1]){
 box(panel,x+s*(w/2-.032),y,z+.026,.065,h,.02,p)
 box(panel,x,y+s*(h/2-.032),z+.026,w-.13,.064,.02,p)}
 oval(brass,x+.2*w,y+h*.285,z+.069,.023,.023,.027,p)
}
const porcelain=mat(0xf5e8cf),creamware=mat(0xd5c4a5)
const drawerGap=mat(0x172c25)
// Kitchen clock in seconds. Each component retains its dimensions while it
// travels out of the wall. The fronts, stone and fittings follow the cases.
function fit(part,start,duration,depth=.82,lift=0){
 const z=part.position.z,y=part.position.y
 tracks.push(t=>{
 const sec=(t-.625)*14.2/.375
 const q=ease(sec,start,start+duration)
 part.visible=q>0;part.position.z=z-depth*(1-q);part.position.y=y+lift*(1-q)
 })
}
function modulePart(x,start,duration,depth,lift){
 const p=group();p.position.set(x,0,-3.88)
 fit(p,start,duration,depth,lift);return p
}
const startTimes=[-.22,.84,2.04,3.29,4.33,5.48,6.49]
for(let i=-3;i<=3;i++){
 const x=i*.77,start=startTimes[i+3],high=Math.abs(i)===3
 const carcass=modulePart(x,start,.91,.81,.032)
 box(pine,0,.486,0,.766,.809,.638,carcass)
 box(drawerGap,0,.049,.241,.766,.098,.072,carcass)
 if(i===1||i===-2){
 for(let j=0;j<3;j++)door(modulePart(x,start+.17+j*.083,.8,.81),0,.225+j*.261,.326,.76,.254)
 }else door(modulePart(x,start+.19,.79,.84),0,.48,.326,.758,.794)
 if(high){
 const top=modulePart(x,start+.125,1.02,.85,.125)
 box(pine,0,1.68,0,.764,1.69,.64,top)
 const face=modulePart(x,start+.3,1.016,.86)
 if(i===3){
 door(face,0,1.974,.326,.756,1.056)
 const oven=modulePart(x,start+.56,1.026,.928)
 box(black,0,1.147,.339,.742,.562,.052,oven)
 box(iron,0,1.105,.368,.635,.289,.018,oven)
 box(brass,0,1.291,.393,.626,.026,.049,oven)
 for(const dx of [-.262,.262])oval(brass,dx,1.377,.389,.03,.03,.02,oven)
 }else door(face,0,1.708,.326,.758,1.607)
 continue
 }
 const counter=modulePart(x,start+.514,.85,.764,.108)
 box(stone,0,.918,-.023,.77,.067,.777,counter)
 const splash=modulePart(x,start+.364,.744,.157,.17)
 box(stone,0,1.315,-.267,.77,.736,.073,splash)
 const upper=modulePart(x,start+.62,.922,.544,.198)
 if(i===-2||i===2){
 box(pine,0,2.064,-.112,.768,.914,.39,upper)
 for(let s of [-1,1])door(upper,s*.19,2.066,.084,.371,.906)
 }else if(i===1){
 box(plaster,0,2.124,-.107,.771,.79,.445,upper)
 box(brass,0,1.731,-.088,.79,.043,.52,upper)
 const hob=modulePart(x,start+1.04,.68,.83,.094)
 box(black,0,.96,.023,.70,.019,.462,hob)
 for(const x of [-.18,.18])for(const z of [-.098,.121])cyl(iron,x,.972,z,.082,.013,hob)
 }else{
 for(const h of [1.66,2.036])box(oak,0,h,-.135,.77,.052,.26,upper)
 const objects=modulePart(x,start+.997,.808,.37,.078)
 if(i===-1){
 for(let j=0;j<3;j++){
 const h=.125+j*.045
 cyl(j===2?timber:porcelain,-.207+j*.194,1.684+h/2,-.13,.072,h,objects)
 cyl(oak,-.207+j*.194,1.692+h,-.13,.073,.015,objects)
 }
 for(let j=0;j<5;j++)cyl(porcelain,.156,2.075+j*.023,-.13,.103,.02,objects)
 }else{
 for(let j=0;j<2;j++){
 const h=1.734+j*.048
 oval(creamware,-.152,h,-.13,.144,.061,.12,objects)
 cyl(porcelain,.178,2.092+j*.059,-.133,.104,.054,objects)
 }
 oval(terracotta,-.162,2.156,-.144,.081,.099,.081,objects)
 cyl(terracotta,-.162,2.246,-.144,.044,.077,objects)
 }
 }
 if(i!==1)box(warmLight,0,1.604,-.016,.736,.012,.022,upper)
}
const pots=group();pots.position.set(1.62,.955,-3.826)
cyl(terracotta,0,.105,0,.136,.21,pots)
for(let i=0;i<19;i++){
 let stem=group(pots);stem.position.y=.201;stem.rotation.z=random()*1.35-.675;stem.rotation.x=random()-.5
 const h=.122+random()*.28;cyl(plants[0],0,h*.5,0,.004,h,stem);oval(plants[i%5],0,h,0,.049,.1,.029,stem)
}
fit(pots,6.77,.88,.852,.083)
// The 2.22 × 0.90 m top leaves 1.04 m clear to the fitted run.
// Keep the centre clear for the pan. Bring the island up in separate parts
// as the camera steps back, then set the pendants and tuck the stools in.
const islandDepth=-2.006
function install(o,sec,span,dx=0,dy=0,dz=0,axis=null){
 const at=o.position.clone(),from=new T.Vector3(dx,dy,dz),size=o.scale.clone()
 tracks.push(t=>{
 const v=ease((t-.625)*14.2/.375,sec,sec+span)
 o.visible=v>0
 o.position.copy(at).addScaledVector(from,1-v)
 if(axis)o.scale[axis]=size[axis]*v
 })
 return o
}
const walnut=mat(0x523e34),oakFace=mat(0x765c4b),brown=mat(0x292623)
const cushion=mat(0x978a82)
const stoneTop=pattern('#eee5d2',ctx=>{
 for(let n=0;n<14;n++){
 let x=random()*1340-80;ctx.beginPath();ctx.moveTo(x,0)
 for(let i=1;i<160;i++){x+=Math.sin(i*.071)*3+random()*7-6.2;ctx.lineTo(x,i*7)}
 ctx.strokeStyle=n%3?'#ada08f66':'#c7aa8e80';ctx.lineWidth=random()*3.5+.7;ctx.stroke()
 }
},1,1)
install(box(drawerGap,0,.06,islandDepth-.089,1.99,.118,.553),9.38,.68,0,0,0,'x')
for(let j=0;j<3;j++){
 const x=(j-1)*.685,a=9.59+j*.236
 const base=group();base.position.set(x,.107,islandDepth-.091)
 box(pine,0,.38,0,.684,.76,.636,base)
 box(brown,0,.386,.327,.682,.742,.04,base)
 for(let i=0;i<16;i++){
 box([walnut,oakFace,walnut,oakFace,oakFace][(j*3+i)%5],(i-7.5)*.0428,.387,.355,.033,.74,.028,base)
 }
 install(base,a,.81,0,0,0,'y')
}
for(let i of [-1,1]){
 const end=box(stoneTop,1.07*i,.438,islandDepth,.079,.876,.90)
 install(end,i<0?10.28:10.54,.817,.21*i,-.438,0,'y')
}
const slab=group();slab.position.set(0,.91,islandDepth)
// Leave an opening in the island worktop for the undermount basin.
for(const side of [-1,1])box(stoneTop,side*.6975,0,0,.825,.074,.90,slab)
box(stoneTop,0,0,-.355,.57,.074,.19,slab)
box(stoneTop,0,0,.275,.57,.074,.35,slab)
const steelSink=mat(0x747574,{metalness:.32,roughness:.34})
box(iron,0,-.039,-.08,.57,.01,.36,slab)
for(const side of [-1,1]){
 box(steelSink,side*.281,0,-.08,.008,.074,.36,slab)
 box(steelSink,0,0,-.08+side*.176,.57,.074,.008,slab)
}
cyl(steelSink,0,-.032,-.08,.037,.006,slab)
box(brass,0,-.05,.261,2.043,.021,.024,slab)
install(slab,11.172,.906,0,.465,0,'x')
// The spout points into the basin from the stool side, as in the approved still.
const tap=group();tap.position.set(0,.947,islandDepth+.169)
const spoutPath=new T.CatmullRomCurve3([[0,0,0],[0,.284,0],[0,.36,-.084],[0,.314,-.18],[0,.243,-.192]].map(a=>new T.Vector3(...a)))
mesh(new T.TubeGeometry(spoutPath,40,.015,12),brass,0,0,0,1,1,1,tap)
cyl(brass,0,.01,0,.032,.02,tap)
cyl(brass,0,.065,0,.023,.119,tap)
cyl(brass,.033,.084,0,.018,.052,tap).rotation.z=Math.PI/2
cyl(brass,.058,.135,0,.007,.109,tap)
install(tap,12.08,.646,0,.096,0,'y')
for(const s of [-1,1]){
 const stool=group();stool.position.set(s*.525,0,islandDepth+.553)
 cyl(walnut,0,.642,0,.186,.046,stool)
 cyl(cushion,0,.688,0,.185,.058,stool)
 for(const dx of [-1,1])for(const dz of [-1,1]){
 const leg=cyl(brown,dx*.107,.321,dz*.107,.018,.645,stool)
 leg.rotation.x=.072*dz;leg.rotation.z=-.072*dx
 }
 const hoop=new T.Mesh(new T.TorusGeometry(.173,.013,8,36),brass)
 hoop.position.y=.222;hoop.rotation.x=Math.PI/2;stool.add(hoop)
 install(stool,s<0?11.79:12.06,.935,s*.46,0,.27,'y')
}
// A bowl provides a scale cue on the finished stone.
const bowl=group();bowl.position.set(.633,.948,islandDepth-.026)
const outline=[[0,0],[.084,0],[.146,.046],[.184,.103],[.168,.105],[.135,.069],[.083,.02],[0,.017]].map(a=>new T.Vector2(...a))
mesh(new T.LatheGeometry(outline,48),creamware,0,0,0,1,1,1,bowl)
const lime=mat(0x909634),lemon=mat(0xd9a337)
for(let i=0;i<6;i++){
 const a=i*1.257
 oval(i%3===0?lime:lemon,i===5?0:.091*Math.cos(a),i===5?.126:.092,i===5?0:.082*Math.sin(a),.054,.048,.046,bowl)
}
install(bowl,12.072,.925,0,.18,0,'y')
for(let i=0;i<2;i++){
 const g=group(),x=(i-.5)*1.162;g.position.set(x,2.823,islandDepth)
 cyl(black,0,-.316,0,.007,.632,g);cyl(brass,0,-.654,0,.052,.119,g)
 const shade=mat(0xfff0d0,{emissive:0xffbe69,emissiveIntensity:0})
 oval(shade,0,-.83,0,.157,.147,.157,g);cyl(brass,0,-.714,0,.108,.024,g)
 const light=new T.PointLight(0xffcd92,0,4.6);light.position.set(0,-1.038,0);g.add(light)
 install(g,11.86+i*.325,1.045,0,1.06)
 tracks.push(t=>{const f=ease((t-.625)*14.2/.375,12.88+i*.25,13.34+i*.25);light.intensity=1.74*f;shade.emissiveIntensity=.92*f})
}
parentRoot=original
// The rear wall is a quiet return and the circulation space stays open.
move(box(plaster,-2.664,1.28,-.952,.127,2.56,5.505),.184,.23,-1.28,0,0,"y")
for(const s of [-1,1])box(soffit,s*2.745,.074,-2.117,.07,.142,4.2)
box(soffit,0,.07,-4.184,5.54,.14,.062)
function render(r){
 const t=r<.312?0:r<.46?(r-.312)*1.02:r<.604?.15096+(r-.46)*(.19904/.144):r<.78?.35+(r-.604)*(.275/.176):.625+(r-.78)*(.375/.22)
 tracks.forEach(f=>f(t));groundTracks.forEach(f=>f(r))
 const {x,y,z,pitch,heading,fov}=cameraAt(r,camera.aspect)
 camera.position.set(x,y,z)
 camera.rotation.set(pitch,heading,0,'YXZ')
 camera.fov=fov
 camera.updateProjectionMatrix();renderer.render(scene,camera)
}
return {render,resize(){const w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;renderer.setSize(w,h,false)}}
}

// Angles and positions are analytic in time, so reversing a drag always
// retraces the same shot. Keep the turn and the tracking move tangent.
export function cameraAt(r,aspect){
 const narrow=Math.max(0,1-aspect/1.4)
 const wide=Math.max(0,Math.min(2.6,aspect-1.65))
 const inspect=ease(r,0,.123)*(1-ease(r,.324,.595))
 const u=ease(r,.342,.595),approach=ease(r,.56,.661)
 // Start close to the subject terrace. Blend into the original overhead
 // move before ground work, leaving the door and kitchen route intact.
 const opening=1-ease(r,0,.123)
 const extX=(2.23-.82*u-1.53*opening)*(1-approach)
 const extY=4.48+Math.min(1.55,wide)-1.12*u+3.2*inspect-(1.19+Math.min(1.55,wide))*opening
 const extZ=13.36+6*narrow+Math.min(2,wide)-u*2.18-inspect*3.74-(2.16+Math.min(2,wide)+.9*narrow)*opening
 const gardenAim=(3.77-1.78*u-.38*approach)*(1-inspect)+.04*inspect-(.9-.34*narrow)*opening
 const approachPitch=Math.atan2(gardenAim-extY,Math.hypot(extX,extZ+.48-2.56*inspect))
 const fly=ease(r,.6,.786)
 const turn=ease(r,.664,.776)
 const k=(r-.78)/.22*14.2/10.4
 // Ease in once, keep a steady angular speed over the sink and hob, ease out once.
 const ramp=(v,a)=>v<=0?0:v>=1?1:(v<a?v*v/(2*a):v>1-a?1-a-(1-v)**2/(2*a):v-a/2)/(1-a)
 const pan=ramp((k+.018)/.819,.184)
 const resolve=ease(k,.632,1.004)
 const truck=ramp((k+.071)/.840,.21)
 const startX=.61+.37*narrow
 const endX=2.34+.079*narrow
 const x=extX*(1-fly)+ease(r,.676,.787)*startX+.15*pan+(endX-startX-.15)*resolve
 const y=(extY*(1-approach)+1.67*approach)*(1-fly)+fly*1.415-.048*pan+.164*resolve
 const z=extZ*(1-fly)+.47*fly-2.383*truck+.963*resolve
 const pitch=approachPitch*(1-approach)-.041*approach-.033*ease(k,.075,.397)+.036*ease(k,.445,.735)-.148*resolve
 const heading=Math.atan2(extX,extZ+.48-2.56*inspect)*(1-fly)+Math.PI/2*turn+.296*(turn-pan)
 const finishFit=2*Math.atan(3.04/((endX+1.89)*aspect))*180/Math.PI
 const finishFov=Math.max(55,Math.min(102,finishFit+2))
 const closeFov=Math.max(53,Math.min(90,2*Math.atan(2.6/((startX+1.86)*aspect))*180/Math.PI))
 const exterior=40.5+4*wide+21*narrow-(3.5+4*wide)*opening
 const doorway=48+17*narrow
 const lens=exterior+(doorway-exterior)*ease(r,.601,.689)
 const fov=lens+(closeFov-doorway)*ease(r,.69,.78)+(finishFov-closeFov)*resolve
 return {x,y,z,pitch,heading,fov}
}
