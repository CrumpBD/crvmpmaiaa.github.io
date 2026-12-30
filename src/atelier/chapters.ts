export const chapterVertex = `
varying vec2 v;
void main(){
  v=vec2(uv.x,1.-uv.y);
  gl_Position=vec4(position.xy*2.,0.,1.);
}`;

// The arch and the model share one daylight panorama. The initial projection
// lines up its small cloud with the cloud in the workshop illustration.
export const chapterFragment = `
uniform sampler2D desk,daylight,grain;
uniform float chapter,aspect,mobile,clock;
uniform vec4 framing;
varying vec2 v;
void main(){
  vec2 screen=(v-.5)*vec2(aspect,1.);
  float dive=smoothstep(.42,.575,chapter);
  vec2 panorama=vec2(1672.,941.);
  float fullScale=1.06*max(aspect/panorama.x,1./panorama.y);
  vec2 focus=vec2(.5+.102*mobile,.5);
  focus.x+=.009*sin(.21*clock);
  vec2 sky=focus+screen/(panorama*fullScale);
  if(chapter<.575){
    // Settle the panorama before the stonework clears the viewport, so
    // the top of the arch never reveals the edge of the illustration.
    float remaining=1.-dive;
    float drift=remaining*remaining;
    float weight=drift*remaining;
    float skyScale=mix(fullScale,.41*framing.w,weight);
    sky=mix(focus,vec2(.603,.39),weight)+(screen-framing.xy*drift)/(panorama*skyScale);
  }
  vec3 c=texture2D(daylight,vec2(sky.x,1.-sky.y)).rgb;
  if(chapter<.575){
    vec2 px=(screen-framing.xy)/framing.z+vec2(748.,693.);
    vec2 q=px/vec2(1672.,941.);
    vec2 uv=vec2(q.x,1.-q.y);
    vec3 paint=texture2D(desk,uv).rgb;
    // Contact leaves a gold engraving which fills with pigment from the arch.
    float noise=texture2D(grain,screen*.7).r;
    float d=length((v-vec2(.48,.49))*vec2(1.1,1.));
    float front=(chapter-.188)*12.-d+.29*noise;
    if(front<.34){
      vec2 off=vec2(.00075,.0013);
      float line=length(texture2D(desk,uv+off).rgb-texture2D(desk,uv-off).rgb);
      vec3 ink=vec3(.006,.012,.032)+vec3(.94,.58,.19)*(line+.32*exp(-63.*abs(front)));
      paint=mix(ink,paint,smoothstep(-.06,.23,front));
    }
    // Follow the blue paint along the uneven inside edges of the blocks.
    // The cloud itself is warm, so include the whole centre of the opening.
    float arch=length(vec2(px.x-747.,max(702.-px.y,0.)));
    float blue=smoothstep(-.012,.065,paint.b-paint.r);
    float opening=1.-smoothstep(108.,119.,arch);
    opening=max(opening,blue*(1.-smoothstep(119.,125.,arch)));
    opening*=1.-smoothstep(766.,769.,px.y);
    float glow=exp(-.00016*dot(px-vec2(754.,540.),px-vec2(754.,540.)));
    paint+=vec3(.7,.35,.05)*glow*smoothstep(.33,.355,chapter)*(1.-smoothstep(.356,.416,chapter));
    float edge=max(max(-q.x,q.x-1.),max(-q.y,q.y-1.));
    float coverage=1.-smoothstep(-.09,.0,edge);
    vec3 ground=vec3(.006,.013,.037);
    c=mix(mix(ground,paint,coverage),c,opening*smoothstep(.18,.213,chapter));
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;
