// Coordinates are in viewport heights, measured from the centre of the stage.
// A camera at z=2 projects a relief back onto its original painting at rest.
export const vertex = `
uniform vec2 size,offset,eye;
uniform float clock,progress,kind,mobile,chapter,entrance;
varying vec2 tex;
varying vec2 point;
varying float depth;
float mound(vec2 p,vec2 centre,vec2 radius){
 vec2 d=(p-centre)/radius;
 return exp(-dot(d,d));
}
void main(){
 tex=uv;
 vec2 q=vec2(uv.x,1.-uv.y);
 vec2 p=position.xy*size+offset;
 float t=progress, z=0.;
 float arrive=smoothstep(0.,.26,t);
 float fly=smoothstep(.32,.67,t);
 if(kind==0.){
   // Horizon, cloud banks, near trees.
   z=-.64+.39*smoothstep(.68,1.,q.y)+.17*abs(2.*q.x-1.);
   // The valley appears first. The two nearer figures travel farther.
   p*=1.078+.1*fly+.62*(1.-smoothstep(.09,.91,entrance));
   p.y+=.004*sin(clock*.31);
 }else{
   float dir=kind==1.?-1.:1.;
   float a=abs(q.x-.5)*2.;
   // Curved shoulder, head, arm and knee volumes. The closest point is the hand.
   float face=mound(q,kind==1.?vec2(.237,.27):vec2(.71,.21),mix(vec2(.06,.11),vec2(.078,.047),mobile));
   float knee=mound(q,vec2(dir<0.?.18:.85,mix(.64,.58,mobile)),vec2(.13,.125));
   float hand=1.-smoothstep(0.,.48,a);
   float cloth=smoothstep(.66,1.,a);
   float phase=clock*.92+dir*1.7;
   z=.13+.18*face+.37*hand+.16*knee+.08*sin(phase+q.y*4.)*cloth;
   float atRest=1.-arrive;
   vec2 anchor=offset+vec2(0.,0.153*size.y);
   vec2 v=p-anchor;
   // Articulated drift about the shoulder, falling to zero at contact.
   float rot=dir*(.016*sin(phase)+.025)*atRest;
   v=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*v;
   v*=1.028+.055*arrive+.38*fly;
   p=anchor+v;
   p.x+=dir*size.x*(mix(.014,.004,mobile)*atRest-0.0062*arrive+.0045*cos(phase)*atRest+.18*fly);
   p.y+=(.006*sin(phase)-.018)*atRest;
   p.y+=cloth*.009*sin(phase*1.3+q.y*6.2);
   p.y+=dir*fly*.11;
   float glide=1.-smoothstep(kind==1.?.34:.285,1.,entrance);
   p=anchor+(p-anchor)*(1.+.37*glide);
   p.x+=dir*size.x*(.59*glide+.042*sin(arrive*3.14159));
   p.y+=dir*(.18*glide+.022*sin(arrive*3.14159));
 }
 point=p;
 depth=z;
 vec3 world=vec3(p*(1.-z*.5),z);
 // Off-axis viewing keeps the title plane stable as the viewer leans.
 world.xy-=eye*z*.33*(1.-smoothstep(.07,.24,t)+smoothstep(.62,.92,t));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
}`;

export const fragment = `
uniform sampler2D art,cut,grain;
uniform float progress,clock,kind,mobile,contact;
varying vec2 tex;
varying vec2 point;
varying float depth;
float luma(vec3 c){return dot(c,vec3(.25,.62,.13));}
void main(){
 float t=progress;
 float alpha=1.;
 if(kind==1.||kind==2.){
   if((kind==1.)!=(tex.x<.5))discard;
   alpha=texture2D(cut,tex).r;
   if(mobile>.5)alpha*=smoothstep(0.,.14,tex.y)*(1.-smoothstep(.85,1.,tex.y));
   if(alpha<.005)discard;
 }
 vec3 c=texture2D(art,tex).rgb;
 {
   float light=sin(tex.x*18.+clock*.52-tex.y*3.);
   c*=1.+.075*light+.046*sin(clock*1.24+depth*6.);
   if(kind==0.)c*=.84;
 }
 vec2 delta=point-vec2(0.,contact);
 // At contact, the paint separates into bright veins of metal, then ink.
 if(t>.19&&t<.88){
   float spark=smoothstep(.19,.263,t)*(1.-smoothstep(.27,.43,t));
   {
     float radius=length(delta);
     c+=vec3(1.,.69,.26)*spark*(.00084/(.00009+radius*radius)+1.9*exp(-abs(delta.y)*430.-abs(delta.x)*6.)+.93*exp(-abs(delta.x)*380.-abs(delta.y)*13.));
   }
   if(t>.25){
     vec2 uv=point*vec2(1.55,2.3);
     float mist=texture2D(grain,uv*.32).r;
     float grainy=texture2D(grain,uv*1.1).g;
     float cloud=.86*mist+.14*grainy;
     float wave=.45-.91*length(delta*vec2(.78,1.))+.045*sin(11.*point.y+point.x*5.)+cloud*.39;
     float phase=(t-.423)*4.35+wave-.275;
     vec2 gx=dFdx(tex)*1.45, gy=dFdy(tex)*1.45;
     float edge=abs(luma(texture2D(art,tex+gx).rgb)-luma(texture2D(art,tex-gx).rgb))+
       abs(luma(texture2D(art,tex+gy).rgb)-luma(texture2D(art,tex-gy).rgb));
     vec3 dark=vec3(.004,.009,.022);
     vec3 metal=vec3(1.,.59,.19);
     vec3 ink=dark+.045*c+metal*(min(1.,edge*2.7)*(.65+grainy)+.022*mist);
     {
       float burn=min(smoothstep(-.63,-.11,phase),smoothstep(.25,.38,t));
       c=mix(c,ink,burn);
       float cutline=phase-.22;
       c+=metal*exp(-42.*abs(cutline))*(.7+grainy);
       alpha*=1.-smoothstep(-.02,.06,cutline);
     }
   }
 }
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
}`;
