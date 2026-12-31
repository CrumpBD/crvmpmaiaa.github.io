const el=s=>document.querySelector(s)
const compare=el('.compare'),slider=el('.compare input')
slider.oninput=()=>compare.style.setProperty('--pos',slider.value+'%')
const wrap=el('#path'),player=el('#player'),play=el('#play'),time=el('#time'),hint=el('#hint'),chapters=[...document.querySelectorAll('#chapters button')]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let t=0,frame=0,playing=false,start=0,at=0
// Preserve the exterior timing and give the camera turn and fit-out their own time.
const film=el('#film'),filmStep=el('#filmStep'),modeLink=el('.modeLink')
const params=new URLSearchParams(location.search)
const filmMode=params.get('film')!=='0'
const kitchenPreview=params.get('kitchen')==='1'
const bufferedHero=filmMode&&!!film.dataset.mobile&&mediaFile(film)===film.dataset.mobile
let heroBuffer=null,shownSecond=0
const routeTime=x=>x<.435?x*.604/.435:x<.603?.604+(x-.435)*.176/.168:.78+(x-.603)*.22/.397
// Seconds measured in the silent, joined film. The kitchen moves at 15 source frames per second.
const filmStops=[0,2.33,3.95,5.96,8.9,12,15.03,19.84,23.2]
const filmDuration=filmStops.at(-1)
const filmStarts=[0,.44,2.46,4.09,6.04,9.16,12.04,15.25,20.16]
const targets=filmMode?filmStops.map(n=>n/filmDuration):[0,.085,.146,.223,.328,.434,.602,.86,1]
const starts=filmMode?filmStarts.map(n=>n/filmDuration):[0,.003,.089,.149,.226,.332,.437,.603,.861]
const labels=['Garden','Excavation','Foundations','Concrete slab','Brickwork','Finishing touches','Through the doors','Kitchen units','Kitchen island']
if(filmMode){
 labels[5]='Glazing'
 labels[6]='Into the kitchen'
 // Put the stage and playback controls on the film. Keep the original 3D controls intact.
 hint.replaceChildren(...filmStep.childNodes)
 filmStep.append(hint)
 el('#view').append(play)
 play.hidden=reduced.matches
 wrap.setAttribute('aria-label','Garden extension and kitchen film')
 modeLink.hidden=true
 el('#view canvas').hidden=true
 film.hidden=false
 film.muted=true
 film.preload='auto'
 if(bufferedHero){
  el('#view').style.background='url("'+film.dataset.poster+'") center 61% / cover'
  film.style.opacity='0'
 }else film.poster=film.dataset.poster
}else{
 wrap.classList.remove('filmMode')
 el('.controls').hidden=false
 modeLink.href=location.pathname+'?film=1'+(kitchenPreview?'&kitchen=1':'')
}
const select=el('#choose'),prev=el('#prev'),next=el('#next')
labels.forEach((name,i)=>select.add(new Option(filmMode&&i===5?'Glazing':name,i)))
const stage=()=>starts.findLastIndex(n=>t>=n)
const length=()=>Math.max(0,wrap.offsetHeight-player.offsetHeight)
const ease=x=>x*x*(3-2*x)
const nextIndex=(stops,value)=>stops.findIndex(n=>n>value+.001)
const prevIndex=(stops,value)=>stops.findLastIndex(n=>n<value-.001)
const stageName=el('#stageName'),openingMark=el('#openingMark')
let model,destination=-1,requestedSecond=null
let fastStop=-1
let run=0,byTap=false,scrubbing=false,lastAdvance=0,previousTick=0
// A user tap may still be unable to start native inline playback. In
// that case use the same MP4 decoder and seek path as manual scrolling.
function useScrubbing(){
 if(!byTap){stop();return}
 film.pause()
 scrubbing=true
 previousTick=performance.now()
}
function updateFilmStage(s){
 // Hold briefly, then fade with the excavation. Seeking backwards restores the mark.
 const seconds=bufferedHero?shownSecond:t*filmDuration
 if(bufferedHero)s=filmStarts.findLastIndex(n=>seconds>=n-.001)
 const fade=(seconds-.65)/(filmStops[1]-.65)
 const opacity=fade>=1?0:fade<=0?1:1-ease(fade)
 if(openingMark.style.opacity!==String(opacity))openingMark.style.opacity=opacity
 const done=seconds>=filmDuration-.04
 const name=bufferedHero&&!film.dataset.frame?'Loading build…':done?'Kitchen complete':labels[s]
 if(stageName.textContent!==name)stageName.textContent=name
 const target=fastStop<0?nextIndex(targets,t):fastStop+1
 const action=done?'Replay film':target<targets.length&&target>=0?'Next stage, '+labels[target]:'Finishing the kitchen'
 if(filmStep.getAttribute('aria-label')!==action)filmStep.setAttribute('aria-label',action)
 filmStep.toggleAttribute('data-replay',done)
}
function resetRate(){
 fastStop=-1
 if(film.playbackRate!==1)film.playbackRate=1
}
function advanceFilm(){
 if(t>=.999){stop();toggle();return}
 const i=fastStop<0?nextIndex(targets,t):fastStop+1
 if(i<0||i>=targets.length)return
 if(reduced.matches){seek(i);return}
 if(destination>=0)stop()
 fastStop=i
 byTap=true
 film.playbackRate=1.5
 if(!playing)toggle()
 else if(film.paused&&!scrubbing){at=t;startFilm()}
}
// Coalesce scroll and reverse seeks while the decoder is catching up.
function flushFilm(){
 if(!film.readyState||film.seeking||requestedSecond===null)return
 const target=requestedSecond
 requestedSecond=null
 if(Math.abs(film.currentTime-target)>.009)film.currentTime=target
}
// Mobile browsers may leave the poster visible while a seek is pending.
// Keep the mark and caption with the last decoded frame, not the scroll target.
function heroFrame(seconds){
 if(!Number.isFinite(seconds)||film.error||film.readyState<2)return
 if(!film.dataset.frame){
  film.dataset.frame='yes'
  film.style.opacity='1'
 }
 shownSecond=seconds
 updateFilmStage()
}
function watchHero(){
 if(film.requestVideoFrameCallback){
  const present=(_,frame)=>{
   heroFrame(frame.mediaTime)
   film.requestVideoFrameCallback(present)
  }
  film.requestVideoFrameCallback(present)
 }
 // Some browsers skip the frame callback on a paused video's first seek.
 for(const event of ['loadeddata','timeupdate','seeked','canplay'])film.addEventListener(event,()=>{
  if(!film.seeking&&(!film.requestVideoFrameCallback||film.paused||!film.dataset.frame))heroFrame(film.currentTime)
 })
}
async function bufferHero(){
 const file=film.dataset.mobile
 try{
  // Like the bathroom, fetch one complete MP4 before seeking. No per-seek
  // byte requests, including when scrolling before the first frame loads.
  const response=await fetch(file,{signal:AbortSignal.timeout?.(30000)})
  if(response.status!==200)throw Error('Incomplete hero film')
  const data=await response.blob(),bytes=Number(response.headers.get('content-length'))
  if(!data.size||(bytes&&data.size!==bytes))throw Error('Truncated hero film')
  const url=URL.createObjectURL(data)
  addEventListener('pagehide',e=>{if(!e.persisted)URL.revokeObjectURL(url)})
  film.src=url
 }catch{
  film.src=file
 }
 film.load()
}
function showFilm(x){
 if(playing&&destination<0&&!scrubbing)return
 requestedSecond=Math.min(filmDuration-.002,x*filmDuration)
 flushFilm()
}
function draw(x){
 t=Math.max(0,Math.min(1,x))
 if(filmMode)showFilm(t)
 else model.render(routeTime(t))
 const s=stage()
 if(filmMode)updateFilmStage(s)
 else hint.textContent=t>.998?'Lights on':s===0?(reduced.matches?'Choose a stage':'Click or scroll to build'):t>.965?'Pendant lights':t>.523&&t<.603?'Turn into the kitchen':labels[s]
 // Leave the control on Play until automatic playback actually starts.
 const active=playing&&(!filmMode||byTap||destination>=0||film.currentTime>.02)
 const playLabel=active?'Pause':t>=.999?'Replay':reduced.matches?'Next stage':t===0?(filmMode?'Play film':'Play build'):'Continue'
 if(play.textContent!==playLabel){
  play.textContent=playLabel
  if(filmMode)play.setAttribute('aria-label',playLabel)
 }
 play.classList.toggle('active',active)
 if(filmMode)return
 time.value=Math.round(t*1000)
 chapters.forEach((b,i)=>b.setAttribute('aria-current',i===s))
 select.selectedIndex=destination<0?s:destination
 time.setAttribute('aria-valuetext',Math.round(t*100)+'% '+labels[s])
 const cursor=destination<0?t:targets[destination]
 prev.disabled=cursor<=.001
 next.disabled=cursor>=.999
 prev.title=labels[prevIndex(targets,cursor)]||''
 next.title=labels[nextIndex(targets,cursor)]||''
}
function set(x){
 const span=length(),top=Math.round(x*span)
 if(span&&Math.abs(scrollY-top)>.5)scrollTo(0,top)
 draw(x)
}
function stop(){
 if(!playing)return
 if(filmMode){run++;scrubbing=false;film.pause();resetRate()}
 playing=false;destination=-1;cancelAnimationFrame(frame);draw(t)
}
function tick(now){
 let x=at+(now-start)/35800
 if(filmMode){
  if(bufferedHero&&!film.readyState){frame=requestAnimationFrame(tick);return}
  x=film.ended?1:film.currentTime/filmDuration
  if(scrubbing){
   const elapsed=Math.max(0,Math.min(80,now-previousTick))
   x=t
   if(elapsed>=32&&film.readyState>=1&&!film.seeking){
    previousTick=now
    x+=elapsed*(fastStop>=0?1.5:1)/(filmDuration*1000)
   }
  }else if(x>t+.00001)lastAdvance=now
  else if(now-lastAdvance>1600&&film.readyState>=2){
   useScrubbing()
   if(!playing)return
   x=t
  }
 }
 if(filmMode&&fastStop>=0&&x>=targets[fastStop]){
  const landing=targets[fastStop]
  run++;scrubbing=false
  film.pause()
  resetRate()
  playing=false
  set(landing)
  return
 }
 if(x>=1){run++;scrubbing=false;playing=false;set(1);return}
 set(x);frame=requestAnimationFrame(tick)
}
function seek(i){
 if(i<0||i>=targets.length)return
 stop()
 const from=t,to=targets[i],distance=Math.abs(to-from)
 if(reduced.matches||distance<.001){set(to);return}
 const duration=filmMode?Math.min(2400,320+distance*5400):Math.min(3800,520+distance*12200)
 const begun=performance.now()
 destination=i;playing=true;draw(t)
 function advance(now){
  const f=Math.min(1,Math.max(0,(now-begun)/duration))
  if(f===1){destination=-1;playing=false;set(to);return}
  set(from+(to-from)*ease(f));frame=requestAnimationFrame(advance)
 }
 frame=requestAnimationFrame(advance)
}
function step(forward){
 const cursor=destination<0?t:targets[destination]
 seek((forward?nextIndex:prevIndex)(targets,cursor))
}
async function startFilm(){
 const id=++run
 if(heroBuffer&&!film.src)await heroBuffer
 if(id!==run||!playing)return
 lastAdvance=performance.now()
 scrubbing=false
 requestedSecond=null
 film.muted=true
 film.playsInline=true
 // Avoid restarting an outstanding seek on every play or stage tap.
 const second=at*filmDuration
 if(Math.abs(film.currentTime-second)>.035)film.currentTime=second
 film.play().catch(()=>{
  if(id===run&&playing&&destination<0&&!scrubbing)useScrubbing()
 })
}
function toggle(automatic=false){
 if(playing){stop();return}
 if(reduced.matches){seek(t>=.999?(kitchenPreview?5:0):nextIndex(targets,t));return}
 at=t>=.999?(kitchenPreview ? targets[5] : 0):t
 playing=true
 if(filmMode){
  byTap=!automatic
  startFilm()
  draw(at)
 }
 start=performance.now();frame=requestAnimationFrame(tick)
}
function mediaFile(video){
 const mobile=matchMedia('(max-width: 850px)').matches||navigator.connection?.saveData||
  matchMedia('(pointer: coarse)').matches
 return mobile&&video.dataset.mobile?video.dataset.mobile:video.dataset.file
}
async function attachMedia(video,file){
 const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname)
 if(!local||file.startsWith('data:')){video.src=file;return}
 // The local preview server lacks byte-range support.
 const response=await fetch(file)
 if(!response.ok)throw Error('Could not load film')
 const url=URL.createObjectURL(await response.blob())
 video.src=url
 addEventListener('pagehide',e=>{if(!e.persisted)URL.revokeObjectURL(url)})
}
async function init(){
 if(filmMode){
  film.addEventListener('seeked',flushFilm)
  film.addEventListener('loadedmetadata',flushFilm)
  film.addEventListener('error',()=>{
   stop()
   openingMark.hidden=filmStep.hidden=play.hidden=true
   modeLink.href=location.pathname+'?film=0'
   modeLink.textContent='Watch the 3D build'
   modeLink.hidden=false
   el('.controls').hidden=true
   wrap.style.height='100svh'
  })
  if(bufferedHero){
   watchHero()
   heroBuffer=bufferHero()
  }else await attachMedia(film,mediaFile(film))
 }else{
  const {makeScene}=await import('./scene.js')
  model=makeScene(el('canvas'))
 }
 if(filmMode){
  filmStep.hidden=false
  filmStep.onclick=advanceFilm
  filmStep.onkeydown=e=>{
   if(e.key==='ArrowRight'){e.preventDefault();advanceFilm()}
   if(e.key==='ArrowLeft'){e.preventDefault();step(false)}
  }
 }
 function sync(){
  if(playing&&bufferedHero&&!film.readyState&&scrollY>1)stop()
  if(!playing&&length()){
   const v=Math.min(1,scrollY/length())
   if(Math.abs(v-t)>.00035)draw(v)
  }
 }
 function resize(){model?.resize();draw(t);sync()}
 new ResizeObserver(resize).observe(el('#view'));resize()
 addEventListener('scroll',sync,{passive:true})
 for(const name of ['wheel','touchstart','touchmove','pointerdown','keydown'])addEventListener(name,e=>{
  if(name==='wheel'||name==='touchmove'||!e.target.closest?.('#play,#filmStep,.controls .steppers'))stop()
 },{passive:true})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();cancelBath()}})
 play.onclick=()=>{
  if(filmMode&&playing&&!byTap&&!play.classList.contains('active'))stop()
  toggle()
 }
 prev.onclick=()=>step(false)
 next.onclick=()=>step(true)
 select.onchange=()=>seek(select.selectedIndex)
 time.oninput=()=>{stop();set(+time.value/1000)}
 chapters.forEach((b,i)=>b.onclick=()=>seek(i))
 el('footer a[href="#path"]').onclick=()=>set(0)
 document.querySelectorAll('header a').forEach(a=>a.onclick=stop)
 reduced.onchange=()=>{stop();if(filmMode)play.hidden=reduced.matches;resize()}
 if(filmMode&&!kitchenPreview&&!reduced.matches&&!location.hash&&scrollY===0&&!params.has('bathroom')){
  history.scrollRestoration='manual'
  toggle(true)
 }
 if(kitchenPreview&&!location.hash){
  history.scrollRestoration='manual'
  set(reduced.matches?1:targets[5])
  if(!reduced.matches)toggle(true)
 }
 document.body.dataset.ready='yes'
}
init().catch(err=>{
 console.error(err)
 hint.textContent=filmMode?'Film unavailable':'3D unavailable'
 if(filmMode){
  openingMark.hidden=play.hidden=filmStep.hidden=true
  modeLink.href=location.pathname+'?film=0'
  modeLink.textContent='Watch the 3D build'
  modeLink.hidden=false
 }
 el('.controls').hidden=true
 wrap.style.height='100svh'
 el('canvas').style.display='none'
})

const section=el('#bathroom'),bathCanvas=el('#bathModel'),copy=el('#story'),stageText=el('#stage'),build=el('#build')
const steps=['Original bathroom','Strip-out','Pipework','Wall preparation','Limestone floor','Burgundy marble','Walk-in shower','Walnut vanity','Basin and brassware','Mirror and lighting']
const bathTime=el('#bathTime'),roomStep=el('#roomStep')
const bathView=params.get('bathroom')
const bathPreview=bathView==='1',bathFinished=bathView==='finished'
// Preserve the model's original clock outside the simultaneous shower fit.
const modelStops=[0,.167,.244,.333,.466,.589,.713,.823,.884,1]
const showerEnd=modelStops[6]
const baseDuration=12000, savedTime=800
const bathDuration=baseDuration-savedTime
const bathPrev=el('#bathPrev'),bathNext=el('#bathNext')
const guideStops=modelStops.map(n=>(baseDuration*n-(n>=showerEnd?savedTime:0))/bathDuration)
// The rendered clip seats the basin and turns on the lights slightly earlier.
const filmedStops=[0,30,40,58,80,100,115,130,140,168].map(n=>n/168)
let bathStops=guideStops
function modelTime(progress){
 const elapsed=progress*bathDuration
 const showerFraction=Math.max(0,Math.min(1,(progress-guideStops[5])/(guideStops[6]-guideStops[5])))
 return (elapsed+savedTime*showerFraction)/baseDuration
}
let room,last=-1,timer=0,bathTarget=-1,loadingRoom=false
const bathFilm=el('#bathFilm')
async function loadBathroom(){
 if(bathFilm.dataset.file&&filmMode&&bathView!=='model'){
  // Show the opening frame while mobile browsers wait for a tap to decode.
  bathStops=filmedStops
  bathCanvas.hidden=true
  bathFilm.hidden=false
  bathFilm.muted=true
  bathFilm.preload='auto'
  section.querySelector('figcaption span').textContent='AI concept'
  const seconds=bathDuration/1000
  let wanted=null
  function flush(){
   if(wanted===null||bathFilm.error||!bathFilm.readyState||bathFilm.seeking||!bathFilm.paused)return
   const target=wanted
   wanted=null
   if(Math.abs(bathFilm.currentTime-target)>.006)bathFilm.currentTime=target
  }
  function decoded(){
   flush()
   if(!bathFilm.error&&bathFilm.readyState>=2&&!bathFilm.seeking)bathFilm.dataset.frame=''
  }
  for(const event of ['loadedmetadata','loadeddata','canplay','playing','seeked'])bathFilm.addEventListener(event,decoded)
  // Never hide a decoded frame during a seek or a network stall.
  let failed=false,attempt=0,objectURL=null
  const file=mediaFile(bathFilm)
  const direct=el('#bathDirect')
  direct.href=file
  function release(){
   if(objectURL)URL.revokeObjectURL(objectURL)
   objectURL=null
  }
  addEventListener('pagehide',e=>{if(!e.persisted)release()})
  function unavailable(){
   failed=true
   direct.hidden=false
   cancelBath()
   build.textContent='Retry film'
   stageText.textContent='Film unavailable'
  }
  bathFilm.addEventListener('error',unavailable)
  async function connect(){
   failed=false
   direct.hidden=true
   // Keep the short mobile film in one local buffer. Scrubbing and stage
   // taps can then seek anywhere without waiting for another HTTP range.
   if(file!==bathFilm.dataset.mobile)return attachMedia(bathFilm,file)
   if(!objectURL){
    const response=await fetch(file,{signal:AbortSignal.timeout?.(30000)})
    if(response.status!==200)throw Error('Incomplete bathroom film')
    const data=await response.blob()
    const length=Number(response.headers.get('content-length'))
    if(!data.size||(length&&data.size!==length))throw Error('Truncated bathroom film')
    objectURL=URL.createObjectURL(data)
   }
   bathFilm.src=objectURL
   bathFilm.load()
  }
  let connection=connect().catch(unavailable)
  return {
   video:bathFilm,
   get failed(){return failed},
   unavailable,
   resize(){},
   render(s){
    if(!bathFilm.paused)return
    wanted=Math.min(s*seconds,seconds-.002)
    flush()
   },
   cancel(){attempt++},
   async play(from,rate){
    const id=++attempt
    wanted=null
    try{
     if(failed||bathFilm.error)connection=connect().catch(unavailable)
     if(!bathFilm.src)await connection
     if(id!==attempt||failed)return
     bathFilm.currentTime=from*seconds
     bathFilm.playbackRate=rate
     await bathFilm.play()
    }catch{
     if(id===attempt)unavailable()
    }
   }
  }
 }
 const {makeScene}=await import('./scene.js')
 return makeScene(bathCanvas)
}
function renderBath(v){
 const s=Math.max(0,Math.min(1,v))
 if(last===s||!room)return
 last=s;room.render(room.video?s:modelTime(s))
 updateBathButtons()
 const i=bathStops.findIndex(n=>s<=n+.001)
 const name=room.failed?'Film unavailable':room.video&&s>=.999?'Bathroom complete':steps[i]
 if(stageText.textContent!==name)stageText.textContent=name
 roomStep.toggleAttribute('data-replay',s>=.999)
 const action=s>=.999?(reduced.matches?'Show original bathroom':'Replay remodel'):'Next bathroom stage'
 if(roomStep.getAttribute('aria-label')!==action)roomStep.setAttribute('aria-label',action)
 bathTime.value=Math.round(1000*s)
 bathTime.setAttribute('aria-valuetext',steps[i])
 if(!timer)build.textContent=room.failed?'Retry film':s>=.999?'Replay remodel':s>.001?'Resume remodel':'Play remodel'
}
// Comparison controls are independent of the scroll and remodel playhead.
const views=[...document.querySelectorAll('#comparison nav button')]
function compareAt(b){
 const split=b.id==='split'
 views.forEach(v=>v.setAttribute('aria-pressed',b===v))
 slider.hidden=!split
 el('.compare i').hidden=!split
 slider.value=split?50:b.id==='old'?100:0
 slider.oninput()
}
views.forEach(b=>b.onclick=()=>compareAt(b))
if(bathView==='after')compareAt(el('#new'))
const dialog=el('dialog'),large=dialog.querySelector('img')
document.querySelectorAll('#work button').forEach(b=>b.onclick=()=>{
 const photo=b.querySelector('img')
 large.src=photo.src;large.alt=photo.alt
 dialog.querySelector('span').textContent=b.nextElementSibling.textContent
 dialog.showModal()
})
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button'))dialog.close()}

const bathLength=()=>Math.max(0,section.offsetHeight-el('#remodel').offsetHeight)*.915
function bathScroll(){
 if(comparing)return
 const rect=section.getBoundingClientRect()
 if(rect.bottom<=0||rect.top>=innerHeight){cancelBath();return}
 if(timer||!room||reduced.matches)return
 const f=-rect.top/Math.max(1,bathLength())
 if(Math.abs(f-last)>.0006)renderBath(f)
}
function cancelBath(){
 room?.cancel?.()
 if(room?.video&&!room.video.paused)room.video.pause()
 cancelAnimationFrame(timer);timer=0;bathTarget=-1
 build.textContent=room?.failed?'Retry film':last>=.999?'Replay remodel':last>.001?'Resume remodel':'Play remodel'
 updateBathButtons()
}
function updateBathButtons(){
 const cursor=bathTarget<0?last:bathStops[bathTarget]
 bathPrev.disabled=!room||cursor<=.001
 bathNext.disabled=!room||cursor>=.999
}
function playBath(index){
 stop();cancelBath()
 const full=index===undefined,from=full&&last>=.999?0:Math.max(0,last),to=full?1:bathStops[index]
 if(reduced.matches){renderBath(to);return}
 const start=performance.now(),duration=Math.abs(to-from)*bathDuration/(full?1:1.5)
 const origin=full&&from===0?section.offsetTop:scrollY
 bathTarget=full?-1:index
 build.textContent='Pause remodel'
 const video=to>from?room.video:null
 if(video)room.play(from,full?1:1.5)
 let progress=0,advanced=start,restarted=false
 function animate(now){
  // Only the film clock can advance forward playback. Buffering holds
  // the frame, the stage label and the page at the same position.
  if(video){
   if(!video.src)advanced=now
   const position=video.ended?1:video.currentTime/(bathDuration/1000)
   const fraction=(position-from)/(to-from)
   if(fraction>progress&&video.readyState>=2&&!video.seeking){
    advanced=now
    progress=fraction
    if(build.textContent!=='Pause remodel')build.textContent='Pause remodel'
   }else if(video.src&&now-advanced>6000){
    // A mobile browser can suspend a playing element without an error.
    // Release the scroll lock and leave a working native playback option.
    room.unavailable()
    return
   }else if(!restarted&&video.src&&now-advanced>1800&&(video.paused||video.readyState>=2)){
    restarted=true
    room.play(from+(to-from)*progress,full?1:1.5)
   }else if((!video.src||now-advanced>400)&&build.textContent!=='Loading film…'){
    build.textContent='Loading film…'
   }
  }
  const f=duration===0?1:Math.max(0,Math.min(1,video?progress:(now-start)/duration))
  if(f===1&&video)video.pause()
  const v=from+(to-from)*f
  const y=section.offsetTop+bathLength()*v
  const offset=origin-section.offsetTop-bathLength()*from
  const top=Math.round(y+offset*(1-ease(Math.min(1,f*5))))
  if(Math.abs(scrollY-top)>.5)scrollTo(0,top)
  renderBath(v)
  if(f<1)timer=requestAnimationFrame(animate)
  else cancelBath()
 }
 timer=requestAnimationFrame(animate)
}
function stepBath(forward){
 const cursor=bathTarget<0?last:bathStops[bathTarget]
 const i=(forward?nextIndex:prevIndex)(bathStops,cursor)
 if(i>=0)playBath(i)
}
bathTime.oninput=()=>{
 cancelBath()
 const v=+bathTime.value/1000
 if(!reduced.matches)scrollTo(0,Math.round(section.offsetTop+bathLength()*v))
 renderBath(v)
}
bathPrev.onclick=()=>stepBath(false)
bathNext.onclick=()=>stepBath(true)
roomStep.onclick=()=>{
 if(last>=.999){playBath(reduced.matches?0:undefined);return}
 stepBath(true)
}
roomStep.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  stepBath(e.key==='ArrowRight')
 }
}
build.disabled=true
build.onclick=()=>timer?cancelBath():playBath()
const track=el('.bathTrack'),remodel=el('#remodel'),comparison=el('#comparison')
const showCompare=el('#showCompare'),backRemodel=el('#backRemodel')
let comparing=false
function changeBathSlide(toPhotos,instant=false){
 if(toPhotos===comparing)return
 stop()
 cancelBath()
 comparing=toPhotos
 track.classList.toggle('moving',!instant)
 section.classList.toggle('comparing',toPhotos)
 // Collapse the unused scrub distance while the static photo is on screen.
 // Restore the film clock and the matching scroll position on return.
 const offset=toPhotos||reduced.matches?0:bathLength()*Math.max(0,last)
 scrollTo(0,Math.round(section.offsetTop+offset))
 remodel.inert=toPhotos
 comparison.inert=!toPhotos
 if(!instant)(toPhotos?backRemodel:showCompare).focus({preventScroll:true})
}
showCompare.onclick=()=>changeBathSlide(true)
backRemodel.onclick=()=>changeBathSlide(false)
section.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&comparing){e.preventDefault();changeBathSlide(false)}
})
addEventListener('hashchange',()=>{
 if(location.hash==='#comparison')changeBathSlide(true)
 if(location.hash==='#bathroom')changeBathSlide(false)
})
for(const event of ['wheel','touchmove','keydown','pointerdown'])addEventListener(event,e=>{
 if(!timer)return
 if(event==='pointerdown'&&e.target.closest('#build,.bathSteps,#roomStep'))return
 if(event==='keydown'&&!['PageDown','PageUp','Home','End','ArrowDown','ArrowUp','Escape'].includes(e.key))return
 cancelBath()
},{passive:true})
addEventListener('scroll',bathScroll,{passive:true})
function motionPreference(){
 build.hidden=reduced.matches
 copy.textContent=reduced.matches?'Limestone flooring, a glass shower and a fluted walnut vanity.':'Watch the room take shape, from the pipework behind the walls to the last brass fitting.'
 cancelBath()
 if(reduced.matches)renderBath(1)
 else bathScroll()
}
reduced.addEventListener('change',motionPreference)
motionPreference()
if(location.hash==='#comparison'||bathView==='after'){
 history.scrollRestoration='manual'
 changeBathSlide(true,true)
}else if(bathPreview||bathFinished){
 history.scrollRestoration='manual'
 if(bathFinished)scrollTo(0,Math.round(section.offsetTop+bathLength()))
 else section.scrollIntoView()
}
const observe=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting){cancelBath();return}
 if(room||loadingRoom)return
 loadingRoom=true
 loadBathroom().then(result=>{
 room=result;room.resize();renderBath(reduced.matches?1:0);bathScroll()
 new ResizeObserver(()=>{room.resize();const prev=last;last=-1;renderBath(Math.max(0,prev));bathScroll()}).observe(el('.room'))
 section.dataset.ready='yes';roomStep.disabled=build.disabled=bathTime.disabled=false
 if(bathPreview&&!comparing&&!reduced.matches&&Math.abs(section.getBoundingClientRect().top)<4)playBath()
 }).catch(()=>{
 section.style.height='auto';el('.room').style.background='url(bathroom.webp) right center/202% auto'
 roomStep.hidden=bathTime.hidden=bathCanvas.hidden=build.hidden=true;stageText.textContent='3D unavailable. Showing the finished concept.'
 section.querySelector('figcaption span').textContent='AI illustration'
 })
},{rootMargin:'2000px 0px'})
observe.observe(section)
