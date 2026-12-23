import { Texture, RepeatWrapping, ShaderMaterial, Vector3, Vector4 } from 'three';

const vertexShader = `
attribute float shade,sky,pool;
varying vec3 P,N;
varying vec2 ST;
varying vec3 info;
void main(){
  P=position; N=normal; ST=uv; info=vec3(shade,sky,pool);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
varying vec3 P,N;
varying vec2 ST;
varying vec3 info;
uniform sampler2D wall,bump;
uniform float time,blackout,zone;
uniform vec3 bat,tint;
uniform vec4 calls[6];
uniform vec3 glow;

// Local tangents from the derivatives of the actual displaced surface.
vec3 relief(vec3 n, vec2 st){
  vec3 p1=dFdx(P), p2=dFdy(P);
  vec2 a=dFdx(st),b=dFdy(st);
  vec3 T=cross(p2,n)*a.x+cross(n,p1)*b.x;
  vec3 B=cross(p2,n)*a.y+cross(n,p1)*b.y;
  float f=inversesqrt(max(1e-10,max(dot(T,T),dot(B,B))));
  vec3 h=texture2D(bump,st).xyz*2.-1.;
  return normalize(h.z*n+(h.x*T+h.y*B)*f*1.15);
}

void main(){
  vec3 v=cameraPosition-P;
  float depth=length(v);
  float d=distance(bat,P);
  v=normalize(v);
  // Don't let the bit of a column already passed occlude the player.
  if(P.z>bat.z+.15 && dot(v,normalize(cameraPosition-bat))>.85)discard;
  float incoming=0.,wave=0.,crest=0.;
  vec3 source=bat;
  for(int i=0;i<6;i++){
    vec4 ping=calls[i];
    if(ping.w==0.)break;
    bool strong=ping.w>0.;
    float rad=strong?48.:20.;
    float span=strong?3.7:1.85;
    float dist=length(P-ping.xyz);
    float lag=abs(ping.w)-dist/52.;
    float power=(1.-smoothstep(rad*.82,rad,dist))*smoothstep(-.034,.025,lag);
    float back=power*(1.-smoothstep(span*.19,span,lag));
    if(back>incoming){incoming=back;source=ping.xyz;}
    wave=max(wave,back*(1.-smoothstep(0.,.14,lag)));
    crest=max(crest,back*(1.-smoothstep(0.,.012,abs(lag-.037))));
  }
  float sky=info.y;
  float occlusion=info.x;
  float night=1.-blackout;
  float beacon=1.-smoothstep(0.,6.,distance(P,glow));
  float echo=incoming*night;
  float close=(1.-smoothstep(1.,4.8,d))*.48;
  float lit=max(echo,close);
  vec3 normal=normalize(N);
  vec3 n=relief(normal,ST);
  vec3 dir=normalize(source-P);
  vec3 sun=normalize(vec3(.41,.85,-.48));
  vec3 shaft=normalize(vec3(-.28,.54,-.82));
  float grain=texture2D(wall,ST).r;
  float rock=max(.044,grain*grain*1.74)*occlusion;
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float back=max(0.,dot(n,shaft));
  float reflectance=pow(max(0.,dot(n,normalize(v+shaft))),23.);
  float key=max(0.,dot(n,dir));
  float wet=pow(max(0.,dot(n,normalize(v+dir))),38.);
  float warmth=max(0.,dot(n,sun));
  float flare=pow(max(0.,dot(n,normalize(v+sun))),19.);
  vec3 cold=mix(tint,vec3(.86,.94,.99),grain*.42);
  vec3 light=cold*rock*(.15+key*.93+back*.74);
  light+=vec3(.68,.9,1.)*(reflectance*.71+wet*.29+rim*.2)*occlusion;
  vec3 color=vec3(.002,.004,.009)+light*(lit+night*.024);
  color+=vec3(.13,.77,1.)*night*(wave*(.15+key*.26)+.69*crest);
  color+=vec3(.35,.8,1.)*beacon*rock*.92;
  color+=vec3(1.,.68,.39)*sky*(rock*(.26+1.24*warmth)+.43*flare+.14*rim);
  if(info.z>.5){
    vec2 uv=P.xz*vec2(.12,.46);
    float q=texture2D(wall,uv+vec2(time*.016,time*.04)).r;
    float w=texture2D(bump,uv*.73-vec2(time*.041,.0)).g;
    float f=(.08+pow(max(0.,1.-abs(v.y)),3.));
    float ripples=pow(max(0.,q+w-.42),4.);
    color=vec3(.0,.013,.019)+f*(.16+ripples*2.)*(tint*(lit+.02)+sky*vec3(.8,.55,.36));
    color+=vec3(.08,.51,.76)*wave*night;
  }
  // Warm slits in the roof and airborne sediment scatter light at depth.
  float fissure=smoothstep(5.8,12.,P.y-bat.y)*sky;
  color+=vec3(.96,.77,.56)*fissure;
  vec3 fog=mix(tint,vec3(.98,.62,.34),max(sky*.75,zone));
  float haze=1.-exp(-depth*.032);
  color=mix(color,fog*(.035+echo*.18+sky*.25+zone*.11),haze);
  color+=tint*night*incoming*.02;
  gl_FragColor=vec4(color,1.);
}`;

export function rockShader(images) {
  const uniforms = {
    wall: { value: null },
    bump: { value: null },
    time: { value: 0 },
    zone: { value: 0 },
    blackout: { value: 0 },
    tint: { value: new Vector3() },
    bat: { value: new Vector3() },
    glow: { value: new Vector3() },
    calls: { value: Array.from({ length: 6 }, () => new Vector4(0, 0, 0, 0)) },
  };
  for (const [name, img] of [
    ['wall', images.rock],
    ['bump', images.normal],
  ]) {
    const map = new Texture(img);
    map.wrapS = map.wrapT = RepeatWrapping;
    map.anisotropy = 2;
    if (img.naturalWidth) map.needsUpdate = true;
    else img.addEventListener('load', () => (map.needsUpdate = true));
    uniforms[name].value = map;
  }
  return new ShaderMaterial({ vertexShader, fragmentShader, uniforms });
}
