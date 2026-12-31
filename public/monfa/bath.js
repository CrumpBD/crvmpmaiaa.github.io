import * as T from './three.module.min.js'

// The playhead always describes a complete state. Reversing it also reverses
// the camera, the strip-out, the material changes and the light dimmers.
export function bathroom({scene,camera,renderer,tracks,box,mat,oval,cyl,group,mesh,brass,plaster,black,sky,sun,ease}){
 let seed=881
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const at=(p,x,y,z)=>{p.position.set(x,y,z);return p}
 const layer=(x=0,y=0,z=0)=>at(group(),x,y,z)
 const finish=(o,a,b,dx=0,dy=0,dz=0,remove=false)=>{
  const home=o.position.clone(),offset=new T.Vector3(dx,dy,dz)
  // Keep each component rigid. Fade the last few centimetres of travel.
  // Only moving parts share temporary transparent material variants.
  let parts
  tracks.push(t=>{
   const q=ease(t,a,b),s=remove?1-q:q
   o.visible=s>.0001
   if(!o.visible)return
   o.position.copy(home).addScaledVector(offset,1-s)
   if(!parts){
    const fades=new Map()
    parts=[]
    o.traverse(m=>{
     if(!m.isMesh)return
     const base=m.material
     if(!fades.has(base)){
      const fade=base.clone()
      fade.transparent=true;fade.depthWrite=false
      fades.set(base,fade)
     }
     parts.push([m,base,fades.get(base),m.castShadow])
    })
   }
   const opacity=ease(s,0,.46)
   for(const [m,base,fade,cast] of parts){
    fade.opacity=opacity*base.opacity
    m.material=opacity===1?base:fade
    m.castShadow=cast&&opacity>.5
   }
  })
  return o
 }
 function pipe(p,m,points,r){
  const line=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  return mesh(new T.TubeGeometry(line,points.length*6,r,10,false),m,0,0,0,1,1,1,p)
 }
 function disc(p,m,x,y,z,r,d){
  const o=cyl(m,x,y,z,r,d,p);o.rotation.x=Math.PI/2;return o
 }
 function texture(w,h,paint){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  paint(canvas.getContext('2d'),w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
 }
 function textureMat(map,roughness=.75){return mat(0xffffff,{map,roughness})}
 const grain=new Float32Array(65536).map(()=>rand())
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j
  const a=u*u*(3-2*u),b=v*v*(3-2*v)
  const p=(r,c)=>grain[((j+r)&255)*256+((i+c)&255)]
  return (p(0,0)*(1-a)+p(0,1)*a)*(1-b)+(p(1,0)*(1-a)+p(1,1)*a)*b
 }
 // Veins are contours of distorted stone strata. The two back slabs share
 // a cut line and face each other in a bookmatch.
 const stoneMap=dark=>texture(512,768,(ctx,w,h)=>{
  const buf=ctx.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i/w,y=j/h
   let n=0
   for(let k=1;k<128;k*=2)n+=(noise(3*x*k,6*y*k)-.5)/k
   const f=x*1.1-y*1.87+.42*n+.008*noise(x*50,y*100)
   const v=Math.abs(Math.sin(f*8.15)),fine=Math.abs(Math.sin((x+1.84*y+n*.65)*23))
   const vein=112*Math.exp(-v*34)+31*Math.exp(-v*6)+58*Math.exp(-fine*30)
   const m=(rand()-.5)*10+noise(117*x,135*y)*6
   const a=(j*w+i)*4,l=n*31+m
   const c=dark?[62+l+vein,22+l*.62+vein*.93,24+l*.65+vein*.82]:[203+l*.47-vein*.08,185+l*.47-vein*.08,163+l*.45-vein*.09]
   buf.data[a]=c[0];buf.data[a+1]=c[1];buf.data[a+2]=c[2];buf.data[a+3]=255
  }
  ctx.putImageData(buf,0,0)
 })
 const burgundy=textureMat(stoneMap(true),.32),limestone=textureMat(stoneMap(false))
 const oldTile=textureMat(texture(768,768,(c,w,h)=>{
  c.fillStyle='#a8967e';c.fillRect(0,0,w,h)
  for(let i=0;i<14;i++)for(let j=0;j<13;j++){
   const x=i*w/14,y=j*h/13
   c.fillStyle='hsl(36 39% '+(76+rand()*6)+'%)';c.fillRect(x+1,y+1,w/14-2,h/13-2)
   if(j===7){
    c.fillStyle='#b58872';c.fillRect(x,y+10,w/14,2);c.fillRect(x,y+48,w/14,2)
    for(let n=-1;n<=1;n++){
     c.fillStyle=n?'#7d8666':'#a66b5f'
     c.beginPath();c.ellipse(x+27+12*n,y+31,7,4,n*.6,0,2*Math.PI);c.fill()
    }
   }
  }
 }),.32)
 const timber=textureMat(texture(256,512,(c,w,h)=>{
  c.fillStyle='#b08052';c.fillRect(0,0,w,h)
  for(let i=0;i<800;i++){
   c.fillStyle=i%3?'#3d21110e':'#ffdda01f'
   c.fillRect(rand()*w,rand()*h-100,rand()*3,rand()*460)
  }
 }))
 const porcelain=mat(0xf9f4e9,{roughness:.26}),steel=mat(0xa5a6a3,{metalness:.28,roughness:.31})
 const walnut=mat(0x42271b),ribs=[0x714229,0x835134,0x976244,0x653721].map(c=>mat(c))
 const brassware=mat(0xc78f44,{metalness:.32,roughness:.29}),copper=mat(0xbb714e)
 const board=mat(0x7c8b89),joint=mat(0xaebbb4),cement=mat(0x86817a),tape=mat(0x474b47)
 const clear=mat(0x94acaf,{transparent:true,opacity:.115,depthWrite:false,roughness:.18})
 const edge=mat(0x354037,{transparent:true,opacity:.56})
 const pane=mat(0xfff9ee,{emissive:0xfff5db,emissiveIntensity:.85})
 const alabaster=mat(0xe8cd9f,{emissive:0xffbb6b,emissiveIntensity:0})
 scene.background=new T.Color(0xe8dfd0)
 scene.fog=null
 sky.intensity=1.6;sun.position.set(-5,5.25,.32);sun.intensity=2.45
 sun.target.position.set(0,.75,1.1);scene.add(sun.target)
 Object.assign(sun.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:.1,far:16})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024)
 sun.shadow.normalBias=.003
 const fill=new T.DirectionalLight(0xfff0dd,.63);fill.position.set(.6,2,4);scene.add(fill)
 const windowLight=new T.PointLight(0xfff6dd,.68,3.6)
 scene.add(at(windowLight,-1.27,1.77,1.56))
 // Room shell and window reveals
 box(cement,0,1.224,-.214,2.86,2.57,.08)
 box(cement,0,-.082,1.47,2.95,.086,3.55)
 box(plaster,0,2.55,1.45,2.95,.10,3.35)
 box(plaster,1.455,1.225,1.45,.11,2.55,3.35)
 box(plaster,-1.455,.455,1.45,.11,1.01,3.35)
 box(plaster,-1.455,2.42,1.45,.11,.16,3.35)
 box(plaster,-1.455,1.65,.02,.11,1.38,.46)
 box(plaster,-1.455,1.65,2.25,.11,1.38,1.72)
 box(pane,-1.53,1.65,.82,.02,1.39,1.17).castShadow=false
 for(const y of [.97,1.91,2.33])box(porcelain,-1.41,y,.819,.18,.048,1.16)
 for(const z of [.27,1.37])box(porcelain,-1.417,1.65,z,.14,1.36,.053)
 // Existing suite leaves the room in the reverse order of its fitting.
 const suite=finish(layer(),.045,.119,0,.045,.8,true)
 box(timber,-.47,.381,.31,.748,.76,.47,suite)
 for(const s of [-1,1]){
  box(timber,-.47+.186*s,.398,.56,.365,.675,.036,suite)
  box(steel,-.47+.05*s,.619,.59,.014,.112,.032,suite)
 }
 box(porcelain,-.47,.781,.302,.79,.065,.525,suite)
 oval(porcelain,-.47,.757,.436,.393,.067,.239,suite)
 oval(mat(0xc4bbab),-.47,.821,.424,.257,.005,.158,suite)
 cyl(steel,-.47,.83,.372,.021,.006,suite)
 pipe(suite,steel,[[-.47,.801,.21],[-.47,.924,.21],[-.47,.936,.304],[-.47,.917,.326]],.018)
 const fittings=finish(layer(),.01,.071,0,.16,.42,true)
 box(steel,-.47,1.58,.075,.756,.93,.045,fittings)
 const oldMirror=box(mat(0xa99e8d),-.47,1.58,.107,.715,.887,.023,fittings)
 box(clear,.595,1.28,.51,.014,1.55,.9,fittings)
 box(steel,.595,1.28,.96,.018,1.55,.018,fittings)
 cyl(steel,1.047,1.46,.103,.013,1.21,fittings)
 disc(fittings,steel,1.047,2.06,.139,.075,.054)
 pipe(fittings,steel,[[.978,.683,.139],[1.21,.551,.236],[1.23,.95,.216],[1.046,2.06,.145]],.008)
 disc(fittings,steel,.978,.686,.098,.048,.11)
 const tub=finish(layer(),.064,.135,0,.1,1.46,true)
 box(porcelain,.994,.264,.934,.79,.486,1.76,tub)
 for(const s of [-1,1]){
  box(porcelain,.994+s*.361,.511,.934,.081,.071,1.76,tub)
  box(porcelain,.994,.511,.934,.734,.071,.077,tub).position.z+=s*.85
 }
 box(mat(0xb5ae9f),.994,.506,.934,.65,.006,1.64,tub)
 for(let j=0;j<4;j++){
  const panel=finish(box(oldTile,0,2.1875-j*.625,.017,2.8,.624,.036),.099+j*.009,.139+j*.009,0,-.1,.185,true)
  panel.geometry=panel.geometry.clone()
  const uv=panel.geometry.attributes.uv
  for(let n=0;n<uv.count;n++)uv.setY(n,(uv.getY(n)+3-j)*.25)
 }
 const ceramic=mat(0xad9983)
 const lino=finish(layer(),.115,.165,0,.036,.45,true)
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)box(ceramic,-1.12+i*.56,-.018,.3+j*.6,.556,.04,.597,lino)
 // Timber frame, service connections, backing boards and taped seams
 for(let i=0;i<=6;i++)box(timber,-1.37+i*.457,1.25,-.11,.054,2.5,.127)
 for(const y of [.055,.687,1.115,1.78,2.467])box(timber,0,y,-.11,2.8,.068,.12)
 for(const [x,y] of [[-.588,1.028],[-.33,1.028],[.873,.86],[1.04,.86],[1.25,2.201]]){
  const feed=finish(layer(),.17+(x+1)*.012,.223+(x+1)*.012,0,.02,.21)
  cyl(copper,x,y/2,-.073,.013,y,feed)
  disc(feed,copper,x,y,-.024,.016,.108)
  for(let n=.2;n<y;n+=.51)box(steel,x,n,-.071,.048,.019,.036,feed)
 }
 const drain=finish(layer(),.194,.241,0,.095,.11)
 cyl(tape,-.46,.224,-.079,.026,.48,drain);disc(drain,tape,-.46,.458,-.012,.032,.144)
 for(let i=0;i<3;i++){
  const a=.245+.014*i,x=-.921+.921*i
  finish(box(board,x,1.25,-.024,.915,2.492,.038),a,a+.044,0,0,.25)
  if(i>0)finish(box(joint,x-.46,1.25,-.002,.046,2.495,.004),a+.044,a+.06,0,0,.032)
 }
 // Tiles settle from the back corner towards the viewer. No scale animation.
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){
  const a=.334+.014*j+.009*(3-i)
  const tile=finish(box(limestone,-1.05+i*.7,-.018,.3+j*.6,.696,.04,.596),a,a+.049,0,.215,.032)
  if((i+j)%2)tile.rotation.y=Math.PI
  tracks.push(t=>{tile.rotation.x=-.13*(1-ease(t,a,a+.04))})
 }
 const grate=finish(layer(),.416,.463,0,.16,0)
 box(steel,.966,.007,.232,.572,.008,.062,grate)
 for(let i=0;i<3;i++)box(black,.966,.012,.214+.018*i,.541,.002,.005,grate)
 for(let i=0;i<2;i++){
  const a=.469+.045*i
  const slab=finish(box(burgundy,-.922+i*.955,1.25,.02,.954,2.5,.04),a,a+.074,0,.018,.42)
  if(i){
   slab.geometry=slab.geometry.clone()
   const uv=slab.geometry.attributes.uv
   for(let k=0;k<uv.count;k++)uv.setX(k,1-uv.getX(k))
  }
 }
 // A four-piece stone surround leaves an actual reveal for the shower niche.
 const lining=finish(layer(),.481,.544,0,0,.213)
 box(limestone,.955,.625,.091,.886,1.248,.18,lining)
 box(limestone,.955,2.084,.091,.886,.831,.18,lining)
 for(const s of [-1,1])box(limestone,.955+s*.366,1.46,.091,.154,.42,.18,lining)
 box(mat(0xb39a7b),.955,1.46,.011,.58,.427,.018,lining)
 box(limestone,.955,1.239,.112,.594,.022,.205,lining)
 box(brassware,.955,1.226,.209,.597,.005,.008,lining)
 box(alabaster,.955,1.661,.139,.571,.014,.026,lining)
 for(let i=0;i<3;i++){
  const a=.505+i*.019
  finish(box(limestone,1.391,.418+i*.833,1.529,.018,.83,2.69),a,a+.045,-.15,0,0)
 }
 // All shower fittings arrive together. Keep the rain head fixed to its arm.
 const showerPart=(dx,dz)=>finish(layer(),.59,.712,dx,0,dz)
 const mixer=showerPart(0,.205)
 for(const y of [.814,.949]){
  disc(mixer,brassware,.844,y,.195,.048,.025)
  disc(mixer,brassware,.844,y,.225,.033,.05)
 }
 pipe(mixer,brassware,[[.86,.785,.233],[.838,.31,.26],[.923,.228,.279],[1.055,.321,.286],[1.018,.937,.246]],.007)
 cyl(brassware,1.014,1.05,.24,.018,.31,mixer)
 disc(mixer,brassware,1.014,.946,.212,.029,.065)
 const shower=showerPart(-.224,0)
 pipe(shower,brassware,[[1.393,2.216,.663],[1.013,2.216,.663],[.97,2.204,.663],[.964,2.145,.663]],.016)
 cyl(brassware,.964,2.129,.663,.164,.032,shower)
 cyl(mat(0x977444),.964,2.11,.663,.144,.007,shower)
 const glass=showerPart(0,.34)
 box(clear,.519,1.139,.678,.012,2.272,.994,glass)
 for(const z of [.186,1.173])box(edge,.519,1.139,z,.014,2.272,.009,glass)
 for(const y of [.01,2.271])box(edge,.519,y,.678,.014,.008,.994,glass)
 for(const y of [.205,2.015])box(brassware,.519,y,.198,.024,.072,.064,glass)
 // Three cabinets, three separate solid reeded drawer fronts and a stone top.
 for(let i=0;i<3;i++){
  const x=-.461+(i-1)*.52
  const body=finish(layer(x,.42,.298),.714+i*.01,.759+i*.01,0,.038,.443)
  box(walnut,0,0,0,.519,.501,.51,body)
  box(black,0,.001,.256,.492,.466,.002,body)
  const drawer=finish(layer(x,.411,.56),.744+i*.012,.795+i*.012,0,0,.34)
  box(walnut,0,0,0,.515,.49,.032,drawer)
  for(let k=0;k<16;k++){
   const flute=cyl(ribs[Math.floor(rand()*ribs.length)],(k-7.5)*.032,0,.015,.015,.488,drawer)
   flute.scale.z=.009
  }
 }
 finish(box(limestone,-.461,.694,.325,1.587,.048,.566),.783,.821,0,.247,0)
 const basin=finish(layer(-.461,.718,.345),.826,.87,0,.21,0)
 const profile=[[0,.001],[.157,.001],[.202,.008],[.244,.029],[.276,.061],[.299,.099],[.314,.147],[.316,.174],[.312,.18],[.296,.18],[.291,.156],[.265,.104],[.237,.071],[.188,.045],[.12,.033],[0,.03]].map(v=>new T.Vector2(...v))
 mesh(new T.LatheGeometry(profile,60),porcelain,0,0,0,1,1,.747,basin)
 cyl(brass,-.001,.035,0,.021,.01,basin)
 const spout=finish(layer(-.461,1.023,.051),.847,.881,0,0,.29)
 pipe(spout,brassware,[[0,0,0],[0,0,.177],[0,-.012,.211],[0,-.058,.215]],.014)
 for(let i=-1;i<=1;i++){
  disc(spout,brassware,i*.138,0,.002,.038,.024)
  if(i)disc(spout,brassware,i*.138,0,.036,.024,.052)
 }
 // Reflect the opposite doorway in the arch. Project a virtual wall using the
 // reflected eye position so the reflection follows the camera through the pan.
 const door=texture(768,768,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,'#f2e6d2');g.addColorStop(1,'#827567');c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#d6c6b0';c.fillRect(213,236,200,480)
  c.strokeStyle='#897a67';c.lineWidth=3;c.strokeRect(213,236,200,480)
  c.strokeStyle='#e8decb';c.strokeRect(220,242,187,468)
  c.fillStyle='#675344';c.fillRect(231,252,164,459)
  c.fillStyle='#867461';c.fillRect(234,255,157,446)
  c.fillStyle='#483b33';c.fillRect(234,255,36,446)
  c.fillStyle='#bcad96';c.fillRect(270,260,121,446)
  c.fillStyle='#786755';c.fillRect(291,290,97,275)
  c.fillStyle='#a79378';c.fillRect(295,294,93,267)
  c.fillStyle='#e4d5bc';c.fillRect(0,0,w,163)
  c.fillStyle='#eee1ce';c.fillRect(0,164,w,9)
 })
 const reflection=new T.ShaderMaterial({
  uniforms:{wall:{value:door}},
  vertexShader:`varying vec3 vWorld;
  void main(){vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`varying vec3 vWorld;uniform sampler2D wall;
  void main(){
   vec3 d=reflect(normalize(vWorld-cameraPosition),vec3(0.,0.,1.));
   vec2 p=vWorld.xy+d.xy*(2.7-vWorld.z)/max(d.z,.01);
   vec2 uv=vec2(.604+p.x/3.9,.49+(p.y-1.33)/3.25);
   gl_FragColor=vec4(texture2D(wall,uv).rgb*.91,1.);
   #include <colorspace_fragment>
  }`
 })
 oldMirror.material=reflection
 const mirror=finish(layer(-.461,1.141,.075),.887,.933,0,.139,.181)
 for(const [r,z,m] of [[.371,0,brassware],[.356,.009,reflection]]){
  const shape=new T.Shape()
  shape.moveTo(-r,0);shape.lineTo(r,0);shape.lineTo(r,.772)
  shape.absarc(0,.772,r,0,Math.PI,false);shape.closePath()
  mesh(new T.ShapeGeometry(shape,45),m,0,r<.37?.014:0,z,1,1,1,mirror)
 }
 const halo=texture(128,128,c=>{
  const grad=c.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'rgba(255,239,197,0.70)');grad.addColorStop(.45,'rgba(255,185,112,.19)');grad.addColorStop(1,'rgba(255,154,61,0)')
  c.fillStyle=grad;c.fillRect(0,0,128,128)
 })
 const shadowMap=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#000');g.addColorStop(.72,'#0007');g.addColorStop(1,'#0000')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 function shade(x,y,z,w,d,a,b,strength){
  const m=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false})
  const o=mesh(new T.PlaneGeometry(w,d),m,x,y,z,1,1,1)
  o.rotation.x=-Math.PI/2
  tracks.push(t=>m.opacity=ease(t,a,b)*strength)
 }
 shade(-.46,.004,.245,2.46,1.37,.715,.8,.6)
 shade(-.46,.719,.344,.705,.529,.839,.87,.38)
 const glow=new T.MeshBasicMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 for(const i of [-1,1]){
  const x=-.461+i*.561
  const lamp=finish(layer(x,1.686,.115),.898+.01*i,.948+.01*i,0,.079,.16)
  disc(lamp,brassware,0,0,-.06,.055,.061)
  cyl(alabaster,0,0,0,.044,.536,lamp)
  for(const y of [-.271,.271])cyl(brassware,0,y,0,.045,.011,lamp)
  mesh(new T.PlaneGeometry(.43,.99),glow,0,0,.048,1,1,1,lamp)
  const light=at(new T.PointLight(0xffb769,0,1.17),x,1.686,.227);scene.add(light)
  tracks.push(t=>light.intensity=.32*ease(t,.95,.99))
 }
 const niche=at(new T.PointLight(0xffbe79,0,.68),.955,1.587,.116);scene.add(niche)
 const wash=at(new T.PointLight(0xffbd78,0,1.17),-.47,.107,.262);scene.add(wash)
 tracks.push(t=>{
  const power=ease(t,.949,.99)
  glow.opacity=power*.54;niche.intensity=.087*power;wash.intensity=.05*power
  alabaster.emissiveIntensity=power*1.71
 })
 const amber=mat(0x532e19,{roughness:.23})
 function bottle(x,y,z,size,start){
  const o=finish(layer(x,y,z),start,start+.042,0,.12,0)
  cyl(amber,0,.071*size,0,.044,.142*size,o)
  cyl(black,0,.153*size,0,.02,.04*size,o)
  box(black,.022,.179*size,0,.058,.009,.012,o)
  cyl(plaster,0,.069*size,0,.0443,.058*size,o)
 }
 bottle(.815,1.251,.102,1,.887)
 bottle(.93,1.251,.102,.83,.9)
 bottle(.092,.72,.22,.88,.904)
 const towel=finish(layer(-1.327,.662,.898),.908,.956,0,.05,.06)
 cyl(brassware,.006,.121,0,.013,.543,towel).rotation.x=1.57
 for(const s of [-1,1])box(brassware,-.027,.122,.264*s,.087,.03,.038,towel)
 const cotton=mat(0xe3d6c6)
 for(let i=0;i<20;i++)box(cotton,.022+.01*Math.cos(i*.66),-.108,(i-9.5)*.018,.038,.497+Math.sin(i*.6)*.01,.019,towel)
 const stems=finish(layer(-1.015,.72,.255),.925,.97,0,.16,.028)
 oval(amber,0,.083,0,.081,.102,.078,stems);cyl(amber,0,.182,0,.045,.08,stems)
 const leaves=[0x545735,0x797c52,0x636b48].map(c=>mat(c))
 for(let i=0;i<9;i++){
  const x=rand()*.29-.145,y=.356+rand()*.17,z=rand()*.18-.09
  pipe(stems,leaves[0],[[0,.18,0],[x*.4,.307,z*.5],[x,y,z]],.002)
  for(let j=0;j<5;j++){
   const s=j%2?1:-1
   const o=oval(leaves[(i+j)%3],x*(.52+j*.12)+s*.022,y-.098+j*.025,z,.013,.043,.011,stems)
   o.rotation.z=-s*(.59+rand()*.72)
  }
 }
 // Move down to the floor, track the stone and shower to the right, then
 // follow the basin back to the left before the wider, lit final view.
 const sweep=(t,a,b,c,d)=>ease(t,a,b)-ease(t,c,d)
 function compose(t){
  const floor=sweep(t,.212,.365,.414,.553)
  const right=sweep(t,.43,.589,.713,.826)
  const close=sweep(t,.713,.834,.848,.989)
  const inside=sweep(t,.023,.399,.865,.995)
  const z=4.13-.46*inside-.135*right-.424*close
  camera.position.set(-.074-.15*floor+.52*right-.314*close,1.25+.39*floor-.11*close,z)
  camera.fov=42.4+.9*inside
  camera.lookAt(-.037+.595*right-.455*close,1.22-.99*floor+.046*right-.243*close,.24+.71*floor)
  camera.updateProjectionMatrix()
 }
 return {
  render(t){compose(t);tracks.forEach(f=>f(t));renderer.render(scene,camera)},
  resize(){const c=renderer.domElement;renderer.setSize(c.clientWidth,c.clientHeight,false);camera.aspect=c.clientWidth/c.clientHeight}
 }
}
