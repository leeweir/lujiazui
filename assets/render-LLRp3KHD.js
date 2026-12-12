import{ac as oe,g as A,O as re,f as _,z as q,ad as H,ae as D,w as V,I as ce,E as se,af as ze,ag as Se,B as ae,K as ie,ah as We,ai as le,W as de,aj as ke,ak as Te,al as ve,R as F,l as ue,o as fe,am as Pe,an as Ae,ao as De,ap as Le,Y as Ue,aq as Ie,a3 as Ce,r as Ne,ar as _e,X as Fe}from"./three-BlQO9gkK.js";import{G as Re,M as je}from"./gltf-B9NG3w-e.js";const Ee=[[-930,11,111,6.97,1.021,0],[-751,-238,-58,4.35,1.17,1],[-1055,367,86,5.01,1.01,1],[-944,675,-127,6.1,1.1,0],[-617,850,33,5.14,1.33,1],[-342,1048,-157,5.07,1.04,0],[25,1177,18,5.59,1.485,1],[312,1244,-167,8.24,1.18,0],[691,1131,1,4.47,1.34,1],[830,1389,-173,5.15,1.248,1],[1099,1132,3,6.03,1.15,0],[-376,-643,-47,6.31,1.16,0],[-648,-442,129,5.427,1.568,1],[-74,-1039,-45,5.47,1.33,1]],Ge=[[[-344.27,271.07],[-344.75,280.16],[-342.38,291.07],[-326.33,327.32],[-315.97,348.35],[-303.5,368.74],[-283.37,396.27],[-273.92,407.02],[-269.74,411.78],[-255.28,427.28],[-235.43,446.42],[-218.46,461.44],[-214.73,464.74],[-184.18,489.67],[-146.56,515.82],[-132.04,525.88],[-118.46,536.88],[-87.6,560.57],[-76.76,568.89],[-44.51,593.41],[44.91,662.28],[58.37,672.51]],[[-395.74,268.2],[-400.35,267.57],[-412.63,269.26],[-424.46,276.89],[-465.62,305.44],[-499.01,328.61],[-507.99,334.75],[-518.24,343.73],[-590.58,404.35],[-597.63,409.7]],[[-138.72,535.08],[-152.71,524.91],[-189.93,497.9],[-229.2,465.89],[-256.08,441.42],[-272.47,424.66],[-288.01,408.33],[-303.22,387.43],[-315.56,368.91],[-329,344.02],[-351.04,296.9],[-361.35,282.07]],[[-604.34,400.16],[-598.25,394.86],[-543.46,350.86],[-524.61,335.71],[-513.85,326.85],[-504.98,321.34],[-494.59,314.62],[-452.32,287.34],[-428.29,271.73],[-420.12,266.53],[-410.57,259.11],[-400.41,249.81]],[[-358.74,49.02],[-358.43,105.01],[-359.96,172.74],[-360.03,175.67],[-360.44,194.21],[-359.38,204.73],[-356,213.28],[-351.27,223.03],[-350.17,226.59]],[[-369.02,169.34],[-368.96,153.91],[-369.02,78.26],[-368.58,48.69]]],he={boats:Ee,roads:Ge},O=`uniform float uTime, uNight;
uniform sampler2D uSky;
const vec3 disk = vec3(-.6392,.7042,.3077);
const vec3 mist = vec3(.823,.885,.953);
const vec3 dusk = vec3(.182,.253,.42);
const float PI = 3.14159265359;

float hash21(vec2 p) {
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
vec3 dome(vec3 d) {
 float h=max(0.,d.y);
 // Rotated Kloofendal environment. The source is the upper hemisphere.
 vec2 uv=vec2(.168-atan(-d.z,d.x)/(2.*PI),acos(clamp(h,0.,1.))*2./PI);
 vec3 cloud=textureLod(uSky,uv,.20).rgb;
 float haze=exp(-h*8.);
 float sun=max(0.,dot(d,disk));
 vec3 blue=mix(vec3(.116,.417,.764),mist,haze);
 vec3 c=mix(blue,cloud,.51+.40*smoothstep(.78,1.,cloud.r));
 c=mix(c,mist,exp(-h*43.));
 c+=vec3(1.,.82,.54)*(.18*pow(sun,42.)+1.6*pow(sun,3700.));
 vec3 late=mix(vec3(.027,.064,.169),dusk,exp(-h*4.1));
 late+=vec3(.352,.158,.1)*exp(-h*7.)*pow(max(0.,-.89*d.x+.45*d.z),3.);
 late+=max(0.,cloud.r-.54)*vec3(.098,.088,.125)*(1.-haze);
 return mix(c,late,uNight);
}
vec3 aerial(vec3 color,float meters){
 float r=max(0.,meters-80.);
 float fog=1.-exp(-r*(.000047+r*.000000055));
 return mix(color,mix(mist,dusk,uNight),fog);
}
`,Be=`uniform sampler2D uReflection,uWaves;
uniform mat4 uReflect;
varying vec3 vWorld;
void main(){
 vec3 v=vWorld-cameraPosition;
 float meters=length(v);
 vec3 d=v/meters;
 vec2 p=vWorld.xz;
 vec2 s=vec2(.017,.063)*uTime;
 vec2 broad=texture2D(uWaves,p*vec2(.0038,.0067)+s*.095).xy-.5;
 vec2 fine=texture2D(uWaves,p*vec2(.018,.012)-s*.32+broad*.026).yx-.5;
 vec2 crossrip=texture2D(uWaves,p.yx*vec2(.031,.066)+s*.43).yx-.5;
 vec2 rip=(broad*.55+fine*.64+crossrip*.46)*(.89+.26*sin(.11*p.y+.36*uTime+sin(p.x*.077)));
 vec4 clip=uReflect*vec4(vWorld,1.);
 vec2 coord=clip.xy/clip.w*.5+.5;
 vec2 shift=rip*vec2(.024,.074)*clamp(9./sqrt(abs(d.y*meters)+1.),.31,1.4);
 shift*=clamp(min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y))*17.,0.,1.);
 vec3 reflection=texture2D(uReflection,clamp(coord+shift,.002,.998)).rgb;
 vec3 n=normalize(vec3(rip.x*.167,1.,rip.y*.24));
 float fres=pow(1.-clamp(dot(-d,n),0.,1.),3.4);
 vec3 depth=mix(vec3(.157,.248,.246),vec3(.244,.337,.335),smoothstep(0.,.2,n.z+.115));
 vec3 color=mix(depth*mix(vec3(1.),vec3(.15,.24,.43),uNight),reflection,.215+.51*fres);
 float shine=max(dot(reflect(d,n),disk),.0);
 color+=vec3(1.,.853,.581)*(1.42*pow(shine,1930.)+.18*pow(shine,126.))*(1.-uNight);
 color+=vec3(.087,.106,.106)*rip.y;
 gl_FragColor=vec4(aerial(color,meters),1.);
}
`;function qe(){const r=[[[595,-2e3],[350,-1480],[30,-1060],[-240,-741],[-575,-442],[-930,11],[-1055,367],[-957,643],[-617,850],[-267,1062],[25,1090],[691,1131],[1099,1132],[1990,1148],[2800,1260]],[[2800,1410],[1640,1328],[830,1389],[312,1244],[-388,1124],[-1106,676],[-1169,374],[-1090,22],[-924,-260],[-721,-532],[-495,-735],[-155,-1072],[166,-1500],[433,-2e3]]].map(t=>{const o=new oe(t.map(([c,v])=>new A(c,0,-v)));return o.arcLengthDivisions=950,o}),a=new A;return he.boats.map(([t,o,c,v,l,p],n)=>{const e=[0,2,4,6,8,10,12].includes(n)?0:1,i=r[e],d=i.getLength();let h=1/0,x=0;for(let u=0;u<900;u++){const m=i.getPointAt(u/900,a),y=Math.hypot(m.x-t,m.z+o);y<h&&(h=y,x=u/900)}return{kind:p,size:l,speed:v,track:i,length:d,start:x,mean:e?5.26:6.16}})}function He(s,r,a,t){const o=a*r.mean+(r.speed-r.mean)*12*Math.sin(a/12),c=(r.start+o/r.length)%1;r.track.getPointAt(c,s.position),s.position.y=.087+.038*Math.sin(2.1*a+t);const v=r.track.getTangentAt(c);s.rotation.y=Math.atan2(-v.z,v.x),s.rotation.x=.003*Math.sin(1.72*a+t),s.scale.setScalar(r.size*Math.min(1,Math.min(c,1-c)*45))}const B=s=>({value:s});function Ve(s,r){const a=new se(new ze(15800,64,40),new D({uniforms:r,side:Se,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:O+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));a.frustumCulled=!1,a.renderOrder=3,s.add(a)}function Oe(){const r=new Uint8Array(262144);for(let t=0;t<256;t++)for(let o=0;o<256;o++){let c=o*2*Math.PI/256,v=t*2*Math.PI/256,l=0,p=0;for(let e=1;e<=26;e++){const i=Math.round(Math.cos(e*7.11)*e),d=Math.round(Math.sin(e*4.21)*e),h=Math.cos(i*c+d*v+e*3.2)/e;l+=i*h,p+=d*h}const n=(t*256+o)*4;r[n]=Math.max(0,Math.min(255,128+l*18)),r[n+1]=Math.max(0,Math.min(255,128+p*18)),r[n+3]=255}const a=new ve(r,256,256);return a.wrapS=a.wrapT=F,a.generateMipmaps=!0,a.minFilter=ue,a.magFilter=fe,a.needsUpdate=!0,a}function Ye(s,r){const a=new le(2,2),t=new de,o=new _,c=new A,v=new D({uniforms:{...r,uReflection:B(a.texture),uReflect:B(o),uWaves:B(Oe())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:O+Be}),l=new se(new ke(48e3,48e3),v);l.rotation.x=-Math.PI/2,l.renderOrder=1,s.add(l);function p(n,e){e.updateMatrixWorld(),e.getWorldDirection(c),t.position.copy(e.position),t.position.y*=-1,c.y*=-1,c.add(t.position),t.up.set(0,1,0).applyQuaternion(e.quaternion),t.up.y*=-1,t.lookAt(c),t.projectionMatrix.copy(e.projectionMatrix),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.visible=!1,r.uMirror.value=!0,n.setRenderTarget(a),n.render(s,t),n.setRenderTarget(null),r.uMirror.value=!1,l.visible=!0}return{reflect:p,resize:(n,e)=>a.setSize(n,e),plane:l}}function Xe(s,r){const a=new re,t=[],o=new _;function c(n,e,i){const d=r[n];d.updateMatrix();const h=new ce(d.geometry,d.material,e.length);h.frustumCulled=!1,h.instanceMatrix.setUsage(Te),s.add(h),t.push(x=>{for(let u=0;u<e.length;u++)a.rotation.set(0,0,0,"YXZ"),a.scale.setScalar(1),i(a,e[u],x,u),a.updateMatrix(),h.setMatrixAt(u,o.multiplyMatrices(a.matrix,d.matrix));h.instanceMatrix.needsUpdate=!0})}const v=qe();for(let n=0;n<2;n++)c(n?"Barge":"Ferry",v.filter(e=>e.kind===n),He);const p=he.roads.map(n=>new oe(n.map(([e,i])=>new A(e,4.235,-i)))).flatMap((n,e)=>{const i=n.getLength(),d=Math.max(1,Math.floor(i/49));return Array.from({length:d},(h,x)=>({path:n,offset:x/d,length:i,speed:8+e*.594}))});for(let n=0;n<8;n++)c("Auto"+n,p.filter((e,i)=>i%8===n),(e,i,d)=>{const h=(i.offset+d*i.speed/i.length)%1,x=i.path.getTangentAt(h);i.path.getPointAt(h,e.position),e.rotation.y=Math.atan2(-x.z,x.x),e.scale.setScalar(Math.min(1,h*45,(1-h)*45))});for(let n=0;n<5;n++)c("Walk"+n,Array.from({length:23},(e,i)=>i*5+n),(e,i,d)=>{const h=54.93+7.21*(i*.754877%1),x=h<58.6?1:-1,u=i*2.39996+x*d*(.86+.61*(i*.414%1))/h;e.position.set(-374.05+h*Math.cos(u),10.645+.018*Math.sin(10*d+i),-238.13-h*Math.sin(u)),e.rotation.y=u+x*Math.PI/2,e.scale.setScalar(.92+.153*(i*.372%1))});return n=>{for(const e of t)e(n)}}function Je(s,r,a,t){const o=new DataView(a),c=o.byteLength/6,v=new Float32Array(c*3),l=new Float32Array(c*2);for(let u=0;u<c;u++){const m=6*u;v[u*3]=o.getUint16(m,!0)/32-1e3,v[u*3+1]=o.getUint8(m+4)/10,v[u*3+2]=1e3-o.getUint16(m+2,!0)/32,l[u*2]=(o.getUint8(m+5)&31)*.109,l[u*2+1]=(o.getUint8(m+5)>>5)/4}const p=new q;p.setAttribute("position",new ae(v,3)),p.setAttribute("leafSize",new ae(l,2));const n=new ie(p,new D({uniforms:r,vertexShader:`
   attribute vec2 leafSize;
   varying vec3 tint;
   uniform float uHeight,uNight;
   uniform bool uMirror;
   void main(){
    vec4 p=viewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    float w=leafSize.x*.51*uHeight*projectionMatrix[1][1]/max(.5,-p.z);
    gl_PointSize=clamp(w*(uMirror?.52:1.),1.,48.);
    vec3 color=mix(vec3(.16,.30,.109),vec3(.49,.604,.214),leafSize.y);
    tint=color*(.53+.50*smoothstep(4.,17.,position.y))*(1.-.844*uNight);
    if(w<.49||-p.z>1800.) gl_Position=vec4(3.,3.,3.,1.);
   }`,fragmentShader:`varying vec3 tint;
    void main(){
      vec2 p=gl_PointCoord-.5;
      if(dot(p,p)>.225)discard;
      gl_FragColor=vec4(tint*(1.08-p.y*.55),1.);
    }`}));s.add(n);const e=Array.from(new Float32Array(t)),i=new q,d=[];for(let u=0;u<e.length/3;u++)d.push(0);function h(u,m,y,W){e.push(u,m,y),d.push(W)}for(const[u,m,y]of[[-451.5,472,-431.5],[120,636,269],[289,496,158],[108,424,83]])h(u,m,y,2);for(const[u,m]of[[100.5,25.65],[277,23.12],[351.8,8.62]])for(const y of[-1,1])for(let W=0;W<64;W++){const L=W/32*Math.PI;h(-451.5+Math.cos(L)*m,u+y*m*.26,-431.5+Math.sin(L)*m,1)}i.setAttribute("position",new H(e,3)),i.setAttribute("kind",new H(d,1));const x=new ie(i,new D({uniforms:r,transparent:!0,depthWrite:!1,blending:We,vertexShader:`attribute float kind;
   uniform float uNight,uTime,uHeight;
   uniform bool uMirror;
   varying vec3 tint;
   void main(){
     vec4 p=viewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     if(uNight<.001)gl_Position=vec4(3.,3.,3.,1.);
     float scale=uHeight*projectionMatrix[1][1]/max(.1,-p.z);
     gl_PointSize=clamp((kind>1.5?14.:(kind>.5?3.1:5.4))*scale*(uMirror?.53:1.),2.5,32.);
     tint=kind>.5?(kind>1.5?vec3(1.,.09,.04)*(.6+.42*sin(uTime*2.4+position.z)):vec3(.39,.208,.36)):vec3(1.,.653,.25);
     tint*=uNight*smoothstep(.0,.6,scale);
   }`,fragmentShader:`varying vec3 tint;void main(){
     float r=length(gl_PointCoord-.5);
     if(r>.49)discard;
     gl_FragColor=vec4(tint*(exp(-r*8.)+.92*exp(-r*27.)),1.);
   }`}));s.add(x)}function Ke(s,r){const a=new q,t=[],o=[[-.32,.012],[-.132,.066],[.06,.084],[.176,.047],[.238,.053],[.277,.026],[.36,.002]];function c(n,e){const[i,d]=o[n];return[i,Math.sin(e*Math.PI/4)*d,Math.cos(e*Math.PI/4)*d]}for(let n=1;n<o.length;n++)for(let e=0;e<8;e++)t.push(...c(n-1,e),...c(n,e),...c(n,e+1),...c(n-1,e),...c(n,e+1),...c(n-1,e+1));for(const n of[-1,1]){const e=[[-.156,.09,0],[-.048,.137,.344],[-.098,.052,.52],[-.219,-.205,.707]],i=(d,h)=>[e[d][h],.023,n*e[d][2]];for(let d=1;d<4;d++)t.push(...i(d-1,0),...i(d-1,1),...i(d,0),...i(d,1),...i(d,0),...i(d-1,1))}a.setAttribute("position",new H(t,3));const v=new D({uniforms:r,side:V,vertexShader:`
    uniform float uTime;varying float shade;
    void main(){
      vec3 v=position;
      float j=float(gl_InstanceID);
      float t=uTime*1.48+j,theta=uTime*(13.6+.61*j)+j*2.86;
      float glide=1.-.97*pow(.5+.5*sin(t),2.);
      float a=.22+sin(theta)*glide*.74;
      float b=a-.32+.49*sin(theta-1.437)*glide;
      float l=abs(v.z),u=min(l,.344),w=max(l-.344,0.);
      v.y+=u*sin(a)+w*sin(b);
      v.z=sign(v.z)*(u*cos(a)+w*cos(b));
      shade=l>.353?.18:.61-.18*sign(v.z)*sin(a);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(v,1.);
    }`,fragmentShader:`varying float shade;uniform float uNight;void main(){
      gl_FragColor=vec4(vec3(.74,.79,.85)*shade*(1.-.88*uNight),1.);
    }`}),l=new ce(a,v,5);l.frustumCulled=!1,s.add(l);const p=new re;return n=>{for(let e=0;e<5;e++){const i=n*.081-e*.058-.172,d=56+e*4.9;p.position.set(-1128-d*Math.cos(i),53+e*.98+1.46*Math.cos(i*3+e)+.067*Math.sin(14*n+e),48+143*Math.sin(i)),p.rotation.set(.18*Math.cos(i*3),Math.atan2(-143*Math.cos(i),d*Math.sin(i)),.04,"YXZ"),p.updateMatrix(),l.setMatrixAt(e,p.matrix)}l.instanceMatrix.needsUpdate=!0}}const Ze=`attribute vec4 _surface;
varying vec3 vWorld, vNorm, vAlbedo;
varying vec4 vSurface;
varying vec2 vUv;
varying vec4 vShadow;
uniform mat4 uSunMatrix;
void main(){
 mat4 world=modelMatrix;
 #ifdef USE_INSTANCING
 world=world*instanceMatrix;
 #endif
 // Normal data was stored in object space before per-axis GLB quantization.
 mat3 rot=mat3(normalize(world[0].xyz),normalize(world[1].xyz),normalize(world[2].xyz));
 vWorld=(world*vec4(position,1.)).xyz;
 vNorm=rot*normal;
 vAlbedo=pow(max(color.rgb,vec3(.001)),vec3(.454545));
 vSurface=_surface;
 vUv=uv*vec2(22.,5.)-vec2(1.,4.);
 vShadow=uSunMatrix*vec4(vWorld,1.);
 gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,Qe=`uniform bool uMirror;
uniform sampler2D uDepth, uPalette, uLand, uWood, uStone, uEnv;
uniform highp sampler2DArray uPanels;
uniform float uTexel;
varying vec3 vWorld, vNorm, vAlbedo;
varying vec4 vSurface;
varying vec2 vUv;
varying vec4 vShadow;
float occlusion(float incidence) {
 vec3 p=vShadow.xyz*.5+.5;
 if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
 float bias=(1.48-.93*incidence)*uTexel;
 vec2 uv=p.xy/uTexel-.5;
 vec2 f=fract(uv);uv=(floor(uv)+.5)*uTexel;
 float z=p.z-bias;
 return mix(
 mix(step(z,texture2D(uDepth,uv).r),step(z,texture2D(uDepth,uv+vec2(uTexel,0.)).r),f.x),
 mix(step(z,texture2D(uDepth,uv+vec2(0.,uTexel)).r),step(z,texture2D(uDepth,uv+vec2(uTexel)).r),f.x),f.y);
}
vec3 cityReflection(vec3 r, float y) {
 vec2 uv=vec2(atan(r.z,r.x)/(2.*PI)+.5, .5-asin(clamp(r.y,-1.,1.))/PI);
 vec3 env=texture2D(uEnv,uv).rgb;
 vec3 clouds=dome(r);
 float h=smoothstep(-.18,.17,r.y+.00035*y-.074);
 return mix(env*mix(vec3(.99,1.04,1.08),vec3(.21,.29,.55),uNight),clouds,h);
}
void main(){
 if(uMirror && vWorld.y<-.07)discard;
 vec3 ray=vWorld-cameraPosition;
 float meters=length(ray);
 vec3 d=ray/meters;
 vec3 n=normalize(vNorm);
 if(dot(d,n)>0.) n=-n;
 int id=int(floor(vSurface.x+.5));
 vec4 spec=texelFetch(uPalette,ivec2(id,0),0);
 vec3 trim=texelFetch(uPalette,ivec2(id,1),0).rgb;
 float occ=vSurface.y/255.;
 float gloss=spec.g;
 float incidence=max(dot(n,disk),0.);
 float az=dot(n,vec3(-.38,.67,-.38));
 float sun=occlusion(incidence);
 float ao=.50+.50*sqrt(occ);
 vec3 albedo=vAlbedo;
 float diffuse=.64+.15*n.y+.057*az+.54*incidence*sun;
 vec3 lit=diffuse*mix(vec3(.866,.952,1.061),vec3(1.04,1.,.947),sun*incidence);
 vec3 r=reflect(d,n);
 float ndv=clamp(dot(n,-d),0.,1.);
 float edge=pow(1.-ndv,3.);
 float shine=max(dot(r,disk),0.);
 vec3 c;
 vec3 night=vec3(0.);
 if(id<28){
   float layer=floor(spec.r*255.+.5);
   vec3 pane=texture(uPanels,vec3(vUv,layer)).rgb;
   float mask=min(1.,pane.g*1.32);
   vec3 base=mix(trim,albedo,mask);
   float tone=pow(1.64*pane.r,.78);
   vec3 env=cityReflection(normalize(r+vec3(.011*(pane.r-.52),.042*(pane.r-.56),.011*(pane.r-.55))),vWorld.y);
   float metal=gloss*mask;
   
   float amount=clamp(metal*(.53+.27*edge)+edge*.23,0.,.77);
   if(id==9 || id==11) amount*=.51;
   vec3 tint=mix(vec3(1.),normalize(base+.09)*1.59,.43);
   c=mix(base*lit,env*tint*(.76+.32*sun+.15*edge),amount)*tone;
   c+=metal*vec3(.96,.95,.88)*sun*(pow(shine,92.)*.41+pow(shine,885.)*1.35);
   if(id==9)c+=vec3(.235,.024,.08)*(.45+.55*sun);
   else if(id<21&&id!=8)c+=vec3(.035,.057,.072)*mask*(.56+.44*sun);
   c+=pane.b*.21*vec3(1.,.89,.77);
   vec2 unitUV=vUv*32.;
   vec2 cell=floor(unitUV);
   float isLit=hash21(cell+float(id)*34.87);
   float nearLod=1.-smoothstep(.5,3.5,max(length(dFdx(unitUV)),length(dFdy(unitUV))));
   float occupancy=mix(.16,smoothstep(.61,.91,isLit),nearLod);
   vec3 lamps=mix(vec3(.51,.83,1.),vec3(1.,.739,.383),step(.25,hash21(.81*cell)));
   night=(base*vec3(.162,.232,.394)+env*.235)*tone;
   night+=lamps*occupancy*mask*mask*(.61+.49*pane.r);
   if(id==9)night=vec3(1.,.116,.495)*(.65+tone*.45+.31*edge);
   if(id==1||id==2||id==3) night+=vec3(.05,.26,.46)*smoothstep(490.,600.,vWorld.y);
   if(id==6 || id==7)night+=vec3(.06,.18,.29)*smoothstep(403.,500.,vWorld.y);
   if(id==11)night+=vec3(.4,.19,.04)*tone;
   if((id>=1&&id<=7)&&vWorld.y>350.)night+=vec3(.07,.18,.23)*pow(max(n.y,0.)+.18,2.)+edge*vec3(.08,.12,.18);
 }else if(vSurface.z>.5){
   vec3 p=vWorld-vec3(96.,301.94,243.);
   vec3 axis=abs(n);
   vec2 map=axis.y>.6?p.xz:vec2(axis.x>axis.z?p.z:p.x,-p.y*.4);
   if(id==77)albedo*=texture2D(uWood,map*.75).rgb*.97+.27;
   if(id==78)albedo*=texture2D(uStone,map*.59).rgb*.84+.29;
   float windowLight=dot(n,vec3(-.631,.0,-.776))*.38+.68;
   float lamp=max(dot(n,normalize(vec3(-1.7,3.,-2.1)-p)),0.);
   vec3 fill=vec3(.97,.86,.74)*(.45+lamp*.36)+vec3(.74,.9,1.)*windowLight*.52;
   c=albedo*fill+vec3(1.,.79,.57)*(.17+.79*gloss)*pow(max(dot(r,normalize(vec3(-1.8,2.71,-2.22)-p)),0.),27.);
   c+=vec3(.99,.83,.67)*pow(max(0.,dot(r,vec3(-.63,.11,-.766))),8.)*(.10+.41*gloss+edge*.28);
   c*=.46+.59*occ;
   if(id==81)c=vec3(1.5,1.27,.89);
   night=c*vec3(.94,.82,.72);
 }else{
   if(id==48)albedo=texture2D(uLand,.5+vWorld.xz/12000.).rgb;
   bool leaf=id>=62&&id<=66;
   if(leaf||id==48||id==44||id==52||id==40){
     float grain=hash21(floor((vWorld.xz+vWorld.y*.86)*(leaf?1.6:.56)));
     albedo*=mix(.93,1.08,grain);
     if(leaf)albedo*=vec3(1.,1.10,.98)*(.93+.13*n.y);
   }
   c=albedo*lit;
   c+=gloss*(edge*.15+sun*(pow(shine,48.)*.47+pow(shine,275.)*.73));
   night=c*vec3(.185,.28,.432)+vec3(.012,.024,.04);
   if(id==29||id==32||id==28||id==31)night+=albedo*vec3(.11,.21,.32);
   if(id==37||id==54||id==70)night+=albedo*vec3(.87,.63,.32);
   if(abs(vWorld.x+452.)<31.&&abs(vWorld.z+431.)<31.&&vWorld.y>65.){
      if(id==30||id==41)night+=vec3(.42,.04,.22);
      if(id==44||id==33||id==45)night+=vec3(.25,.27,.45);
   }
   if(id==38&&vWorld.y>70.)night+=vec3(.81,.023,.056);
   if(id==52)night+=vec3(.126,.058,.0);
   if(id==68||id==74||id==75)c*=.83+.23*hash21(floor(vWorld.xz*3.+uTime*.96));
 }
 c=mix(c,night,uNight)*ao;
 gl_FragColor=vec4(aerial(c,meters),1.);
}
`,C=[["ballglass",6,"247285","43586a",.707,.15],["ST",8,"628695","627987",.72,.123],["STbelt",9,"344b57","5a6d78",.63,.245],["STcap",2,"648795","5f7e8d",.75,.108],["JM",1,"365669","7d898d",.62,.146],["JMside",3,"334f5e","888e91",.51,.18],["SWfront",2,"47738c","607788",.77,.104],["SWside",0,"336180","446780",.71,.11],["opglass",8,"142b42","38454c",.79,.115],["ruby",6,"cc2657","7a5362",.56,.151],["IFC",2,"618ca0","638594",.68,.123],["aurora",0,"c7994a","b08536",.81,.117],["blue",1,"2b5471","436780",.63,.13],["hotel",3,"426077","ddd4bd",.67,.183],["ice",8,"77a0a8","7394a1",.58,.14],["podium",3,"293e4b","a29c94",.55,.21],["office",0,"36526b","576771",.62,.16],["silica",2,"738694","88979a",.65,.14],["smoke",1,"424946","817b72",.52,.181],["grid",3,"405265","9d9f9b",.6,.172],["steelglass",1,"3a5e64","7a8481",.53,.188],["sand",4,"354e5b","c7b69a",.37,.213],["masonry",4,"314452","a79886",.38,.202],["res",5,"445563","c9c8bd",.32,.24],["apartment",5,"2c4858","a1998f",.37,.25],["brick",4,"304953","8f5440",.3,.215],["whitewall",4,"3e5055","deded5",.34,.234],["store",1,"2a4750","8f8b89",.55,.21],["silk",-1,"c6c7c6","c6c7c6",.34,.27],["trim",-1,"bfc5c9","bfc5c9",.56,.25],["rib",-1,"637784","637784",.51,.31],["alloy",-1,"a4b0b5","a4b0b5",.62,.31],["lip",-1,"e2e4e0","e2e4e0",.44,.246],["stainless",-1,"838d91","838d91",.68,.29],["silver",-1,"bfbdb2","bfbdb2",.52,.336],["alum",-1,"d4d0c8","d4d0c8",.47,.39],["seam",-1,"203f50","203f50",.42,.24],["white",-1,"f3f2e9","f3f2e9",.05,.32],["red",-1,"b8202c","b8202c",.22,.317],["brass",-1,"c9954a","c9954a",.71,.28],["roof",-1,"807d7a","807d7a",.024,.65],["steel",-1,"595f63","595f63",.55,.43],["charcoal",-1,"192638","192638",.26,.31],["lite",-1,"c7c4bd","c7c4bd",.13,.59],["concrete",-1,"a5a196","a5a196",.08,.65],["dust",-1,"938b83","938b83",.02,.75],["cap",-1,"827e78","827e78",.18,.59],["clay",-1,"a25e43","a25e43",.03,.72],["land",-1,"615f54","615f54",.005,.76],["wall",-1,"787368","787368",.02,.72],["river",-1,"42534e","42534e",0,.081],["grass",-1,"597a36","597a36",.014,.84],["road",-1,"414448","414448",.04,.57],["walk",-1,"afa597","afa597",.026,.57],["paint",-1,"ded5bd","ded5bd",.07,.52],["kerb",-1,"a8a193","a8a193",.02,.74],["black",-1,"181d22","181d22",.36,.29],["cab",-1,"4aaab8","4aaab8",.36,.246],["smokeCar",-1,"476876","476876",.53,.24],["auto",-1,"153345","153345",.71,.146],["fleet",-1,"d1bb73","d1bb73",.23,.26],["treebark",-1,"4b4032","4b4032",0,.79],["pine",-1,"264521","264521",.02,.72],["leaf",-1,"4d7227","4d7227",.025,.57],["plant",-1,"315b28","315b28",.01,.62],["summer",-1,"668234","668234",.025,.56],["willow",-1,"577836","577836",.015,.63],["stone",-1,"dbdcd6","dbdcd6",.15,.45],["foam",-1,"c5d7d5","c5d7d5",0,.5],["navy",-1,"152f47","152f47",.28,.27],["signal",-1,"ef5420","ef5420",.17,.32],["wood",-1,"926840","926840",.06,.58],["deck",-1,"bc9872","bc9872",.08,.51],["shade",-1,"496068","496068",0,.5],["spray",-1,"aabdbe","aabdbe",0,.5],["swell",-1,"899b9d","899b9d",0,.5],["sole",-1,"303743","303743",0,.5],["胡桃木",-1,"824427","824427",.05,.238],["暖白石",-1,"e8dfce","e8dfce",.039,.205],["黑钛",-1,"27272a","27272a",.711,.275],["拉丝黄铜",-1,"cf9758","cf9758",.8,.22],["香槟色",-1,"f1d59d","f1d59d",.13,.35],["窗纱",-1,"ded3c1","ded3c1",0,.69],["绒毯",-1,"b4aa9d","b4aa9d",0,.85],["蜜蜡皮革",-1,"ae5930","ae5930",0,.32],["滚边",-1,"e3b382","e3b382",0,.42],["软包",-1,"e2d5b8","e2d5b8",0,.84],["茶杯",-1,"f4f3e7","f4f3e7",0,.106],["美式",-1,"442113","442113",0,.084],["湖蓝",-1,"216272","216272",.18,.215],["宣纸",-1,"ece9df","ece9df",0,.47],["书封",-1,"c24d29","c24d29",0,.49]],b=s=>({value:s}),N=matchMedia("(pointer:coarse)").matches||innerWidth<780;function $e(){const s=new Uint8Array(C.length*8);C.forEach(([,a,,t,o,c],v)=>{s.set([Math.max(0,a),o*255,c*255,255],4*v),s.set([0,2,4].map(l=>parseInt(t.slice(l,l+2),16)),4*(v+C.length))});const r=new ve(s,C.length,2);return r.needsUpdate=!0,r}function pe(s){const r=document.createElement("canvas");r.width=s.width,r.height=s.height;const a=r.getContext("2d",{willReadFrequently:!0});return a.drawImage(s,0,0),s.close(),{cv:r,ctx:a}}function et(s){const{cv:r,ctx:a}=pe(s),t=r.width,o=new Uint16Array(t*t);for(let c=0;c<t;c+=128){const v=a.getImageData(0,c,t,128).data;for(let l=0;l<v.length;l+=4)o[c*t+l/4]=v[l]*256+v[l+1]}return r.width=r.height=1,(c,v)=>o[Math.floor(v+t/2)*t+Math.floor(c+t/2)]*.1}function tt(s){const{cv:r,ctx:a}=pe(s),t=r.width/5,o=r.height/2,c=new Uint8Array(t*o*4*10);for(let l=0;l<10;l++)c.set(a.getImageData(l%5*t,Math.floor(l/5)*o,t,o).data,l*t*o*4);r.width=r.height=1;const v=new _e(c,t,o,10);return v.wrapS=v.wrapT=F,v.generateMipmaps=!0,v.magFilter=fe,v.minFilter=ue,v.anisotropy=4,v.needsUpdate=!0,v}async function it(s,r){const a=new Pe({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=new Ae,o=new de(45,1,1.25,24e3);a.setClearColor(12440806);const c=new Re().setMeshoptDecoder(je);let v=0;async function l(f){const g=await fetch("./world/"+f);if(!g.ok)throw Error(f+" "+g.status);const w=await g.arrayBuffer();return v+=w.byteLength,r(Math.min(.91,v/278e5)),w}async function p(f){return createImageBitmap(new Blob([await l(f)],{type:f.endsWith("png")?"image/png":"image/webp"}),{colorSpaceConversion:"none"})}async function n(f){const g=new Ce(await p(f+".webp"));return g.flipY=!1,g.wrapS=F,g.wrapT=f==="sky"||f==="env"?Ne:F,g.needsUpdate=!0,g}const[e,i,d,h,x,u,m,y,W,...L]=await Promise.all([...["sky","land","wood","stone","env"].map(n),p("panels.webp").then(tt),p("height.png").then(et),l("leaves.bin"),l("lamps.bin"),...["towers","downtown","horizon","embankment","lounge","river"].map(async f=>(await c.parseAsync(await l(f+".glb"),"")).scene)]),U=Math.min(a.capabilities.maxTextureSize,N?2048:4096),Y=new De(U,U,Le),me=new le(U,U,{depthTexture:Y}),k=new Ue(-1300,1300,1300,-1300,1,4400),X=new A(-80,134,-70);k.position.copy(X).addScaledVector(new A(-.6392,.7042,.3077),2200),k.lookAt(X),k.updateMatrixWorld();const ge=new _().multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),z={uHeight:b(900),uSky:b(e),uLand:b(i),uWood:b(d),uStone:b(h),uEnv:b(x),uPalette:b($e()),uPanels:b(u),uNight:b(0),uTime:b(0),uMirror:b(!1),uDepth:b(Y),uSunMatrix:b(ge),uTexel:b(1/U)},xe=new D({uniforms:z,vertexShader:Ze,fragmentShader:O+Qe,side:V,vertexColors:!0}),M={};L.forEach((f,g)=>{f.traverse(w=>{if(w.isMesh){if(!w.geometry.getAttribute("_surface"))throw Error("Material table missing");w.material.dispose(),w.material=xe,M[w.name]=w}}),g!==L.length-1&&t.add(f)}),M.Lounge.visible=!1;const J=new Ie({side:V});t.overrideMaterial=J,a.setRenderTarget(me),a.render(t,k),a.setRenderTarget(null),t.overrideMaterial=null,J.dispose();const we=Xe(t,M),be=Ke(t,z);Ve(t,z),Je(t,z,y,W);const K=Ye(t,z),Z=matchMedia("(prefers-reduced-motion: reduce)");let I=1,R=!0,Q=!1;function j(){const f=s.clientWidth||innerWidth,g=s.clientHeight||innerHeight,T=Math.min(devicePixelRatio,Math.sqrt((N?112e4:285e4)/(f*g)),N?2:1.65)*I,P=Math.max(2,Math.round(f*T)),S=Math.max(2,Math.round(g*T));a.setSize(P,S,!1),z.uHeight.value=S,o.aspect=f/g,o.updateProjectionMatrix(),K.resize(Math.ceil(P*.52),Math.ceil(S*.52)),R=!0}j();const $=new _;let ee=-100,te=0,E=0;function ye(f,g=!1){const w=Z.matches?0:f;z.uTime.value=w;const T=Q?1:0,P=z.uNight.value;z.uNight.value=Z.matches?T:Fe.clamp(T,P-1.45*(f-E),P+1.45*(f-E)),E=f,we(w),be(w);const S=o.userData.inside;M.Shanghai.visible=!S,M.Lounge.visible=!!S,o.updateMatrixWorld();const Me=!o.matrixWorld.equals($)||te!==o.fov;if(g||R||Me||f-ee>(N?.38:.18)||P!==T){const ne=["Lounge","Trunks","Groves","Green","Outer","Outline","Roads"];for(const G of ne)M[G].visible=!1;M.Shanghai.visible=!0,K.reflect(a,o);for(const G of ne)M[G].visible=!0;M.Lounge.visible=!!S,M.Shanghai.visible=!S,ee=f,R=!1}a.render(t,o),$.copy(o.matrixWorld),te=o.fov}if(r(.955),await a.compileAsync(t,o),a.getContext().isContextLost())throw Error("WebGL context lost");return{camera:o,resize:j,heightAt:m,draw:ye,setNight(f){Q=f},setScale(f){f!==I&&(I=f,j())},stats:()=>({...a.info.render,width:s.width,height:s.height,scale:I})}}export{it as createView};
