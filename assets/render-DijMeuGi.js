import{h as y0,ac as Pe,B as st,ad as E0,V as a1,ae as O0,E as bt,Y as Te,af as te,ag as De,ah as Ie,U as ee,x as J0,I as wt,ai as It,O as Lt,C as Gt,X as dt,g as et,K as Ke,aj as Qe,ak as to,al as ke,am as Je,an as We,ao as eo,ap as t1,aq as oo,ar as no,as as L1,at as oe,au as N1,ab as U1,i as so,c as Wt,av as _1,aw as Ye,ax as F1,ay as c1,az as ao,aA as co,W as q1,R as Ae,m as B1,p as R1,aB as ro,w as ae,aC as io,S as lo,Q as fo,aD as E1,e as uo,aE as ho,aF as vo,D as po,a3 as xo,s as mo,aG as go}from"./three-BSM92JV7.js";import{m as yo,G as bo,M as wo}from"./gltf-BQZDyvvK.js";import"./index-BqqLpjgr.js";const Mo=[[-930,11,111,6.97,1.021,0],[-751,-238,-58,4.35,1.17,1],[-1055,367,86,5.01,1.01,1],[-944,675,-127,6.1,1.1,0],[-617,850,33,5.14,1.33,1],[-342,1048,-157,5.07,1.04,0],[25,1177,18,5.59,1.485,1],[312,1244,-167,8.24,1.18,0],[691,1131,1,4.47,1.34,1],[830,1389,-173,5.15,1.248,1],[1099,1132,3,6.03,1.15,0],[-376,-643,-47,6.31,1.16,0],[-648,-442,129,5.427,1.568,1],[-74,-1039,-45,5.47,1.33,1]],zo=[[[-344.27,271.07],[-344.75,280.16],[-342.38,291.07],[-326.33,327.32],[-315.97,348.35],[-303.5,368.74],[-283.37,396.27],[-273.92,407.02],[-269.74,411.78],[-255.28,427.28],[-235.43,446.42],[-218.46,461.44],[-214.73,464.74],[-184.18,489.67],[-146.56,515.82],[-132.04,525.88],[-118.46,536.88],[-87.6,560.57],[-76.76,568.89],[-44.51,593.41],[44.91,662.28],[58.37,672.51]],[[-395.74,268.2],[-400.35,267.57],[-412.63,269.26],[-424.46,276.89],[-465.62,305.44],[-499.01,328.61],[-507.99,334.75],[-518.24,343.73],[-590.58,404.35],[-597.63,409.7]],[[-138.72,535.08],[-152.71,524.91],[-189.93,497.9],[-229.2,465.89],[-256.08,441.42],[-272.47,424.66],[-288.01,408.33],[-303.22,387.43],[-315.56,368.91],[-329,344.02],[-351.04,296.9],[-361.35,282.07]],[[-604.34,400.16],[-598.25,394.86],[-543.46,350.86],[-524.61,335.71],[-513.85,326.85],[-504.98,321.34],[-494.59,314.62],[-452.32,287.34],[-428.29,271.73],[-420.12,266.53],[-410.57,259.11],[-400.41,249.81]],[[-358.74,49.02],[-358.43,105.01],[-359.96,172.74],[-360.03,175.67],[-360.44,194.21],[-359.38,204.73],[-356,213.28],[-351.27,223.03],[-350.17,226.59]],[[-369.02,169.34],[-368.96,153.91],[-369.02,78.26],[-368.58,48.69]]],e1={boats:Mo,roads:zo},Jt={actor:72,radius:59.29,speed:1.36,mark:10.45,seed:4*31.26};function r1(n,o,d){return new y0(-374.05+d*Math.cos(n),10.613+o,-238.13-d*Math.sin(n))}function ko(n){const{radius:o,speed:d,mark:s,seed:e}=Jt,t=.66+(s-d*n)/o,i=o+.084*Math.sin(e+n*.63)+.029*Math.sin(e*9+n*.3),f=2.32+.53*Math.sin(.55*n),h=r1(t-f/o,1.47,58.53+.06*Math.sin(.49*n)),r=r1(t,1.388+.026*Math.cos(.55*n),i-.103);return{eye:h,target:r,mm:51+2*Math.sin(.41*n),near:.14}}const Ao=`// Short portrait lens. Measure focus in view-space metres and reject
// taps in front of the plane, preventing highlights bleeding into hair.
varying vec2 vUv;
uniform sampler2D src,zBuffer;
uniform vec2 stepUV,range;
uniform float focus;
float dist(vec2 p){
  return range.x/(1.-texture2D(zBuffer,p).r*(1.-range.x/range.y));
}
void main(){
  vec3 base=texture2D(src,vUv).rgb;
  float z=dist(vUv);
  float aperture=clamp(2.8/focus,.22,1.2);
  float blur=smoothstep(1.13,2.78,z/focus);
  float radius=blur*aperture*.0048;
  if(radius<.38*stepUV.y){gl_FragColor=vec4(base,1.);return;}
  vec3 sum=base*base;
  float weight=1.;
  const float count=24.;
  for(float i=0.;i<count;i+=1.){
    float a=i*2.399963;
    vec2 p=vUv+vec2(cos(a)*stepUV.x/stepUV.y,sin(a))*sqrt((i+.5)/count)*radius;
    vec3 c=texture2D(src,p).rgb;
    float w=smoothstep(1.08,1.31,dist(p)/focus);
    w*=1.+1.8*smoothstep(.6,1.,dot(c,vec3(.25,.65,.1)));
    sum+=c*c*w;
    weight+=w;
  }
  gl_FragColor=vec4(sqrt(sum/weight),1.);
}
`,So=`varying vec2 vUv;
uniform sampler2D src,zBuffer;
uniform vec2 stepUV,range;
uniform float stroke;
vec3 readPaint(vec2 q){return texture2D(src,q).rgb;}
float lightness(vec3 c){return dot(c,vec3(.28,.61,.11));}
float depthAt(vec2 q){
  return range.x/(1.-texture2D(zBuffer,q).x*(1.-range.x/range.y));
}
void main(){
  vec2 uv=vUv;
  vec2 x=vec2(stepUV.x*stroke,0.), y=vec2(0.,stepUV.y*stroke);
  float z=depthAt(uv);
  vec4 z4=vec4(depthAt(uv+x),depthAt(uv-x),depthAt(uv+y),depthAt(uv-y));
  // Compare the two slopes across a pixel instead of the gradient alone.
  // A grazing plane has a strong slope, but no silhouette.
  vec4 diff=(z4-z)/max(z,1.);
  vec2 gap=abs(diff.xz+diff.yw);
  float outline=smoothstep(.014,.07,max(gap.x,gap.y));
  float high=max(max(diff.x,diff.y),max(diff.z,diff.w));
  float near=1.-smoothstep(28.,155.,z);
  float root=1.-smoothstep(300.,2900.,min(z,min(min(z4.x,z4.y),min(z4.z,z4.w))));
  vec3 a=readPaint(uv-x),b=readPaint(uv+x),c=readPaint(uv-y),d=readPaint(uv+y);
  vec3 base=readPaint(uv), avg=(a+b+c+d)*.25;
  vec3 smoothColor=mix(base,avg,.28*(1.-smoothstep(.05,.19,length(base-avg))));
  vec3 gx=b-a,gy=d-c;
  float contrast=sqrt(dot(gx,gx)+dot(gy,gy));
  float l=lightness(smoothColor);
  float ink=outline*mix(.13,.63,smoothstep(.01,.10,high))*(.46+.47*root+.12*near);
  float thin=smoothstep(.24,.74,contrast)*smoothstep(.0,.12,lightness(avg)-l);
  ink=max(ink,thin*(.15+.28*near));
  // A little chromatic bounce in the shadows and a wash of golden light on
  // paper-white surfaces. The sky and its brushwork already have their grade.
  float sky=step(range.y*.96,z);
  vec3 color=mix(vec3(l),smoothColor,1.17);
  color=color*vec3(1.03,1.04,1.032)+vec3(.015,.02,.054);
  color+=vec3(.048,.009,-.05)*smoothstep(.52,.96,l);
  color=mix(color,smoothColor,sky);
  vec3 inkColor=mix(vec3(.053,.075,.20),vec3(.087,.264,.46),smoothstep(120.,1800.,z));
  color=mix(color,min(color,inkColor+.052*smoothColor),ink);
  // Wide reflected glints, limited to bright sources. The asymmetric rim keeps
  // backlit tower edges fine on the side that catches the sunlight.
  float flare=0.;
  vec2 wide=stepUV*stroke*3.3;
  for(int i=0;i<8;i++){
    float t=float(i)*2.399963;
    vec3 tap=readPaint(uv+wide*vec2(cos(t),sin(t))*sqrt(float(i)+1.));
    flare+=smoothstep(.785,1.,lightness(tap));
  }
  color+=vec3(1.,.83,.63)*(.012*flare)*(1.-.8*sky);
  color+=vec3(.28,.21,.114)*outline*smoothstep(.09,.38,diff.z)*smoothstep(.45,.9,lightness(d));
  // Fine, spatially stable paper tooth. No time-dependent film noise.
  float paper=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  color-=max(color-.86,0.)*.41*(1.-sky);
  gl_FragColor=vec4(clamp(color+.009*paper,.0,1.),1.);
}
`;function Co(n,o,d,s,e){const t=new Pe,i=new st;i.setAttribute("position",new E0([-1,-1,0,3,-1,0,-1,3,0],3));let f;const h={src:{value:null},zBuffer:{value:null},stepUV:{value:new a1},focus:{value:0},stroke:{value:1},range:{value:new a1}},r=new O0({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5; gl_Position=vec4(position,1.);}",fragmentShader:So}),a=new O0({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:r.vertexShader,fragmentShader:Ao}),l=new bt(i,r);l.frustumCulled=!1,t.add(l);const A=new Te(-1,1,1,-1,0,1),v={value:!1},k=new Set;s.traverse(c=>{const b=c.material;if(!b||!(b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isMeshLambertMaterial)||k.has(b))return;k.add(b);const g=b.onBeforeCompile;b.onBeforeCompile=function(u,S){g.call(this,u,S),u.uniforms.uOffscreen=v,u.uniforms.uMirror=e.uMirror,u.fragmentShader=`uniform bool uOffscreen,uMirror;
`+u.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
if(uOffscreen&&!uMirror)gl_FragColor=sRGBTransferOETF(gl_FragColor);`)}});function p(){f?.dispose(),f=null,h.src.value=h.zBuffer.value=null}function C(c){const b=n.domElement.width,g=n.domElement.height;f||(f=new te(b,g,{samples:d||o?0:4,depthTexture:new De(b,g,Ie)}),h.src.value=f.texture,h.zBuffer.value=f.depthTexture),f.setSize(b,g),h.range.value.set(c.near,c.far),h.stepUV.value.set(1/b,1/g),h.stroke.value=Math.max(.83,Math.min(b,g)/870),h.focus.value=c.userData.focus||0,l.material=e.uAnime.value?r:a,v.value=!0,n.setRenderTarget(f),n.render(s,c);const u={...n.info.render};return n.setRenderTarget(null),v.value=!1,n.render(t,A),u}return{draw:C,release:p}}const{sin:X0,cos:it,PI:Tt,hypot:i1}=Math,l1=2*Tt,Le=-374.05,Ne=-238.13,ce=10.607,mt=(n,o,d)=>dt.smoothstep(n,o,d);function jo(){const n=[],o=[],d=[];for(let e=0;e<=8;e++){const t=e/8,i=.373*Math.pow(X0(Tt*t**1.52),.61);for(let f=0;f<=4;f++){const h=f*.5-1,r=Math.abs(h),a=.093*(1-r)*t**8;n.push(i*h,.138*r*r+.089*(t-.39)**2+.13*h*(t-.49),t-.52-a),o.push(h,t);const l=e*5+f;e*f&&d.push(l-6,l-1,l,l-6,l,l-5)}}const s=new st;return s.setAttribute("position",new E0(n,3)),s.setAttribute("uv",new E0(o,2)),s.setIndex(d),s.computeVertexNormals(),s}function Po(n){const o=jo(),d=new O0({side:J0,vertexShader:`
      varying vec3 tint;
      varying vec2 v;
      void main() {
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        float light=dot(n,vec3(-.639,.704,.308));
        float fold=smoothstep(.05,.18,light);
        vec3 ivory=vec3(1.,.967,.927);
        vec3 pigment=mix(instanceColor,ivory,.18+.74*uv.y);
        tint=pigment*mix(vec3(.951,.739,.817),vec3(1.08,1.01,.995),fold);
        tint+=.135*pow(1.-abs(dot(n,normalize(cameraPosition-p))),3.);
        v=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec2 v;
      void main() {
        float x=abs(v.x);
        float veins=(1.-smoothstep(.018,.07,min(x,abs(x-.45-.14*v.y))))*(1.-v.y);
        float rim=smoothstep(.81,.986,x);
        gl_FragColor=vec4(tint+vec3(.08,.039,.032)*rim-vec3(0.,.18,.108)*veins,1.);
      }`}),s=new wt(o,d,1200);s.instanceMatrix.setUsage(It),s.name="环廊 · 落英",s.frustumCulled=!1,s.count=0,n.add(s);let e=74747;function t(){return e=1664525*e+1013904223>>>0,e/4294967296}const i=[[1,.34,.53],[1,.51,.645],[1,.664,.644],[1,.192,.417],[1,.68,.778]],f=[];function h(v,k,p,C,c,b,g){f.push({a:v,r:k,base:p,length:C,birth:c,period:b,spin:g,phase:l1*t(),speed:.48+.65*t(),c:new Gt(...i[Math.floor(i.length*t())])})}for(let v=0;v<760;v++){const k=l1*t();h(k,58.45+9.5*(t()-.5),ce,.042+.053*t(),-12*t(),6+5*t(),t())}for(let v=0;v<190;v++)h(.43+.87*t(),88+11*t(),4.12,.055+.046*t(),-11*t(),6+5*t(),t());for(const v of[.66,-2.34])for(let k=0;k<35;k++)h(v+.02+.22*t(),58.45+6*(t()-.5),ce,.061+.029*t(),-8*t(),7+4*t(),t());const r=new Lt,a=new y0,l=new y0,A=(v,k,p,C,c,b,g,u,S)=>{const y=i1(v-a.x,k-a.y,p-a.z);if(y>42||y<.75)return;const x=(v-a.x)*l.x+(k-a.y)*l.y+(p-a.z)*l.z;if(x<.5)return;const T=1-mt(Math.abs(k-C-1.57),.15,.39);c*=mt(x,.52,1.75)*(1-mt(y,24,42))*(1-.84*T*(1-mt(y,2,8))),!(c<.009)&&(r.position.set(v,k,p),r.scale.setScalar(c),r.rotation.set(g,u,S,"YXZ"),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,b))};return(v,k)=>{a.copy(k.position),l.set(0,0,-1).applyQuaternion(k.quaternion);const p=i1(a.x-Le,a.z-Ne);if(s.visible=p<140&&p>16&&a.y<58,!!s.visible){s.count=0;for(const C of f){const c=v-C.birth,b=c/C.period-Math.floor(c/C.period),g=b*C.period,u=C.phase+g*(1.52+.74*C.spin),S=C.a+(.79*g+.68*X0(u*.7)+.335*it(u*1.36))/C.r,y=C.r+1.09*X0(u*.78)+.37*it(u*1.53)+.77*X0(v*1.19+C.a*6),x=Le+y*it(S),T=Ne-y*X0(S);if(Math.abs(x-a.x)>42||Math.abs(T-a.z)>42)continue;const Z=.118+(1-b)*(3.61+C.spin+.31*X0(u)+.29*it(u*.62))+X0(Tt*b)*.37*it(v*1.19+C.a*6),U=C.length*1.15*mt(b,0,.087)*(1-mt(b,.958,1));A(x,C.base+Z,T,C.base,U,C.c,.7+1.09*it(u),u*.84+C.phase,C.phase+g*(2.38+C.speed)+.39*X0(u*1.97))}for(const C of[.66,-2.34])for(let c=0;c<4;c++){const b=(v+14.1-c*1.21)%12-2;if(Math.abs(b)>=1.93)continue;const g=c%2===0?1:-1,u=C+(2.04+.86*c+.54*b+.15*X0(3*b+c))/58.45,S=58.45+g*(.89-1.02*b+.19*X0(3.4*b+c)),y=(g>0?2.08:.98)-.173*b+.123*X0(3.81*b+c);A(Le+S*it(u),ce+y,Ne-S*X0(u),ce,.109*(1-mt(Math.abs(b),1.35,1.93)),f[c*7].c,1.16+.54*it(3.63*b+c),-C+.56*X0(1.86*b),b*3.27+c)}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}}function To(){const n=[],o=[],d=[1,.985,.926],s=[1,1,1],e=[.785,.862,.929],t=[.616,.715,.82],i=[.12,.174,.265],f=[1,.592,.118];function h(A,...v){for(let k=2;k<v.length;k++)for(const p of[v[0],v[k-1],v[k]])n.push(...p),o.push(...A)}const r=[[-.258,.018,.021],[-.158,.047,.009],[-.032,.082,0],[.084,.074,.005],[.148,.047,.028],[.217,.055,.048],[.26,.036,.045],[.278,.018,.041],[.345,.004,.027]];function a(A,v){const[k,p,C]=r[A];return[k,C+p*X0(Tt*v/4),p*it(Tt*v/4)]}for(let A=1;A<r.length;A++)for(let v=0;v<8;v++){const k=A>6?f:v>=4||A<4?e:d;h(k,a(A-1,v),a(A,v),a(A,v+1),a(A-1,v+1))}for(const A of[-1,1]){let k=function(p,C){const[c,b,g,u]=v[p];return[b+(g-b)*C,u+.024*X0(Tt*C)*(1-p/6),A*c]};h(i,[.218,.064,.054*A],[.234,.052,.055*A],[.218,.046,.055*A],[.211,.054,.054*A]),h(e,[-.123,.013,0],[-.257,.024,.096*A],[-.344,.033,.09*A],[-.313,.03,0]),h(d,[-.135,.014,0],[-.287,.035,.071*A],[-.326,.032,0]);const v=[[.046,.098,-.15,.023],[.235,.145,-.102,.046],[.354,.136,-.061,.061],[.473,.079,-.113,.053],[.593,-.013,-.166,.04],[.689,-.133,-.205,.018],[.757,-.243,-.252,.018]];for(let p=1;p<v.length;p++){h(p>5?i:s,k(p-1,0),k(p,0),k(p,.39),k(p-1,.39)),h(p>4?i:p>3?t:e,k(p-1,.39),k(p,.39),k(p,1),k(p-1,1));const C=k(p-1,.83),c=k(p,.9);h(p>3?i:d,C,c,[c[0]-.075,c[1]-.007,c[2]-.016*A])}h(d,k(4,.2),k(5,.25),k(4,.38))}const l=new st;return l.setAttribute("position",new E0(n,3)),l.setAttribute("color",new E0(o,3)),l}function Do(n){const o={value:0},d=new O0({side:J0,uniforms:{clock:o},vertexColors:!0,vertexShader:`
      uniform float clock;
      varying vec3 shade;
      void main() {
        vec3 v=position;
        float j=float(gl_InstanceID);
        float cycle=clock*(14.14+.73*sin(1.9*j))+j*2.39;
        float sweep=smoothstep(-.56,.78,sin(clock*1.35+j*2.68));
        float pump=1.-.973*sweep;
        float shoulder=.16+.72*sin(cycle)*pump;
        float wrist=shoulder-.31+.47*sin(cycle-1.23)*pump;
        float tip=wrist-.157+.36*sin(cycle-2.09)*pump;
        float d=abs(v.z);
        if (d>.09 && v.x>-.26) {
          float span=d-.09;
          vec3 w=vec3(min(span,.264),clamp(span-.264,0.,.18),max(0.,span-.444));
          vec3 angle=vec3(shoulder,wrist,tip);
          v.y+=dot(w,sin(angle))-.062*pump*span*sin(cycle+.55);
          v.z=sign(v.z)*(.09+dot(w,cos(angle)));
          v.x-=.14*span*pump*cos(cycle);
        }
        shade=color*(1.-.073*pump*cos(cycle)*sign(v.z));
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(v,1.);
      }`,fragmentShader:`
      varying vec3 shade;
      void main(){gl_FragColor=vec4(shade,1.);}`}),s=[[-1307,46,75,108,120,-.083,3],[-1076,12.7,-54,112,107,.102,4],[-771,195,-1491,125,133,-.084,4]],e=new wt(To(),d,s.reduce((i,f)=>i+f[6],0));e.name="江风 · 白鸥",e.frustumCulled=!1,e.instanceMatrix.setUsage(It),n.add(e);const t=new Lt;return(i,f)=>{o.value=i;let h=0,r=!1;for(const[a,l,A,v,k,p,C]of s)for(let c=0;c<C;c++){const b=p*(i-c*.386)+(l>100?Tt/2:0),g=c%2===1?c*2.02:-c*1.16,u=(v+g)*it(b),S=(k+g)*X0(b);t.position.set(a+u,l+1.31*X0(b*3.4+h)+.61*c+.79*it(i*.91+c)+.056*X0(i*14+h),A+S);const y=t.position.distanceTo(f.position);r||=y<550,t.rotation.set(-1.14*p+.106*X0(b*5+c),Math.atan2(-p*u,-p*S),.041*it(i+c),"YXZ"),t.scale.setScalar((1.115+.15*X0(c*2.72))*mt(y,1.5,6)*(1-mt(y,320,550))),t.updateMatrix(),e.setMatrixAt(h++,t.matrix)}e.visible=r,e.instanceMatrix.needsUpdate=!0}}function Io(n){const o=new ee;o.name="盛夏 · 风与花",o.visible=!1,n.add(o);const d=Po(o),s=Do(o);return(e,t,i)=>{o.visible=!!e&&!i.userData.inside,o.visible&&(d(t,i),s(t,i))}}function Wo(n){const o=new y0;for(const[d,s]of Object.entries(n)){const e=/^Sign(1[4-9])$/.test(d);if(!e&&!["CBD","City","Outer","Outline"].includes(d))continue;const{position:t,_surface:i}=s.geometry.attributes;if(e){for(let r=0;r<t.count;r++)i.setZ(r,77);continue}s.updateWorldMatrix(!0,!1);const f=s.geometry.index.array,h=new Float32Array(t.count);for(let r=0;r<t.count;r++){const a=i.getX(r);a<10||a>27||(h[r]=o.fromBufferAttribute(t,r).applyMatrix4(s.matrixWorld).y)}for(let r=0;r<f.length;r+=3){const a=f[r],l=f[r+1],A=f[r+2],v=Math.max(h[a],h[l],h[A]);if(v<6)continue;const k=Math.min(255,Math.round(v));for(let p=r;p<r+3;p++){const C=f[p];i.setW(C,Math.max(k,i.getW(C)))}}i.needsUpdate=!0}}const Lo=`float joint(float x, float size) {
 float fw=max(fwidth(x),.00001);
 float gap=abs(fract(x+.5)-.5);
 return (1.-smoothstep(size-.5*fw,size+.5*fw,gap))*min(1.,2.*size/fw);
}
// Original material ID and underlying tower height select the bay rhythm.
// Keep architectural glass, sun shades and apartment masonry distinct.
void districtWall(int id, float roof, vec3 world, vec2 uv, vec3 reflection, vec3 lit,
    float edge, float meters, float occ, inout vec3 color, inout vec3 night){
 vec2 east=vec2(world.x,-world.z);
 float h=world.y-4.;
 float seed=hash21(vec2(roof,float(id)*6.215));
 bool stone=id>=21;
 float pitch=stone?3.27:4.04;
 float row=h/pitch;
 float pitchX=.54+.125*floor(seed*5.);
 vec2 panel=vec2(uv.x*pitchX,row);
 float shade=hash21(floor(panel)+vec2(seed,0.));
 float detail=1.-smoothstep(.42,1.53,max(fwidth(row),fwidth(panel.x)));
 float seam=joint(row,.022);
 float mullion=joint(panel.x,.029);
 float style=floor(seed*6.);
 float band=joint(row-.12,.123);
 float service=joint(row/(7.+floor(seed*6.)),.032);
 vec3 base=id==10?vec3(.24,.42,.52):id==12?vec3(.13,.31,.40):
           id==14?vec3(.21,.51,.485):id==16?vec3(.24,.345,.40):
           id==17?vec3(.465,.61,.61):id==18?vec3(.30,.27,.235):
           id==19?vec3(.39,.42,.41):vec3(.15,.39,.39);
 base*=mix(vec3(.73,.86,.92),vec3(1.26,1.12,1.06),seed);
 if(distance(east,vec2(-405.,10.))<48.)base=vec3(.15,.47,.394);
 if(distance(east,vec2(-285.,649.))<64.)base=vec3(.067,.27,.53);
 if(distance(east,vec2(-545.,212.))<41.)base=vec3(.095,.26,.34);
 vec3 frame=mix(vec3(.17,.22,.23),vec3(.78,.80,.76),smoothstep(.29,.71,seed))*lit;
 float sill=0.,pier=0.,metal=.051;
 if(stone){
   vec3 brick=id==21?vec3(.85,.732,.57):id==22?vec3(.71,.612,.52):
     id==25?vec3(.64,.358,.264):id==26?vec3(.93,.9,.82):vec3(.81,.762,.694);
   frame=brick*lit*(.89+.22*seed);
   sill=joint(row-.13,.16+.045*seed);
   pier=joint(panel.x*.6667,.118+.044*seed);
   base=vec3(.192,.272,.318);
 } else if(style==0.){
   sill=joint(row+.042,.113);pier=joint(panel.x*.33333,.032);
 } else if(style==1.){
   pier=joint(panel.x*.5,.09);sill=.15*seam;
 } else if(style==2.){
   sill=.85*band;pier=.15*mullion;frame=vec3(.66,.673,.65)*lit;
 } else if(style==3.){
   sill=joint(row*.5,.067);pier=joint(panel.x*.5,.063);
   frame=mix(vec3(.83,.743,.57),vec3(.94,.92,.86),shade*.17)*lit;
 } else if(style==4.){
   sill=seam*.71;pier=mullion*.74;metal=.14;
 } else {
   frame=vec3(.16,.186,.201)*lit;sill=band;pier=joint(panel.x,.085);
 }
 if(id==11){
   base=vec3(.93,.617,.21);frame=vec3(.57,.34,.107)*lit;
   pier=.25*mullion;sill=.76*seam;
 }
 float frameMask=max(sill,pier);
 vec3 glass=mix(base*(.68+.32*lit),reflection*mix(vec3(.587,.702,.776),base*1.24,.48),.31+.27*edge+metal);
 glass*=.96+detail*(.214*(shade-.5)-.18*band);
 glass+=.066*detail*step(.66,shade)*smoothstep(.43,.89,fract(row));
 vec3 face=mix(glass,frame,frameMask);
 if(id==11)face=mix(face,reflection*vec3(1.32,1.05,.55),.29);
 face*=1.-.12*service;
 face=mix(face,vec3(.8,.735,.586)*lit,step(world.y,9.35)*pier*.65);
 float occupied=hash21(floor(vec2(panel.x*.25,row))+vec2(0.,roof));
 float blinds=hash21(vec2(floor(row),seed));
 float power=step(.82-.22*blinds,occupied)*(.55+.49*shade);
 vec3 light=mix(vec3(.52,.75,.98),vec3(1.,.697,.401),stone? .86:step(.42,blinds));
 vec3 nightGlass=face*vec3(.11,.165,.291)+vec3(.014,.022,.036);
 nightGlass+=light*mix(.156,power,detail)*(1.-frameMask)*(1.-.42*band);
 float rim=1.-smoothstep(.62,2.1,abs(world.y-roof+1.1));
 vec3 neon=seed<.24?vec3(.25,.65,.86):seed<.54?vec3(.99,.67,.31):vec3(.8,.89,.95);
 if(!stone && roof>68.){
   nightGlass+=neon*(rim*(.24+.58*seed)+smoothstep(roof-15.,roof,world.y)*.099);
   nightGlass+=neon*service*step(.72,seed)*.39;
 }
 if(id==11){
   float t=(world.y-89.)/82.;
   vec3 screen=mix(vec3(.065,.24,.59),vec3(.80,.153,.309),.5+.5*sin(t*4.4+world.z*.034-uTime*.23));
   screen+=vec3(.47,.64,.53)*pow(.5+.5*sin(t*5.4+world.z*.079-uTime*.24),9.);
   nightGlass=mix(nightGlass,screen*(.74-.26*seam),smoothstep(.012,.05,t)*(1.-smoothstep(.95,1.,t)));
   nightGlass+=vec3(.51,.277,.081)*band*.45;
 }
 float mixStrength=stone?.60:.74;
 if(id==11)mixStrength=.77;
 color=mix(color,face,mixStrength)+.033*color*color;
 night=mix(night,nightGlass*1.22,id==11?.98:.87);
}
`,re=[1,.555,.225],ie=[1,.828,.597],f1=[.53,.78,1];function No(n,o){const d=[],s=[];for(const[h,r]of[[.153,0],[.104,1],[.35,2]])for(const[a,l]of[[-1,0],[0,1],[1,0],[0,-1]])d.push(a*h,r,l*h);for(let h=0;h<4;h++){const r=(h+1)%4;for(const a of[0,4])s.push(h+a,r+a,h+a+4,h+a+4,r+a,r+a+4)}s.push(8,9,10,8,10,11);const e=new st;e.setAttribute("position",new E0(d,3)),e.setIndex(s);const t=new O0({uniforms:o,vertexShader:`uniform float uNight;
      varying vec3 tint;
      void main(){
        vec3 base=instanceMatrix[3].xyz;
        vec3 p=base+position;
        float rise=instanceMatrix[1].y;
        if(position.y>0.)p.y=base.y+rise+(position.y>1.? .14:-.12);
        tint=position.y>1.?instanceColor*(.32+.68*uNight):vec3(.17,.197,.235);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.);}`}),i=new wt(e,t,n.length),f=new et;return n.forEach(([h,r,a,l,A],v)=>{i.setMatrixAt(v,f.makeScale(1,r-l,1).setPosition(h,l,a)),i.setColorAt(v,new Gt(...A))}),i.frustumCulled=!1,i}function d1(n,o,d){if(!n)return;n.updateWorldMatrix(!0,!1);const{position:s,normal:e,_surface:t}=n.geometry.attributes,i=n.geometry.index.array,f=Array.from({length:3},()=>new y0);for(let h=0;h<i.length;h+=3){if(t.getX(i[h])!==o)continue;let r=0;for(let p=0;p<3;p++){const C=f[r].fromBufferAttribute(s,i[h+p]).applyMatrix4(n.matrixWorld);Math.abs(C.y-(o===49?4.09:4.288))<.03&&r++}if(r!==2)continue;const[a,l]=f,A=a.distanceTo(l);if(A<2||A>290||Math.abs(a.x)>2200||Math.abs(a.z)>1900)continue;let v=(l.z-a.z)/A,k=(a.x-l.x)/A;v*e.getX(i[h])+k*e.getZ(i[h])<0&&(v=-v,k=-k),d(a,l,A,v,k)}}function Uo(n,o){const d=new ee;d.name="浦江 · 岸灯与街灯",n.add(d);for(const u of n.children){if(!u.isPoints)continue;const S=u.geometry.attributes.kind;S?.count>4&&S.getX(S.count-1)===2&&S.getX(0)===0&&u.geometry.setDrawRange(S.count-4,4)}const s=[],e=[],t=[],i=[],f=[],h=[],r=[];function a(u,S,y,x,T,Z){s.push(u,S,y),e.push(x[0]*Z,x[1]*Z,x[2]*Z,T)}function l(u,S,y,x,T,Z,U,z,D,I,W=!1){const Y=t.length/3;for(const s0 of[-1,1])for(const Q of[-1,1])t.push(u+s0*x+Q*Z,S+Q*U,y+s0*T+Q*z),i.push(D[0]*I,D[1]*I,D[2]*I),f.push(s0+(W?4:0),Q);h.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}function A(u,S,y,x,T,Z,U){r.push([u,S,y,x,T]),a(u,S,y,T,U,Z)}const v=new Map;d1(n.getObjectByName("Roads"),55,(u,S,y)=>{const x=Math.max(1,Math.round(y/32));for(let T=0;T<x;T++){const Z=(T+.5)/x,U=u.x+(S.x-u.x)*Z,z=u.z+(S.z-u.z)*Z,D=Math.round(U/12)+512*Math.round(z/12);if(Math.hypot(U+374.05,z+238.13)<113)continue;let I=!1;for(let Y=-512;Y<=512;Y+=512)for(let s0=-1;s0<=1;s0++){const Q=v.get(D+Y+s0);Q&&(U-Q[0])**2+(z-Q[1])**2<144&&(I=!0)}if(I||v.has(D))continue;v.set(D,[U,z]);const W=D%7===0?f1:D%3===0?re:ie;A(U,11.82,z,4.23,W,.75+.18*Math.sin(D),10),l(U,4.118,z,10,0,0,0,10,W,.148)}}),d1(n.getObjectByName("Terrain"),49,(u,S,y,x,T)=>{const Z=Math.max(1,Math.round(y/21)),U=S.x-u.x,z=S.z-u.z,D=u.x<-930||u.z<-930,I=D?re:ie;l((u.x+S.x)/2-.73*x,3.94,(u.z+S.z)/2-.73*T,U*.5,z*.5,0,.86,0,I,.88,!0);for(let W=0;W<Z;W++){const Y=(W+.5)/Z,s0=u.x+U*Y,Q=u.z+z*Y,f0=Math.sin(s0*.019+Q*.027)>.62&&!D?f1:re,J=.95+.13*Math.sin(1.618*s0+Q);A(s0+3.5*x,9.45,Q+3.5*T,3.97,I,J,12),l(s0+5*x,4.018,Q+5*T,6.4*T,-6.4*x,5*x,0,5*T,I,.24*J);for(const e0 of[-1,1]){const X=s0+U*e0*.25/Z-.72*x,t0=Q+z*e0*.25/Z-.72*T;l(X,2.68,t0,5*T,-5*x,0,2.06,0,f0,.51*J),a(X,3.72,t0,f0,5.1,.69*J)}}});const k=new et;n.getObjectByName("陆家嘴环路 · 城市家具")?.traverse(u=>{if(!(!u.isInstancedMesh||u.material.emissive?.getHex()!==16766100))for(let S=0;S<u.count;S++){u.getMatrixAt(S,k);const[y,x,T]=k.elements.slice(12,15);if(x<12)continue;const Z=x>13;if(a(y,x-.045,T,ie,Z?3.8:12,Z?.56:1.14),Z){const U=(y+374.05)/52.61,z=(T+238.13)/52.61;l(y+3.6*U,10.614,T+3.6*z,4*z,-4*U,3.25*U,0,3.25*z,re,.126)}else l(y,4.118,T,11,0,0,0,11,ie,.205)}});const p={uniforms:o,transparent:!0,blending:Qe,depthWrite:!1},C=new st;C.setAttribute("position",new E0(s,3)),C.setAttribute("light",new E0(e,4));const c=new Ke(C,new O0({...p,vertexShader:`attribute vec4 light;
      uniform float uNight,uHeight;
      uniform bool uMirror;
      varying vec3 tint;
      varying float footprint;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float d=max(.1,-p.z);
        gl_Position=projectionMatrix*vec4(p.xy,p.z+.19,1.);
        float h=uHeight*(uMirror?.52:1.);
        float size=light.a*projectionMatrix[1][1]*h*.5/d;
        gl_PointSize=clamp(size+4.,6.,min(106.,.118*h));
        footprint=1./gl_PointSize;
        tint=light.rgb*uNight*(uMirror?1.32:1.)*(1.-smoothstep(1300.,3650.,d));
      }`,fragmentShader:`varying vec3 tint;
      varying float footprint;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float r=length(q);
        if(r>1.)discard;
        float core=exp(-pow(r/max(.074,1.65*footprint),2.));
        float halo=.41*exp(-6.5*r)+.063*exp(-3.5*r*r);
        float streak=.091*exp(-abs(q.y)*53.-abs(q.x)*4.);
        gl_FragColor=vec4(tint*(core+halo+streak),1.);
      }`})),b=new st;b.setAttribute("position",new E0(t,3)),b.setAttribute("color",new E0(i,3)),b.setAttribute("uv",new E0(f,2)),b.setIndex(h);const g=new bt(b,new O0({...p,side:J0,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`uniform float uNight;
      varying vec3 tint;
      varying vec2 q;
      varying float strip;
      attribute vec3 color;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        strip=step(2.,uv.x);
        q=uv-vec2(strip*4.,0.);
        tint=color*uNight*(1.-smoothstep(1200.,3450.,-p.z));
      }`,fragmentShader:`varying vec3 tint;
      varying vec2 q;
      varying float strip;
      void main(){
        float pool=pow(max(0.,1.-dot(q,q)),2.);
        float line=.79*exp(-12.*q.y*q.y)+.21*(1.-abs(q.y));
        gl_FragColor=vec4(tint*mix(pool,line,step(.5,strip)),1.);
      }`}));return d.add(No(r,o),g,c),(u,S)=>{d.visible=o.uNight.value>.001}}const _o=[[-620.98,59.19],[-619.96,53.6],[-618.68,50.28],[-614.21,50.14],[-611.95,40.61],[-608.61,34.18],[-605.13,29.18],[-607.44,27.65],[-582.91,-21.68],[-431.24,54.5],[-384.96,59.06],[-386.59,146.93],[-406.16,160.61],[-423.4,172.64],[-472.9,147.84],[-563.6,102.45],[-554.38,85.51],[-557.53,80.47],[-563.51,84.32],[-576.19,87.97],[-591.45,85.97],[-602.07,83.6],[-614.59,75.97],[-619.96,68.09]],Fo=[[-131.08,264.83],[-122.65,258.73],[-110.42,255.12],[-97.31,256.04],[-86.43,260.28],[-78.27,266.99],[-71.84,276.41],[-69.44,288.26],[-82.05,293.17],[-95.26,294.2],[-107.27,291.14],[-117.26,284.32],[-124.69,275.77]],qo=[[-325.65,79.74],[-324.38,46.68],[-302.75,39.89],[-286.3,40.88],[-279.92,57.37],[-280.5,75.96],[-298.57,89.93],[-317.99,89.41]],Bo=[[-437.94,-71.78],[-437.5,-78.88],[-436.22,-85.65],[-435.09,-89.82],[-433.34,-95.64],[-430.79,-101.79],[-426.95,-106.11],[-421.84,-107.38],[-411.62,-105.09],[-401.22,-102.02],[-392.45,-97.97],[-389.39,-93.14],[-389.64,-88.3],[-391.18,-79.92],[-392.97,-71.53],[-395.52,-64.66],[-399.36,-59.06],[-405.06,-56.49],[-413.49,-58.02],[-417.36,-59.1],[-424.47,-61.07],[-432.4,-64.38],[-436.23,-66.93]],Ro=[[-239.32,113.07],[-227.75,103.19],[-206.13,92.35],[-191.26,97.66],[-179.24,126.56],[-198.52,144.34],[-214.99,151.34],[-226,144.78],[-235.48,126.89]],Eo=[[-427.23,-239.99],[-394.78,-275.85],[-360.83,-245.42],[-393.27,-209.56]],Vo=[[-298.57,89.93],[-280.5,75.96],[-279.92,57.37],[-286.3,40.88],[-276.46,41.48],[-273.73,-14.49],[-263.06,-21.65],[-202.18,-20.16],[-181.14,-32],[-135.77,-60.08],[-104.16,-28.54],[-111.6,-21.74],[-108.03,-14.03],[-120.98,3.79],[-106.7,46.97],[-105.14,51.67],[-103.16,57.38],[-97.67,73.19],[-102.01,79.8],[-119.52,85.86],[-124.06,87.58],[-128.66,89.09],[-136.29,92.07],[-134.13,96.52],[-157.03,107.4],[-165.81,86.67],[-191.26,97.66],[-206.13,92.35],[-227.75,103.19],[-239.32,113.07],[-242.94,107.66],[-248.35,103.15],[-256.54,97.69],[-264.59,93.95],[-273.96,91.75]];function Go({beam:n,band:o,face:d,point:s,rise:e,finish:t}){const i=G=>t(G,0,"window"),f=t(10794172),h=t(1649977),r=t(1320235,200727,!0),a=t(13952234,8628923),l=t(15333375,10936062),A=t(15919051,16758878),v=t(15000796),k=t(16579315,16773595),p=t(15082276,15800340),C=t(13156520),c=t(12090711,5579793),b=t(7438987),g=340.1/87,u=(G,H,E)=>s(0,G,E,H),S=(G,H,E)=>G.clone().lerp(H,E),y=(G,H,E,r0)=>n(G,H,E,r0,r0),x=(G,H,E,r0,m0)=>d(G,e(H,r0),e(E,r0),e(E,m0),e(H,m0)),T=(G,H)=>Math.hypot(G[0]-H[0],G[1]-H[1]);function Z(G,H){const E=G.length,r0=G.map(([d0,v0],l0)=>{const[x0,u0]=G[(l0+1)%E],h0=T([d0,v0],[x0,u0]);return[(u0-v0)/h0,(d0-x0)/h0]}),m0=G.map(([d0,v0],l0)=>{const[x0,u0]=r0[(l0+E-1)%E],[h0,C0]=r0[l0],W0=Math.max(.4,1+x0*h0+u0*C0);return(L0,_0)=>u(d0+_0*(x0+h0)/W0,v0+_0*(u0+C0)/W0,L0)});for(let d0=0;d0<E;d0++){const v0=(d0+1)%E,l0=T(G[d0],G[v0]),x0=(W0,L0,_0=0)=>S(m0[d0](L0,_0),m0[v0](L0,_0),W0);H({P:x0,panel:(W0,L0,_0,M0,F0=0,G0=1)=>x(W0,x0(F0,0,M0),x0(G0,0,M0),L0,_0),strip:(W0,L0,_0,M0,F0=0,G0=1)=>n(W0,x0(F0,L0,M0),x0(G0,L0,M0),.34,_0),teeth:(W0,L0,_0,M0,F0,G0)=>{const Y0=Math.max(1,Math.round(l0/F0));for(let $=0;$<Y0;$++)y(W0,x0($/Y0,L0,M0),x0($/Y0,_0,M0),G0)},w:l0,i:d0})}}const U={A:"006CC0|3494",B:"000C9CCAC89606|96C4C29000",C:"CAAC2C0A0220A0C2",D:"000C8CC8C48000",E:"CC0C00C0|0696",F:"CC0C00|0696",H:"000C|C0CC|06C6",I:"606C",L:"0C00C0",M:"000C65CCC0",N:"000CC0CC",P:"000CACCA C8 A606",R:"000CACCA C8 A606|66C0",S:"CAAC2C0A0826A6C4C2A02002",T:"0CCC|6C60",U:"0C0220A0C2CC",正:"0BCC|6B61|66B6|2621|01C1",大:"08C8|6C663200|66A2C0",广:"7C8A|CA2A2500",场:"0949|2C22|0143|5BCB67C7B180|8763|A78360"};function z(G,H,E,r0,m0,d0,v0,l0,x0){const u0=(m0-r0)/E.length;for(let h0=0;h0<E.length;h0++){const C0=U[E[h0]];if(C0)for(const W0 of C0.replaceAll(" ","").split("|")){let L0;for(let _0=0;_0<W0.length;_0+=2){const M0=H(r0+u0*(h0+.1+.8*parseInt(W0[_0],16)/12),d0+parseInt(W0[_0+1],16)*v0/12,l0);L0&&L0.distanceToSquared(M0)>1e-4&&y(G,L0,M0,x0),L0=M0}}}}function D(G,H,E){const r0=(d0,v0)=>G(.5+d0/H,E+v0,1.91),m0=[[0,-2.02],[2.06,0],[0,2.02],[-2.06,0]];for(let d0=0;d0<4;d0++){const[v0,l0]=m0[d0],[x0,u0]=m0[(d0+1)%4],h0=r0(-6.1+v0,l0),C0=r0(-6.1+x0,u0);d(p,h0,C0,r0(-6.1+v0+x0,l0+u0),r0(-6.1+v0+x0,l0+u0))}z(h,G,"HSBC",.5-3.26/H,.5+8.29/H,E-1.44,2.88,1.98,.426)}const I=[i(8957382),i(10534604),i(6523561),i(7971260)],W=t(12244959,1846326,!0),Y=t(11258066,793896);for(const[G,H,E]of[[qo,254,!0],[Ro,263.9,!1]])Z(G,({i:r0,w:m0,P:d0,panel:v0,strip:l0,teeth:x0})=>{const u0=M0=>{const F0=d0(M0,0);return H+5.84+(F0.x+(E?303:210))*(E?-.138:.125)+.044*(F0.z+(E?64:122))},h0=H-15.9,C0=I[(r0+(E?0:2))%4];v0(C0,4,h0,1.064);for(let M0=2;M0<66;M0++){const F0=4+M0*g;if(F0>h0)break;const G0=M0===23||M0===24||M0===43||M0===44;if(v0(G0?r:Y,F0-.122,F0+(G0?3.33:1.18),1.148),G0)for(let Y0=0;Y0<6;Y0++)v0(b,F0+.146+Y0*.553,F0+.268+Y0*.553,1.203);v0(M0%4?f:v,F0-.08,F0+.128,1.22)}if(m0>20){const M0=4+44*g+3.4,F0=r0%2,G0=d0(F0,M0,1.28),Y0=d0(1-F0,M0,1.28),$=d0(F0?.41:.59,h0,1.38),O=d0(F0,h0,1.28);d(I[(r0+2)%4],G0,Y0,$,O);const a0=d0(0,0,1.31).sub(d0(0,0,1.23));for(let n0=1;n0<21;n0++){const i0=(n0*g-3.4)/(h0-M0);if(i0>=1)break;const w0=Math.min(1,i0+1.016/(h0-M0));d(W,S(G0,O,i0).add(a0),S(Y0,$,i0).add(a0),S(Y0,$,w0).add(a0),S(G0,O,w0).add(a0))}y(f,Y0,$,.28)}x0(f,4,h0,1.43,2.07,.112),y(a,d0(0,4,1.412),d0(0,u0(0),1.412),.425);const W0=u0(0),L0=u0(1);d(W,d0(0,h0,1.41),d0(1,h0,1.41),d0(1,L0,1.41),d0(0,W0,1.41));for(let M0=0;M0<19;M0++){const F0=G0=>h0+(u0(G0)-h0)*(M0+.11)/19;d(M0%4===0?h:f,d0(0,F0(0),1.51),d0(1,F0(1),1.51),d0(1,F0(1)+.462,1.51),d0(0,F0(0)+.462,1.51))}const _0=Math.round(m0/1.82);for(let M0=0;M0<_0;M0++)y(f,d0(M0/_0,h0,1.53),d0(M0/_0,u0(M0/_0),1.53),.188);y(l,d0(0,W0,1.49),d0(1,L0,1.49),.556),d(f,d0(0,W0,1.51),d0(1,L0,1.51),d0(1,L0,-.44),d0(0,W0,-.44)),l0(a,h0,.525,1.52),E&&(r0===0||r0===5)&&(v0(t(16250093,11445914),h0-6,h0-.23,1.76,.5-9/m0,.5+9/m0),D(d0,m0,h0-3.123))});const s0=[t(6860470,1262936),t(12903386,4818820),t(8635589,2254453),v];Z(Vo,({i:G,P:H,panel:E,strip:r0,w:m0,teeth:d0})=>{if(G<3||G>=26&&G<=28)return;E(r,4,31.63,.525),d0(f,4,31.68,.688,2.76,.181);const v0=Math.max(1,Math.round(m0/4.66));for(let l0=0;l0<v0;l0++){const x0=H(l0/v0,15.21,.74),u0=H((l0+1)/v0,15.21,.74),h0=e(u0,12.18),C0=e(x0,12.18),W0=H((l0+.57)/v0,21.4,1.42);for(let L0=0;L0<4;L0++){const _0=[x0,u0,h0,C0];d(s0[(L0+l0)%4],_0[L0],_0[(L0+1)%4],W0,W0)}}for(const l0 of[8.66,14.78,27.86,31.67])r0(l0===27.86?A:f,l0,.45,.895);G>=29&&(E(C,9.08,14.6,.81),G===34&&z(h,H,"IFC",.24,.69,10.1,3.7,1.045,.498))});const Q=i(2575240),p0=i(1653867),f0=t(11976656,1319739);Z(Fo,({i:G,w:H,P:E,panel:r0,strip:m0,teeth:d0})=>{r0(G<7?Q:p0,29,230.84,.61),d0(f,30,231,.698,1.64,.078);for(let h0=8;h0<=57;h0++){const C0=4+g*h0;r0(h0%4?b:f,C0,C0+.182,.718)}const v0=h0=>106-(E(h0,0).x+100)*.92,l0=v0(0),x0=v0(1);d(Q,E(0,27,3.3),E(1,27,3.3),E(1,x0,3.3),E(0,l0,3.3)),d(f,E(0,l0,.667),E(1,x0,.667),E(1,x0,3.3),E(0,l0,3.3)),y(l,E(0,l0,3.43),E(1,x0,3.43),.416);const u0=Math.round(H/2.22);for(let h0=0;h0<u0;h0++){const C0=h0/u0;y(f0,E(C0,27,3.534),E(C0,v0(C0),3.534),.778),y(v,E(C0,27,3.922),E(C0,v0(C0),3.922),.21)}if(G===0||G===7){y(f,E(0,26,3.14),E(0,l0+2,3.14),1.26),y(l,E(0,27,3.75),E(0,l0+1,3.75),.354),y(v,E(0,218,1.68),E(0,256,1.68),.278);for(let h0=0;h0<4;h0++)y(f,E(0,219+h0*3,.71),E(0,221+h0*3,1.68),.235)}r0(r,227.14,232,.82);for(const h0 of[227.24,229.86,232.16,239.13,240.5])m0(h0===240.5?l:f,h0,.435,1.26);r0(b,239.21,240.38,1.21),d0(f,231.28,240.4,1.23,2.22,.376),d0(a,232,239.74,1.35,4.58,.273)});const J=i(1267276),e0=t(4753787,135695),X=t(4621693,1057822,!0),t0=t(10206382,1255976),K=[];Z(Bo,({i:G,w:H,P:E,panel:r0,strip:m0,teeth:d0})=>{K.push({P:E,w:H}),r0(J,9,174.51,.688),d0(e0,9,189,.74,1.6,.109);for(let v0=3;v0<=43;v0++){const l0=4+v0*g;r0(v0%10===0?r:e0,l0-.23,l0+(v0%10===0?2.81:1.11),.799),r0(t0,l0-.16,l0+.143,.883)}r0(X,174.51,190,.753),d0(t0,174.51,189.27,.958,1.674,.137);for(const v0 of[174.52,175.6,188.52,190])m0(v0===190?A:t0,v0,v0===190?.614:.297,.896);d(f,E(0,190,1),E(1,190,1),E(1,190,-1.27),E(0,190,-1.27))});const _=(G,H)=>{const E=Array.from({length:H},(m0,d0)=>K[(G+d0)%K.length]),r0=E.reduce((m0,d0)=>m0+d0.w,0);return(m0,d0,v0)=>{let l0=m0*r0;for(const{P:x0,w:u0}of E){if(l0<=u0)return x0(l0/u0,d0,v0);l0-=u0}return E.at(-1).P(1,d0,v0)}};for(const G of[21,6,11,16]){const H=_(G,G===6?4:6);z(k,H,"MIRAE ASSET",.12,.88,180.87,2.62,1.273,.451),y(c,H(.868,183.789,1.3),H(.956,184.97,1.29),.491)}const R=i(3632497),P=i(2313813),m=t(9546409,2505537,!0),M=t(11763294,3610899);Z(Eo,({i:G,P:H,panel:E,strip:r0,teeth:m0})=>{const d0=G%2===0;E(d0?R:P,4,171,.746),m0(b,4,170,.818,2.92,.143);for(let v0=3;v0<=42;v0++){const l0=4+v0*g;E(d0?f:r,l0-.327,l0+.514,.857),d0?(r0(M,l0-.26,.278,1.117),r0(M,l0+.589,.218,1.117)):r0(b,l0,.287,.986)}if(!d0)for(const v0 of[0,1])y(f,H(v0,4,1.413),H(v0,184,1.413),2.022),y(A,H(v0,4,2.223),H(v0,171,2.223),.312);E(m,169,191.49,1.557),m0(f,169,191.49,1.776,1.81,.19);for(const v0 of[169.135,171.24,174.91,178.56,182.28,186.054,190.83])r0(v0>189?a:f,v0,.28,1.765);if(d0){const v0=(u0,h0)=>H(.65+.022*u0,180.84+h0,2.178),l0=[[[3.5,3.43],[2.58,4],[1.24,4],[.28,3.36],[0,2],[.28,.64],[1.24,0],[2.58,0],[3.5,.57]],[[4.74,0],[4.74,4]],[[6,4],[9.22,4]],[[7.34,5.37],[7.34,.75],[7.94,0],[9.22,.29]],[[10.46,0],[10.46,4]]];for(const u0 of l0)for(let h0=1;h0<u0.length;h0++)y(k,v0(...u0[h0-1]),v0(...u0[h0]),.831);const x0=u0=>v0(7.45-4.18*Math.cos(u0),3.28+3.62*Math.sin(u0));for(let u0=0;u0<14;u0++)y(p,x0(.52+u0*.15),x0(.52+(u0+1)*.15),.579)}});const L=t(12087893),N=t(9917507),B=t(14859656,3350544),q=t(15915161,8671530),w=i(1594988),j=[];Z(_o,({i:G,w:H,P:E,panel:r0,strip:m0,teeth:d0})=>{const v0=G<7||G>=17,l0=G===13||G===14,x0=G>=10&&G<=12;v0&&j.push({P:E,w:H,i:G}),r0(v0||G===8?w:L,4,48.886,1.45);for(let u0=0;u0<8;u0++){const h0=4.4+u0*5.39;v0?(r0(u0>5?q:B,h0,h0+2.335,1.707),m0(u0%2?A:c,h0+2.27,.21,1.863)):(r0(l0?N:r,h0,h0+2.43,1.569),m0(l0?L:f,h0+2.94,.343,1.79))}if(l0){d0(N,4,44.97,1.818,11.54,1);for(let u0=0;u0<13;u0++)r0(B,17+u0*2.14,17.32+u0*2.14,1.829)}if(x0&&(r0(r,4,44,1.933),d0(L,4,44,2.14,6.81,.875),G===10))for(const u0 of[.018,.504]){r0(C,13,40,2.36,u0,u0+.448),r0(h,13.56,39.44,2.49,u0+.008,u0+.441),r0(u0<.1?c:w,14.13,38.509,2.575,u0+.021,u0+.428);for(let h0=0;h0<7;h0++)r0(u0<.1?L:b,16.43+h0*2.245,17.1+h0*2.245,2.829,u0+.062,u0+.391)}if(v0&&(d0(f,6,44,1.588,2.4,.143),d0(c,4,27.46,1.952,8.66,1.24)),r0(v0?q:B,44.03,49.741,2.09),m0(A,49.66,.416,2.198),m0(c,44.05,.329,2.194),G===8){r0(w,17,44,2.22,.27,.89),d0(f,17,44,2.42,3.42,.197);for(let u0=18;u0<44;u0+=2.28)m0(a,u0,.236,2.59,.27,.89)}G===10&&(z(N,E,"正大广场",.59,.893,44.91,3.99,2.39,.519),z(A,E,"SUPER BRAND MALL",.103,.519,45.91,2.07,2.39,.331))}),K.length=0,K.push(...j.filter(G=>G.i>=17),...j.filter(G=>G.i<7));const F=_(0,K.length);z(N,F,"正大广场",.36,.623,45.03,3.89,2.71,.564),z(A,F,"SUPER BRAND MALL",.292,.695,39.86,2.189,2.311,.343);const V=t(5670326,1123131),c0=t(9022920,1582909,!0),o0=(G,H)=>u(-499,65,52.23+7.34*(1-H*H)).add(s(.464,G,0,H*30.86));for(const G of[-1,1]){const H=(E,r0,m0)=>u(-499,65,48.621).add(s(.464,E,m0,r0));for(let E=0;E<5;E++){const r0=G*(46+E*4.36);for(const m0 of[-15,9]){n(b,H(r0,m0,1),H(r0,m0+9,1),3.82,1.77),n(f,H(r0,m0,1.98),H(r0,m0+9,1.98),3.94,.246);for(const d0 of[2.42,6.58]){const v0=H(r0,m0+d0,2.13);o(h,16,l0=>[s(l0,1.58,.03).add(v0),s(l0,.071,.03).add(v0)]);for(let l0=0;l0<6;l0++)y(b,s(l0*Math.PI/3,.12,.103).add(v0),s(l0*Math.PI/3+.18,1.44,.103).add(v0),.243)}}}}for(let G=0;G<22;G++){const H=G/11-1,E=(G+1)/11-1;for(let r0=-5;r0<5;r0++){const m0=r0*8.52,d0=m0+8.52;d(G%4?V:c0,o0(m0,H),o0(d0,H),o0(d0,E),o0(m0,E)),y(f,o0(m0,H),o0(m0,E),.19)}y(f,o0(-42.6,H),o0(42.6,H),.197);for(const r0 of[-42.6,42.6])y(a,o0(r0,H),o0(r0,E),.482),d(V,o0(r0,H),o0(r0,E),o0(r0,E).setY(48),o0(r0,H).setY(48))}for(const G of[-1,1]){const H=o0(-42.6,G),E=o0(42.6,G);d(V,H,E,E.clone().setY(48),H.clone().setY(48)),y(v,H,E,.611)}{const G=u(-578,58,48.44);o(C,32,H=>[s(H,16,0).add(G),s(H,14,2.23).add(G)]),o(c0,32,H=>[s(H,14,2.23).add(G),s(H,0,4.22).add(G)])}}function Oo({beam:n,band:o,face:d,point:s,rise:e,finish:t}){const{cos:i,sin:f,PI:h}=Math,r=2*h,a=(w,j,F)=>s(0,w,F,j),l=(w,j,F=0)=>(V,c0,o0)=>s(F,V,o0,c0).add(a(w,j,0)),A=t(15197662),v=t(14010297),k=t(15455931),p=t(12884352,1839115),C=t(10647655),c=t(7553585),b=t(6438968),g=t(12240073),u=t(5727857),S=t(3167849,528933,!0),y=t(9618645,1061711,!0),x=t(1993835,1191988,!0),T=t(2375756),Z=t(14989151,5517065),U=t(9592875),z=t(15978368,7882265),D=t(16047277,15838037),I=t(15723747,11064049),W=t(12289626,5515281),Y=t(12948579,6698785),s0=t(11631702,5253136),Q=t(9545126),p0=t(22935,467788,!0),f0=t(1137816,268344,"window"),J=[t(3557461,660254,!0),t(5862010,989992,!0),t(6453377,14191428,!0),t(3623256,6897445,!0)];function e0(w,j,F,V,c0,o0,G=0){d(w,j(F,G,c0),j(V,G,c0),j(V,G,o0),j(F,G,o0),!1)}function X(w,j,F,V=F,c0=!1){for(let o0=0;o0<j.length-(c0?0:1);o0++)n(w,j[o0],j[(o0+1)%j.length],F,V)}function t0(w,j,F,V,c0,o0,G=64){o(w,G,H=>[s(H,V-c0,F).add(j),s(H,V,F).add(j),s(H,V,F+o0).add(j),s(H,V-c0,F+o0).add(j)])}const K=(w,j,F=41.98)=>s(2.317+w*(3.71-2.317)/36,F,j).add(a(-433.79,-164.81,0));for(let w=0;w<36;w++){for(const[j,F,V]of[[U,158.7,160],[T,160,168.2],[Z,168.2,170],[z,170,188.97]])d(j,K(w,F),K(w+1,F),K(w+1,V),K(w,V),!1);for(const j of[160.8,164.6])n(Z,K(w,j,42.07),K(w+1,j,42.07),.21,.31);n(U,K(w,160,42.05),K(w,168.22,42.05),.13),n(Z,K(w,170,42.04),K(w,188.91,42.04),.085),w%2===0&&n(U,K(w,13,41.79),K(w,158.82,41.79),.24),d(Z,K(w,189.11,42.1),K(w+1,189.11,42.1),K(w+1,189.11,38.1),K(w,189.11,38.1))}for(const[w,j]of[[11,Z],[13,D],[159.1,Z],[168.63,Z],[188.59,D]])X(j,Array.from({length:37},(F,V)=>K(V,w,42.06)),.53,.59);for(const w of[0,36])n(T,K(w,8),K(w,188.98),1.54),n(Z,K(w,8,42.61),K(w,188.98,42.61),.52);const _=l(-542.965,-39.798,.462);for(let w=0;w<4;w++){const j=w%2?25.97:18.66,F=w%2?18.92:26.23,V=(G,H,E)=>s(.462+w*h/2,F+H,E,G).add(a(-542.965,-39.798,0)),c0=w%2?12:8,o0=(j-2.14)*2/c0;e0(p,V,-j,j,8,178.1);for(let G=0;G<c0;G++){const H=-j+2.14+(G+.5)*o0;for(let r0=0;r0<32;r0++){const m0=16.2+r0*4.39,d0=(G*433+r0*73+G*r0*97+w*29)%89,v0=J[d0<17?2:d0<28?3:d0%2];e0(C,V,H-1.42,H+1.42,m0-.25,m0+2.81,.11),e0(v0,V,H-1.21,H+1.21,m0,m0+2.57,.22),e0(k,V,H-1.33,H+1.33,m0-.13,m0+.07,.29)}e0(S,V,H-o0*.44,H+o0*.44,158.6,175.98,.23);const E=H-o0*.5;n(C,V(E,.34,14.6),V(E,.34,158.43),.56),n(v,V(E,.75,158),V(E,.75,176.54),1.32),n(D,V(E,1.5,158.9),V(E,1.5,173.4),.31)}for(const G of[-1,1]){const H=G*(j-1.16);n(C,V(H,.23,13.3),V(H,.23,177.3),1.33),n(p,V(H,.67,13.3),V(H,.67,177.3),.97)}for(const[G,H]of[[C,13.9],[k,15],[C,157.3],[c,158.5],[c,176.79],[D,177.69]])n(G,V(-j-.48,.45,H),V(j+.48,.45,H),1.72,.75)}for(const w of[-1,1]){d(b,_(-26.8,w*19.6,178),_(26.8,w*19.6,178),_(13.3,w*7.3,187),_(-13.3,w*7.3,187)),d(c,_(w*26.8,-19.6,178),_(w*26.8,19.6,178),_(w*13.3,7.3,187),_(w*13.3,-7.3,187));for(const j of[-1,1])n(c,_(w*26.8,j*19.6,178),_(w*13.3,j*7.3,187),.83)}n(b,_(-13.4,0,187),_(13.4,0,187),14.72,.55);for(const[w,j,F,V]of[[[-429,29.47],[-411.32,3.57],179.7,167.6],[[-403.66,3.23],[-404,-23.33],167.8,177.5]]){const c0=a(...w,0),o0=a(...j,0),G=e(c0,F),H=e(o0,V);d(x,e(c0,153),e(o0,153),H,G),n(z,G,H,.64,.73);for(let E=0;E<=14;E++){const r0=c0.clone().lerp(o0,E/14);n(E===0||E===14?y:g,e(r0,E===0||E===14?12:153),G.clone().lerp(H,E/14),E===0||E===14?.97:.155)}n(I,e(c0,155),e(o0,155),.26,.38)}const R=l(-751.9,404.7,.944),P=10,m=8.53;for(let w=0;w<P;w++){const j=(w-P/2)*m;e0(v,R,j,j+m,4.7,39.51,5),e0(S,R,j+.91,j+m-.91,6.6,31.18,5.28),n(A,R(j,5.4,4.18),R(j,5.4,38.36),1.43),n(I,R(j,6.15,6.9),R(j,6.15,36),.27);const F=(V,c0)=>R(j+m/2+c0*i(h*V/12),5.49,31.17+c0*f(h*V/12));for(let V=0;V<12;V++)d(S,R(j+m/2,5.38,30.84),F(V,3.41),F(V+.5,3.41),F(V+1,3.41)),n(A,F(V,3.45),F(V+1,3.45),.63);for(const V of[15.16,24.75,31.26])n(g,R(j+.48,5.59,V),R(j+m-.48,5.59,V),.51,.52);for(const V of[-1.66,0,1.66])n(g,R(j+m/2+V,5.51,6.74),R(j+m/2+V,5.51,33.9),.16)}n(v,R(-43,-5,39.3),R(43,-5,39.3),21.55,.72),n(z,R(-43,6,37.94),R(43,6,37.94),1.3,.71);for(const w of[-42.6,42.6])n(v,R(w,-15,21.86),R(w,5.2,21.86),1,34.94);const M=[[[-18,35],[8,37],[31,30],[42,11],[53,11],[36,-11],[33,-26],[18,-35],[11,-13],[9,3],[-9,7],[-17,18]],[[-10,36],[-3,47],[17,57],[7,63],[25,70],[40,60],[90,78],[173,65],[154,56],[135,44],[119,24],[105,17],[105,1],[88,24],[77,9],[64,25],[48,15],[36,33],[20,39]],[[111,-21],[135,-10],[154,-24],[147,-40],[128,-32],[116,-36]],[[-168,68],[-135,70],[-105,79],[-82,67],[-57,49],[-79,39],[-81,24],[-97,27],[-80,8],[-103,16],[-118,31],[-125,54]],[[-81,9],[-69,12],[-48,0],[-36,-6],[-48,-26],[-65,-53],[-73,-39],[-71,-19]],[[-56,81],[-20,81],[-41,60],[-56,66]]];function L(w,j){return M.some(F=>{let V=!1;for(let c0=0,o0=F.length-1;c0<F.length;o0=c0++){const[G,H]=F[c0],[E,r0]=F[o0];H>j!=r0>j&&w<(E-G)*(j-H)/(r0-H)+G&&(V=!V)}return V})}for(const[w,j,F,V,c0]of[[-780,335,30.2,21.13,-78],[-707.6,435,34,25.56,79]]){const o0=a(w,j,0),G=(E,r0)=>{const m0=r0*h/180;return s(3.74+(E-c0)*h/180,(V+.25)*i(m0),F+(V+.25)*f(m0)).add(o0)};for(let E=-180;E<180;E+=5)for(let r0=-30;r0<80;r0+=5)L(E+2.5,r0+2.5)&&d([W,Y,s0,Y][Math.abs((E+3*r0)/5)%4],G(E,r0),G(E+4.76,r0),G(E+4.76,r0+4.76),G(E,r0+4.76));const H=F-V*.53;for(const E of[5.1,H-4.15,H])t0(A,o0,E,V*.99,3.52,.87,64),t0(I,o0,E+.81,V*.98,.41,.18,64);o(x,64,E=>[s(E,V*.943,5.36).add(o0),s(E,V*.943,H).add(o0)]);for(let E=0;E<32;E++){const r0=E*r/32;n(g,s(r0,V*.95,5.41).add(o0),s(r0,V*.95,H).add(o0),.35)}}const N=l(-810.12,248.67,-h/2);for(const[w,j]of[[10.6,16.97],[18.24,31.92]]){e0(y,N,-25.98,25.98,w,j,-.25);for(let F=-7;F<=7;F++)n(u,N(F*3.7,-.37,w),N(F*3.7,-.37,j),.112)}for(const w of[10.08,17.55,32.65,34.19])n(A,N(-27.63,0,w),N(27.63,0,w),3.82,1.43);for(const w of[-26.71,26.71])n(A,N(w,-.24,4),N(w,-.24,34.65),1.75);for(let w=-43;w<=43;w++)n(A,N(w*.594,-.4,4),N(w*.594,-.4,10),.23);n(A,a(-790,226,37.75),a(-790,237,37.75),10.4,8.7),n(A,a(-801,279,19),a(-759,301,19),3.6,31.1);for(let w=0;w<8;w++)n(D,a(-795+4.3*w,282.1+w*2.26,14+w%3*4.3),a(-793.2+4.3*w,283.1+w*2.26,14+w%3*4.3),.68,.47);const B=a(-544.82,212.94,0);for(const w of[132.21,151.99,165.67,169.22,174.68])t0(w===174.68?D:g,B,w,11.18,1.6,.7,36);for(let w=0;w<18;w++){const j=w*r/18;n(g,s(j,11,150.1).add(B),s(j,11,174.7).add(B),.34),w%2===0&&n(z,s(j,10.75,174.79).add(B),a(-545,212,181.57),.42)}for(const[w,j]of[[[-562.5,214.61],[-554.1,198.45]],[[-535.75,227.82],[-527.72,211.53]]]){const F=a(...w,0),V=a(...j,0),c0=F.x<-550?-1:1;for(let o0=0;o0<=6;o0++){const G=F.clone().lerp(V,o0/6).add(s(.46,c0*.6,0));n(o0%3?v:k,e(G,130.4),e(G,152.6),o0%3?.51:1.66)}}const q=[[-302.5,646.07],[-300.95,637.61],[-294.38,627.71],[-288,632.43],[-268.29,608],[-241.65,629.95],[-263.8,656.96],[-270,662.65],[-281,667.1],[-291,664.04],[-298.97,657.72]];for(let w=0;w<q.length;w++){const j=a(...q[w],0),F=a(...q[(w+1)%q.length],0),V=a(-283,647,0),c0=(H,E)=>e(V.clone().lerp(H,1.058),E),o0=(H,E)=>e(V.clone().lerp(H,E),84),G=w<2||w>=6;if(d(u,o0(j,.64),o0(F,.64),o0(F,.005),o0(j,.005)),d(G?p0:u,c0(j,77.8),c0(F,77.8),o0(F,.64),o0(j,.64)),G){d(f0,c0(j,10),c0(F,10),c0(F,77.8),c0(j,77.8)),n(T,c0(j,10),c0(j,78),.29),n(y,c0(j,77.8),o0(j,.64),.53);for(const H of[10,77.8])n(I,c0(j,H),c0(F,H),.48,.33)}else for(let H=0;H<16;H++)n(Q,c0(j,12.4+H*4.13),c0(F,12.4+H*4.13),1.35,1.52)}}function $o({face:n,beam:o,point:d,rim:s,band:e,rise:t,finish:i}){const f=2*Math.PI,{cos:h,exp:r}=Math,a=144,l=i(6784924,0,"spiral"),A=i(12371662,3814445),v=i(9940924,1388356),k=i(8890299,5358847),p=i(15000801,16768417),C=i(5466482,1127506),c=i(2109244),b=i(3494503,1117707,!0),g=i(4676453),u=i(7901341),S=i(4479334,2498580),y=z=>632-19.6*z-2.1*Math.sin(f*z);function x(z,D,I=0){const W=z*f,s0=51.2*r(-962e-6*D)*(1+.087*h(3*W)+.011*h(6*W)+.005*h(9*W))+I+2.1*r(-z*12)-2.23*r((z-1)*16);return d(1.253+W+Math.min(D,605)*f/(3*605),s0,D)}function T(z,D,I=a,W=!1){let Y=D(0);for(let s0=1;s0<=I;s0++){const Q=D(s0/I);for(let p0=1;p0<Y.length;p0++)n(z,Y[p0-1],Q[p0-1],Q[p0],Y[p0],W?!1:void 0);Y=Q}}const Z=[0,...Array.from({length:72},(z,D)=>(D+1)*8),580,586,592,598],U=(z,D)=>D<Z.length?Z[D]:y(z);for(let z=0;z<Z.length;z++){const D=Q=>U(Q,z),I=Q=>U(Q,z+1);T(l,Q=>[x(Q,D(Q)),x(Q,I(Q))],a,!0);const W=D(0),Y=I(0),s0=I(1);n(c,x(0,W),x(1,W),x(1,s0),x(0,Y),!1);for(const Q of[0,.0038,.994,1])o(Q===0?A:Q===1?c:v,x(Q,W,.12),x(Q,I(Q),.12),Q===0?.66:.4,.48)}for(const z of[7,82,152,226,302,378,454,522,574]){for(const[D,I,W,Y]of[[S,0,.63,.14],[C,.63,2.46,.08],[v,3.09,.37,.2],[A,4.8,.28,.21]])T(D,s0=>[x(s0,z+I,Y),x(s0,z+I+W,Y)],a,!0);for(const D of[1.2,2.05,2.89])T(u,I=>[x(I,z+D,.17),x(I,z+D+.1,.17)])}for(const[z,D,I,W]of[[A,0,.52,.38],[p,-.54,.43,.21],[C,-1.1,.4,.2],[v,-2,.53,.16],[k,-3.3,.45,.15],[S,-6.9,.42,.14]])T(z,Y=>{const s0=y(Y)+D;return[x(Y,s0-W,-.9),x(Y,s0-W,I),x(Y,s0,I),x(Y,D===0?s0-.48:s0,D===0?-2.86:-.55)]});for(let z=0;z<a;z++){const D=z/a,I=(z+1)/a,W=y(D);for(const p0 of[-.22,-2.4]){const f0=x(D,W-.49,p0),J=x(I,y(I)-.49,p0);o(c,f0,J,.2,.13),o(v,t(f0,.49),t(J,.49),.086),o(S,t(f0,.32),t(J,.32),.094),z%2===0&&o(v,f0,t(f0,.49),.072)}const Y=x(D,W,-2.81);o(c,Y,x(D,W,-.03),.061,.045),z%3===0&&(o(u,x(D,W,-2.92),x(D,W-1.75,-3.19),.2),o(C,x(D,W-1.75,-3.19),x(D,W-2.6,-1.74),.21));const s0=x(D,580,-1.95),Q=x(D,W-.36,-1.95);if(o(v,x(D,W-2.3,.14),x(D,W,.14),.11),z%2===0&&(o(z%6===0?A:C,s0,Q,z%6===0?.42:.22,.37),o(v,x(D,W-1.2,-2.16),x(D,W-.37,-.31),.17),o(S,s0,d(1.253+D*f+2.094,14.48,580),.46)),z%6===0)for(let p0=0;p0<3;p0++){const f0=(J,e0)=>x(J,580+(y(J)-580)*e0/3,-1.84);o(C,f0(D,p0),f0(D+6/a,p0+1),.21),o(C,f0(D,p0+1),f0(D+6/a,p0),.21)}for(let p0=0;p0<10;p0++){const f0=580+p0*5.2;if(f0>W-1)break;const J=p0%2?-2.02:-2.22;n(p0%2?C:v,x(D,f0,J),x(I,f0,J),x(I,f0+.24,J),x(D,f0+.24,J),!1)}for(let p0=0;p0<6;p0++){const f0=580+(W-580)*p0/6,J=580+(W-580)*(p0+1)/6;o(u,x(D,f0,.09),x(D,J,.09),.092,.105)}}T(c,z=>[x(z,579.12,-.22),d(1.253+z*f+2.094,13,579.12)]),T(S,z=>[x(z,y(z)-.12,-2.81),x(z,y(z)-1.9,-2.81)]);for(const z of[2.72,2.48,.49])T(v,D=>[x(D,y(D)-.23,-z),x(D,y(D)-.23,-z-.088)]);for(const[z,D,I,W]of[[579,14.79,5,S],[584,14.95,.39,A],[584.39,14.68,.91,C],[585.3,14.98,.32,u],[585.62,14.97,.16,g],[585.78,4.07,.25,c]])e(W,96,Y=>[d(Y,D,z),d(Y,D,z+I),d(Y,.016,z+I)]);s(v,586.44,14.31,.11,.13);for(let z=0;z<64;z++){const D=f*z/64;if(o(v,d(D,14.25,585.7),d(D,14.25,586.48),.061),z%4===0){const I=d(D,11.3,585.85);o(u,I,t(I,.84),1.33,1.33),o(g,t(I,.83),t(I,.93),1.05,1.05)}}for(const[z,D,I]of[[0,58,17],[17,56,8],[25,53,6]]){e(b,128,W=>[d(W,D,z),d(W,D,z+I)]),s(v,z+I-.34,D+.18,.36,D-38,128);for(let W=0;W<128;W++)o(A,d(W*f/128,D,z),d(W*f/128,D,z+I),.21)}}const Xo=`// Vertical glazing outside the circular concrete core. Work in cylindrical
// coordinates so highlights run across faces without faceted diagonal bands.
vec3 towerGlass(vec3 pos,vec3 d,vec3 flatNormal,float sun) {
  vec3 p=pos-vec3(120.6,4.,269.);
  float a=atan(-p.z,p.x);
  float phi=a-1.253-min(p.y,605.)*(2.*PI/(3.*605.));
  float u=fract(phi/(2.*PI));
  float shape=1.+.087*cos(3.*phi)+.011*cos(6.*phi)+.005*cos(9.*phi);
  float dr=(-.261*sin(3.*phi)-.066*sin(6.*phi)-.045*sin(9.*phi))/shape;
  dr-=.087*exp(-12.*u)+.115*exp(16.*(u-1.));
  float normalAngle=a-atan(dr);
  vec3 normal=normalize(vec3(cos(normalAngle),length(p.xz)*(.00096+.003462*dr*step(p.y,605.)),-sin(normalAngle)));
  bool inside=dot(d,normal)>0.;
  vec2 uv=vec2(u*144.,p.y/4.);
  vec2 size=max(fwidth(uv),vec2(.00001));
  vec2 cell=fract(uv),id=floor(uv);
  vec2 border=min(cell,1.-cell);
  vec2 line=(1.-smoothstep(vec2(.023,.017)-.5*size,vec2(.023,.017)+.5*size,border))*min(vec2(1.),vec2(.046,.034)/size);
  float panel=max(line.x,line.y);
  float floorBand=(1.-smoothstep(.084-.5*size.y,.084+.5*size.y,cell.y))*min(1.,.12/size.y);
  float detail=1.-smoothstep(.39,1.15,max(size.x,size.y));
  float rng=hash21(id);
  vec3 n=normalize(mix(normal,flatNormal,.038*detail));
  vec3 refl=reflect(d,n);
  float fresnel=pow(1.-abs(dot(d,n)),3.);
  vec2 sampleUv=vec2(atan(refl.z,refl.x)/(2.*PI)+.5,.5-asin(clamp(refl.y,-1.,1.))/PI);
  vec3 city=textureLod(uEnv,sampleUv,2.1+1.3*(1.-detail)).rgb;
  vec3 sky=dome(refl);
  vec3 reflection=mix(city,sky,smoothstep(-.21,.12,refl.y+.0003*p.y-.09));
  float luma=dot(city,vec3(.299,.587,.114));
  vec3 altitude=mix(vec3(.17,.24,.325),vec3(.51,.66,.74),luma);
  reflection=mix(reflection,altitude,(1.-smoothstep(-.35,.04,refl.y))*.79);
  float vertical=cos(3.*phi+.3);
  float facing=max(0.,dot(n,disk));
  float shine=max(0.,dot(refl,disk));
  vec3 day=mix(vec3(.128,.222,.287),reflection*vec3(.77,.89,.974),.57+.161*fresnel+.14*facing);
  day*=.955+.11*vertical+.19*facing+detail*.085*(rng-.5);
  day+=vec3(.91,.9,.88)*(.22*pow(shine,24.)+.84*pow(shine,142.))*sun;
  day*=1.-.27*floorBand;
  day=mix(day,vec3(.62,.707,.755)*(.67+.29*facing),panel*.83);
  float seam=smoothstep(.006,.018,min(u,1.-u));
  if(inside)day=day*vec3(.63,.68,.71)+vec3(.089,.104,.118);
  if(uAnime){
    float tint=cel(facing*sun);
    vec3 ink=mix(vec3(.087,.304,.595),vec3(.318,.817,.945),tint);
    vec3 cloud=dome(normalize(vec3(refl.x,refl.y+.23+.065*vertical,refl.z)));
    float sheen=smoothstep(.44,.48,vertical)-smoothstep(.77,.80,vertical);
    vec3 enamel=(.62*ink+.45*cloud*vec3(.78,.976,1.))*(.95-.162*floorBand);
    enamel+=vec3(.175,.15,.113)*(sheen+.73*smoothstep(.78,.79,fresnel));
    enamel+=vec3(.54,.49,.38)*smoothstep(.93,.948,shine)*sun;
    enamel=mix(enamel,vec3(.829,.95,1.),panel*.66);
    day=mix(day,enamel,inside?.32:.72);
  }
  day*=.48+.52*seam;
  float suite=hash21(floor(vec2(id.x*.224,id.y)));
  float row=hash21(vec2(1.,id.y));
  float floorGlow=step(.64,row)*(.20+.52*suite)*(.29+.71*step(.39,suite));
  float light=mix(.084+floorGlow,step(.56,suite)*(.58+.42*rng),detail);
  vec3 night=vec3(.051,.082,.132)+reflection*vec3(.084,.127,.16);
  night+=mix(vec3(.48,.67,.9),vec3(.99,.714,.37),step(.73,suite))*light*(1.-panel)*(1.-floorBand)*.8;
  // A narrow amber line winds around the blue city reflections.
  night+=vec3(.105,.143,.207)*(.7+.5*vertical)+vec3(.92,.63,.34)*(1.-smoothstep(.001,.008,min(u,1.-u)));
  night+=vec3(.53,.36,.22)*smoothstep(.85,1.,row)*floorBand;
  float arc=.54+.39*cos(phi*2.+p.y*.015-uTime*.32);
  vec3 crown=mix(vec3(.10,.30,.58),vec3(.48,.77,.93),arc);
  night=mix(night,crown*(.8+.17*rng*detail-.34*panel),smoothstep(544.,586.,p.y));
  if(inside)night*=.42;
  return mix(day,night,uNight);
}
`;function Yo({beam:n,rim:o,band:d,face:s,point:e,rise:t,finish:i}){const{PI:f,sin:h,cos:r,sqrt:a}=Math,l=f*2,A=i(15065820,1711668),v=i(13221294,2236734),k=i(10129284),p=i(11911114,1317942),C=i(13949663,2040377),c=i(15328991,2431788),b=i(5529708),g=i(9016220),u=i(3618884),S=i(15127472,15842170),y=i(14279663,9679871),x=i(13266316,16732035),T=i(9451865,10099529),Z=i(15527150,16772832),U=i(1979460,1384518,!0),z=i(4744052,2235434,!0),D=i(5599354,11365426,!0),I=i(7902547),W=i(4417081),Y=[12342134,11882610,13662608,12081267,11421801,12407668,12868738,11157864,13134979].map((P,m)=>i(P,[11607392,10755675,13382514,10034504][m%4],"ruby")),s0=e(0,0,0);function Q(P,m,M=64,L=s0){d(P,M,N=>m.map(([B,q])=>e(N,q,B).add(L)))}function p0(P,m,M,L,N=L,B=24){const q=M.clone().sub(m).normalize(),w=e(0,0,1).cross(q);w.lengthSq()<1e-8&&w.set(1,0,0),w.normalize();const j=q.clone().cross(w);d(P,B,F=>{const V=w.clone().multiplyScalar(r(F)).addScaledVector(j,h(F));return[m.clone().addScaledVector(V,L),M.clone().addScaledVector(V,N)]})}const f0=(P,m)=>a(Math.max(.002,P*P-m*m));function J(P,m,M,L,N,B,q=56){const w=Math.asin(L/M),j=Math.asin(N/M),F=Array.from({length:B+1},(V,c0)=>{const o0=w+(j-w)*c0/B;return[h(o0)*M,Math.max(.018,r(o0)*M)]});Q(P,F,q,m)}function e0(P,m,M,L,N,B=.032){const q=M.clone().sub(m),w=M.clone().add(m).multiplyScalar(.5).sub(L).normalize(),j=w.clone().cross(q).setLength(N/2);w.multiplyScalar(B);const F=m.clone().add(w),V=M.clone().add(w);s(P,F.clone().add(j),V.clone().add(j),V.sub(j),F.sub(j),!0)}function X(P,m,M,L,N,B){const q=e(0,0,P),w=(F,V,c0,o0)=>{s(Y[o0%Y.length],F,V,V.clone().lerp(c0,.5),c0,!1)},j=(F,V)=>{const c0=M+(L-M)*V/N;return e((F+.5*(V&1))*l/B,f0(m,c0-P),c0)};for(let F=0;F<N;F++)for(let V=0;V<B;V++){const c0=j(V,F),o0=j(V+1,F),G=j(V+1,F+1),H=j(V,F+1),E=(V*31+F*337+V*F*29)%83;F&1?(w(c0,o0,G,E),w(c0,G,H,E+5),e0(c,c0,G,q,.088)):(w(o0,H,c0,E),w(o0,G,H,E+4),e0(c,o0,H,q,.088)),e0(c,c0,H,q,.092),e0(p,c0,o0,q,.079)}}function t0(P,m,M,L,N,B,q){const w=e(0,0,P),j=(F,V)=>{const c0=M+(L-M)*V/N;return e(F*l/B,f0(m,c0-P),c0)};for(let F=0;F<N;F++)for(let V=0;V<B;V++){const c0=j(V,F),o0=j(V+1,F),G=j(V,F+1);s(q,c0,o0,j(V+1,F+1),G,!1),e0(g,c0,o0,w,.046),e0(g,c0,G,w,.045)}}function K(P,m,M,L,N,B=.115){for(let q=0;q<N;q++){const w=q*l/N,j=(q+1)*l/N,F=e(w,M,P),V=e(w,L,m);s(q*29%17<3?D:q%5===3?z:U,F,e(j,M,P),e(j,L,m),V,!1),n(p,F,V,B)}}Q(g,[[0,79.2],[1.2,79.2],[1.2,67],[3.05,65],[3.05,29]],96),Q(W,[[1.26,76],[1.26,69]],96),Q(I,[[3.08,62],[3.08,36]],96);for(const P of[36,48,61.9,66.7])o(C,P>65?1.29:3.08,P,.23,.38,96);for(let P=0;P<24;P++){const m=P*l/24;n(A,e(m,35,3.19),e(m,63,3.19),P%4===0?2.6:.51,.16),P%4!==0&&n(W,e(m,51,3.54),e(m+l/28,51,3.54),1.65,.81)}const _=-49.2*f/180;for(const P of[_,_+1.75,_+3.64]){const m=(M,L,N)=>e(P+(M/28-.5)*.97,L,N);for(let M=0;M<28;M++){const L=P+(M/28-.5)*.97;n(g,e(L,70,8.58),e(L,70,10.74),.154),n(p,m(M,70,8.57),m(M+1,70,8.57),.23,.25),n(g,m(M,70,8.62),m(M+1,70,10.53),.116),n(S,m(M,70.07,10.3),m(M+1,70.07,10.3),.16,.12),M%4===0&&n(p,m(M,66,7.13),m(M,70,8.61),.28),s(z,m(M,34,8),m(M+1,34,8),m(M+1,70,10.84),m(M,70,10.84),!1),n(c,m(M,34,8.12),m(M,70,10.96),.19),n(p,m(M,70,10.74),m(M+1,70,10.74),.36,.65),M%4===0&&n(p,m(M,66,1),m(M,66,10.63),.61);for(const N of[44,55,65])n(A,m(M,N,8.2+(N-34)*.079),m(M+1,N,8.2+(N-34)*.079),.17)}}K(2.6,13,32,31.8,80),Q(p,[[12.7,33],[13.4,33],[15.1,27],[15.1,.01]],96);for(const P of[17.86,24,26.6])o(g,15.12,P,.15,.34,72);for(let P=0;P<24;P++){const m=P*l/24;n(C,e(m,17.56,15.16),e(m,26.71,15.16),.16,.15)}for(let P=0;P<28;P++){const m=P*l/28;n(A,e(m,32.45,3),e(m,32.45,12.86),1.21);for(let M=0;M<6;M++){const L=N=>e(m+l/28*(N/6),32.55,9.2+3.08*h(N*f/6));n(A,L(M),L(M+1),.67,1.21)}}const R=P=>_+P*l/3;for(let P=0;P<3;P++){const m=R(P),M=m+f/3,L=e(M,10.2,0);p0(v,L,t(L,278),4.5,4.5,40);for(let j=18;j<254;j+=4.6)j>74&&j<111||Q(k,[[j,4.538],[j+.048,4.538]],32,L);const N=j=>e(m,58.2-j/a(3),j);p0(v,N(0),N(94),3.5,3.5,36),p0(v,e(m,12.3,13.8),N(39),2.25,2.17);const B=N(39);J(C,B,5.76,-5.76,5.76,14,36);for(const j of[-3,0,3])Q(g,[[j,f0(5.8,j)],[j+.068,f0(5.8,j+.068)]],36,B);Q(p,[[1,4.31],[3.2,4.31],[3.65,3.81]],32,e(m,57.21,0));const q=e(M,10.2,39),w=e(M+l/3,10.2,39);n(v,q,w,5.1,5.64)}p0(U,e(0,0,14),e(0,0,71),3.85);for(let P=0;P<12;P++)n(C,e(P*l/12,3.85,15),e(P*l/12,3.85,69),.21);for(let P=0;P<5;P++){const m=141.5+P*22.5;J(p,e(0,0,m),6,-6,6,16,36);for(let M=0;M<3;M++){const L=R(M);for(const[N,B,q]of[[-2.87,-1.1,v],[-1.1,.91,T],[.91,2.86,v]]){const w=j=>e(L,6.82,m+(N+B)/2,j);n(q,w(-8.47),w(8.47),4.51,B-N);for(const j of[-1,1])n(q,e(L,8.82,m+(N+B)/2,2.73*j),e(L,10.14,m+(N+B)/2,6.82*j),.57,B-N)}for(let N=-2;N<=2;N++)n(C,e(L,9.16,m-1.11,N*1.26),e(L,9.16,m+.94,N*1.26),.12);n(u,e(L,9.17,m+2.88,-5.4),e(L,9.17,m+2.88,5.4),.39,.19);for(const N of[-1.1,.94])n(p,e(L,9.16,m+N,-4.86),e(L,9.16,m+N,4.86),.26,.138);for(const N of[-.38,0,.38]){const B=q=>e(L+N,6.04*r(q),m+6.04*h(q));for(let q=0;q<4;q++)n(g,B(.49+q*.21),B(.7+q*.21),.12)}}}J(C,e(0,0,93),25,-25,-21,5),t0(93,25,72,87,8,72,C),X(93,25,87,95.46,4,48),K(95.46,98.42,24.69,24.28,96,.105),o(T,95.4,25.1,.37,.6),o(x,95.74,25.08,.11,.56),o(b,98.1,24.72,.34,.63),X(93,25,98.42,105.4,3,48),t0(93,25,105.4,114,6,72,C),J(C,e(0,0,93),25,21,25,5);for(const[P,m,M]of[[82.5,36,.68],[108.65,36,.6]])for(let L=0;L<m;L++){const N=L*l/m,B=f0(25,P-93),q=e(N,B+.09,P),w=(j,F)=>q.clone().add(e(N,-(P-93)/25*h(j)*F,B/25*h(j)*F,r(j)*F));d(u,12,j=>[w(j,M),w(j,.01)]),d(k,12,j=>[w(j,M+.107),w(j,M)])}J(p,e(0,0,272.5),22.5,-22.5,-19.8,4),t0(272.5,22.5,252.7,258.6,5,72,p),o(u,258.48,18.61,.48,1.45),K(258.94,262.47,18.28,20.22,96,.092),o(A,262.42,20.51,1.34,1.43),o(y,263.64,20.57,.21,.46),K(263.8,266.08,20.49,21.56,96,.11),X(272.5,22.5,266.08,292.25,15,48),t0(272.5,22.5,292.25,294.66,4,48,p);for(let P=0;P<48;P++){const m=P*l/48;n(C,e(m,18.25,258.97),e(m+l/96,20.19,262.5),.158),n(c,e(m,10.77,292.25),e(m+l/96,4.7,294.84),.145)}for(let P=0;P<4;P++){const m=290.48+P*.53;o(g,m,f0(22.5,m-272.5)+.23,.152,.59,64)}o(u,294.08,6.53,.59,2.24,48),o(c,294.65,6.12,.19,1.72,48),Q(p,[[292.22,6.31],[295,5.3],[307,4.26],[336,3.98]],48);for(let P=0;P<10;P++){const m=306+P*3.1;o(P%3===0?p:b,m,5.01,.21,1.19,40);for(let M=0;M<20;M++){const L=M*l/20;n(g,e(L,4.78,m),e(L,4.78,m+3.1),.11),n(u,e(L,4.68,m+3.1),e(L+l/20,4.68,m),.077),n(p,e(L,4.78,m),e(L+l/20,4.78,m+3.1),.096)}}for(let P=0;P<28;P++){const m=P*l/28;n(p,e(m,5.47,348.51),e(m,7.14,350.04),.087),n(b,e(m,5.16,306.02),e(m,5.16,307),.11)}o(c,307,5.22,.1,.17,40),J(C,e(0,0,342),8,-8,-3.7,7,40);for(let P=0;P<6;P++){const m=338.3+P*1.29;Q(P===2||P===4?z:Y[P*5%9],[[m,f0(8,m-342)],[m+1.29,f0(8,m+1.29-342)]],40),o(g,m,f0(8,m-342)+.04,.096,.16,40);for(let M=0;M<24;M++){const L=M*l/24;n(p,e(L,f0(8,m-342),m),e(L,f0(8,m+1.29-342),m+1.29),.08)}}J(C,e(0,0,342),8,4.04,8,6,40),o(u,348.08,5.81,.84,2.38,36);for(const[P,m,M,L]of[[348.5,375,3.02,2.49],[375,399,1.69,1.53],[399,436,1.36,1.11],[436,464,.91,.57],[464,467.95,.52,.39]]){p0(b,e(0,0,P),e(0,0,m),M*.85,L*.85,16);const N=Math.ceil((m-P)/3.44),B=(q,w)=>e(l*(q+.5)/8,M+(L-M)*w/N,P+(m-P)*w/N);for(let q=0;q<N;q++)for(let w=0;w<8;w++)n(u,B(w,q),B(w+1,q),.132),n(w%2?c:g,B(w,q),B(w,q+1),.202),n(b,B(w,q),B(w+1,q+1),.099)}o(b,374.6,3.81,.68,2.53,8),o(p,398.9,3.47,.55,2.43,24),o(Z,467.3,.55,.7,.54,12)}function Ho({beam:n,rim:o,band:d,face:s,point:e,rise:t,finish:i}){const f=3.9091954022988507,h=Math.PI*2,r=i(15001312,9593141),a=i(15328989,16037980),l=i(11451587),A=i(8952483),v=i(3754839),k=i(1582901),p=i(16183008,16037224),C=i(16774876,16767872),c=i(12828338,15972448),b=i(4808048,7685145),g=i(4873319),u=i(12040892,8999202),S=i(1783628,264977,!0),y=[4812929,5600649,4351872,5140872,6521235,4021619].map(X=>i(X,0,"window")),x=[2442592,2637907,4349302,3231593].map(X=>i(X,0,"window")),T=[0,h/4,h/2,3*h/4],Z=[-1,1],U=(X,t0,K)=>e(0,X,K,t0),z=[[16,30.6,32.48,4.16,10.52,8.02],[14,29.73,31.5,3.89,10.41,7.92],[12,28.84,30.52,3.63,10.3,7.82],[10,27.9,29.54,3.36,10.19,7.72],[8,26.97,28.45,3.05,10.08,7.62],[7,26.02,27.21,2.72,9.97,7.52],[6,25.15,25.68,2.32,9.86,7.42],[5,24.24,24.15,1.86,9.75,7.32],[4,23.32,22.63,1.37,9.64,7.22],[3,22.41,21.1,.92,9.53,7.12],[2,21.5,19.58,.48,9.42,7.02],[2,20.6,18.04,.16,9.31,6.92]],D=(X,t0,K)=>X.clone().lerp(t0,K),I=(X,t0)=>X.clone().multiplyScalar(1+t0/Math.hypot(X.x,X.z)).setY(X.y),W=(X,t0,K,_,R=!1)=>s(X,t0,K,t(K,_),t(t0,_),R),Y=(X,t0,K,_)=>n(X,t0,t(t0,K),_);function s0(X,t0,K){const[,_,R,P,m,M]=z[X],L=Math.min(R-1.82,_-2.85),N=[[_,_-P],[_,m+2.38],[_-2.38,m],[L,m],[L,M+.68],[R-.34,M+.68],[R+.06,M],[R+.06,M*.74]],B=N.map(([q,w])=>[q,-w]);for(let q=-5;q<=5;q++)B.push([R-(Math.abs(q)%2?.78:.01),M*.74*q/6]);return B.push(...N.reverse(),[_-P,_]),B.map(([q,w])=>e(t0,q,K,w))}function Q(X,t0,K,_,R,P){const m=I(t0,R),M=I(K,R);W(v,t0,m,_,P),W(X,m,M,_,P),W(A,M,K,_,P),s(l,t(t0,_),t(m,_),t(M,_),t(K,_),P)}function p0(X,t0,K,_,R){const m=I(X,.32),M=I(t0,.32);if(W(k,t(m,-.91),t(M,-.91),.48,!1),W(R>=5?C:a,t(m,-.43),t(M,-.43),.46,!1),s(u,t(m,.03),t(M,.03),t(_,.03),t(K,.03),!1),R<5)return;const L=I(m,-.23),N=I(M,-.23);W(l,t(L,.032),t(N,.032),.206,!0),s(r,t(m,.24),t(M,.24),t(N,.24),t(L,.24),!0),W(A,m,M,.24,!0)}let f0=0;for(const[X,[t0]]of z.entries()){const K=t0*f,_=f0+K;for(const R of T){const P=s0(X,R,f0),m=X<z.length-1?s0(X+1,R,_):P.map(M=>I(t(M,K),-2.6));for(let M=0;M<P.length-1;M++){const L=P[M],N=P[M+1],B=L.distanceTo(N),q=M>=7&&M<=18,w=M===0||M===25,F=q?x[(M+X*2)%4]:M===2||M===23||M===3||M===22?S:y[(X+M*3)%y.length];W(F,L,N,K);for(let c0=1;c0<=t0;c0++){const o0=c0*f,G=I(t(L,o0-.176),.069),H=I(t(N,o0-.176),.069);if(W(c0===t0||w?l:A,G,H,.146,!0),!q&&B>=1.4){const E=I(t(L,o0-.67),.036),r0=I(t(N,o0-.67),.036);W(v,E,r0,.489,!0)}}const V=Math.max(1,Math.round(B/1.47));for(let c0=1;c0<V;c0++){const o0=c0/V,G=w&&c0%3===0,H=(G?.164:.066)/B;Q(G?r:l,D(L,N,o0-H),D(L,N,o0+H),K,G?.35:.154,!G)}if(q)M%2===1?Y(X>=7?a:r,I(L,.113),K,.295):Y(v,I(L,.048),K,.125);else{const c0=[0,1,5,6,19,20,24,25].includes(M),o0=c0?.524:.192;if(Y(c0?X>=6?C:a:l,I(L,.161),K,o0),c0&&B>.89){const G=Math.min(.14,.235/B),H=Math.min(.68,.714/B);Q(X>=6?c:r,D(L,N,G),D(L,N,H),K,.396,!1)}}if(p0(t(L,K),t(N,K),m[M],m[M+1],X),X>=8&&(w||M===1||M===24)){const c0=I(t(L,K+.598),-.142),o0=I(t(N,K+.598),-.142);n(l,c0,o0,.079);for(let G=0;G<V;G+=2)Y(A,t(D(c0,o0,G/V),-.582),.586,.095)}}for(const M of[6,20]){const L=P[M],N=M===6?-1:1,B=t(I(L,.176),.07),q=B.clone().add(e(R,0,0,N*.395));Y(r,q,K-.07,.312),Y(X>5?p:a,I(B,.087),K-.07,.162)}if(X===11)for(let M=0;M<P.length-1;M++){const L=m[M],N=m[M+1];s(g,L,N,e(R,0,_),e(R,0,_),!1)}}f0=_}const J=f0;for(const X of T.slice(0,3)){const K=s0(10,X,340.1),_=[K[0],K[1],e(X,21.5,340.1,-8.6),e(X,21.5,340.1,8.6),K[25],K[26]];for(let R=0;R<_.length-1;R++){const P=_[R],m=_[R+1],M=I(P,1.395),L=I(m,1.395);s(S,P,m,L,M,!1),n(r,M,L,.127,.185),n(l,t(M,1.164),t(L,1.164),.085);const N=Math.ceil(M.distanceTo(L)/2.4);for(let B=0;B<N;B++)Y(l,D(M,L,B/N),1.17,.081)}}let e0=J;for(const[X,[t0,K,_]]of[[16.13,6.92,4],[12.51,6.54,3],[8.86,5.64,2]].entries()){for(const R of T){const P=[[-t0,0],[-_-1.27,0],[-_-.16,-1.09]];for(let M=-_;M<=_;M++)P.push([M,-1.09-(Math.abs(M)%2?.897:0)]);P.push([_+.16,-1.09],[_+1.27,0],[t0,0]);const m=e0+K;for(let M=0;M<P.length-1;M++){const[L,N]=P[M],[B,q]=P[M+1],w=e(R,t0+N,e0,L),j=e(R,t0+q,e0,B);W(M%2?S:x[0],w,j,K);const F=t(w,K),V=t(j,K);s(g,F,V,e(R,0,m),e(R,0,m),!1);const c0=Math.max(1,Math.round(w.distanceTo(j)/1.26));for(let E=0;E<c0;E++){const r0=D(w,j,E/c0);if(Y(E%2?l:a,I(r0,.135),K,E%2?.187:.297),E%2===0){const m0=I(t(r0,K),-.114);Y(A,m0,1.024,.094),n(C,t(m0,.912),t(m0,1.085),.252,.186)}}for(let E=1;E<11;E++)W(E%3?A:r,I(t(w,K*E/12),.118),I(t(j,K*E/12),.118),E%3?.115:.182,!0);W(k,I(t(F,-.68),.179),I(t(V,-.68),.179),.47),W(C,I(t(F,-.269),.257),I(t(V,-.269),.257),.361);const o0=I(F,-.114),G=I(V,-.114);s(r,t(o0,.092),t(G,.092),I(t(V,.092),.257),I(t(F,.092),.257)),n(r,t(o0,1.024),t(G,1.024),.099),n(l,t(o0,.6),t(G,.6),.074),n(A,t(o0,.21),t(G,.21),.151);const H=Math.max(1,Math.floor(w.distanceTo(j)/1.3));for(let E=0;E<H;E++){const r0=D(w,j,E/H),m0=D(w,j,(E+1)/H);s(E%2?g:v,I(t(r0,.044),-.24),I(t(m0,.044),-.24),I(t(m0,.044),-.98),I(t(r0,.044),-.98),!0),n(A,I(t(r0,.066),-.24),I(t(r0,.066),-.98),.063)}}if(X<2){const M=(N,B,q)=>e(R,t0-N,m+q,B),L=t0-1.97;n(k,M(1.97,L-.94,.125),M(1.97,L+.94,.125),1.96,.247);for(let N=-1;N<=1;N+=2){const B=L+N*.478;n(l,M(1.97,B-.445,.586),M(1.97,B+.445,.586),1.72,.85),n(v,M(1.97,B-.371,1.022),M(1.97,B+.371,1.022),1.55,.072);for(let q=-4;q<=4;q++)n(A,M(1.97+q*.16,B-.371,1.068),M(1.97+q*.16,B+.371,1.068),.064)}for(const N of Z){n(A,M(2.62,N*(L-1),.204),M(2.62,N*(_+1),.204),.46,.326);for(let B=_+2;B<L-1.79;B+=1.07)n(v,M(2.57,N*B,.381),M(2.57,N*(B+.857),.381),1.2,.182),n(l,M(2.57,N*B,.611),M(2.57,N*(B+.857),.611),1.04,.318),n(k,M(2.57,N*(B+.157),.781),M(2.57,N*(B+.7),.781),.729,.054)}}if(X===0){for(const L of[-.36,.36])n(A,e(R,17.473+L,e0+.154,-12),e(R,17.473+L,e0+.154,12),.129);for(let L=-5;L<=5;L++)n(v,e(R,17.473-.56,e0+.092,L*2.3),e(R,17.473+.56,e0+.092,L*2.3),.114);n(l,e(R,17.473,e0+.417,6.13),e(R,17.473,e0+.417,9.45),1.08,.697),Y(v,e(R,17.473,e0+.578,8.31),1.65,.814),n(r,e(R,17.473,e0+2.23,8.31),e(R,20.66,e0+3.65,15.68),.505,.445)}}e0+=K}for(const X of T){const t0=e0,K=381,_=P=>7.556-3.554*(P-t0)/(K-t0),R=(P,m)=>e(X,_(m)*(1-.155*(1-Math.min(1,Math.abs(P)*4))),m,_(m)*P);for(let P=-6;P<6;P++){const m=P/6,M=(P+1)/6;s(b,R(m,t0),R(M,t0),R(M,K),R(m,K),!1),n(P%3===0?p:r,R(m,t0),R(m,K),P%3===0?.29:.163);for(let L=0;L<14;L++){const N=t0+(K-t0)*L/14;s(L%3===0?a:l,I(R(m,N),.105),I(R(M,N),.105),I(R(M,N+.198),.105),I(R(m,N+.198),.105),!0)}}for(const P of Z){const m=(M,L,N=0)=>e(X,2.42+M*(.69+1.19*L)+N,378.8+14.04*L+M*(.22+1.92*L),P*(.94+M*(2.17+1.19*L)));P===1&&(s(v,m(0,1),m(1,1),e(X,.94,392.84,2.42),e(X,.94,392.84,.94)),Y(C,m(1,1),1.104,.149)),s(b,m(0,0),m(1,0),m(1,1),m(0,1),!1);for(let M=0;M<=(P===1?3:2);M++)n(M===3?p:l,m(M/3,0),m(M/3,1),.255);for(let M=0;M<11;M++){const L=M/11;n(M%3?l:a,m(0,L,.137),m(1,L,.137),.15)}n(r,m(0,1),m(1,1),.234)}}for(const[X,t0,K,_,R]of[[375.43,3.45,383.56,2.92,12],[383.56,2.92,391.57,2.13,11],[391.57,2.13,400.51,1.475,10],[400.51,1.475,413.86,.782,12],[413.86,.782,420.493,.217,6]]){d(v,12,P=>[e(P,t0*.782,X),e(P,_*.782,K)]);for(let P=0;P<8;P++){const m=h*P/8;n(P%2?c:C,e(m,t0,X),e(m,_,K),X<399?.213:.143);for(let M=0;M<R;M+=2){const L=M/R,N=Math.min(1,(M+2)/R);n(l,e(m,t0+(_-t0)*L,X+(K-X)*L),e(m+h/8,t0+(_-t0)*N,X+(K-X)*N),.087)}}for(let P=0;P<R;P++){const m=P/R;o(P%4?r:C,X+(K-X)*m,t0+(_-t0)*m+.061,.134,.445,12)}}n(C,U(0,0,419),U(0,0,420.5),.44);for(const[X,t0,K,_,R]of[[0,5.78,-86.47,-25,61.7],[5.78,21.84,-85.67,-25,60.48],[21.84,26.46,-82,-27,57.4]]){const P=[U(K,-R,X),U(_,-R,X),U(_,R,X),U(K,R,X)];for(let m=0;m<4;m++){const M=P[m],L=P[(m+1)%4],N=t0-X;W(S,M,L,N);const B=Math.ceil(M.distanceTo(L)/2.32);for(let q=0;q<B;q++)Y(l,D(M,L,q/B),N,.19);for(let q=N;q>0;q-=4.014)n(q===N?a:l,t(M,q),t(L,q),.713,.396);for(let q=1;q<4;q++)W(A,I(t(M,N-q*.425),.092),I(t(L,N-q*.425),.092),.133,!0)}s(g,...P.map(m=>t(m,t0-X)),!1)}for(const X of Z)for(let t0=0;t0<5;t0++){const K=U(-72.8,X*(13.66+8.9*t0),26.44);n(l,K,t(K,1.3),6.1,6.54),d(v,16,_=>[e(_,2.54,1.4).add(K),e(_,.12,1.4).add(K)]);for(let _=0;_<8;_++)n(l,e(_*h/8,.32,1.45).add(K),e(_*h/8+.15,2.26,1.45).add(K),.379,.156)}for(const X of Z){for(let t0=0;t0<16;t0++){const K=(_,R)=>e(X*h/4,R,5.289+3.102*Math.sin(Math.PI*_/16),8.32*Math.cos(Math.PI*_/16));s(S,K(t0,32),K(t0+1,32),K(t0+1,46.9),K(t0,46.9),!1),n(l,K(t0,32),K(t0,46.9),.151),n(a,K(t0,46.9),K(t0+1,46.9),.298)}for(const t0 of Z)Y(r,e(X*h/4,45.663,0,t0*8.3),5.652,.697)}}const Zo=`uniform float uTime, uNight;
uniform bool uAnime;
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
/* SKY */
// Two cel boundaries and a narrow rim keep the sun direction consistent
// across architecture, reflective cars and the palm-sized details.
float cel(float level){
 return .21+.46*smoothstep(.045,.086,level)+.33*smoothstep(.552,.594,level);
}
vec3 paintSun(vec3 tint,float level){
 return tint*mix(vec3(.413,.567,.829),vec3(1.31,1.21,1.024),cel(level))
       +vec3(.066,.053,.119)*(1.-cel(level));
}
vec3 dome(vec3 d) {
 if(uAnime)return summerSky(d);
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
 if(uAnime){
   // Keep the four landmark silhouettes legible through the warm air.
   float haze=1.-exp(-r*(.000087+r*.000000070));
   vec3 air=mix(vec3(.455,.827,1.),vec3(.958,.947,.951),smoothstep(780.,5100.,r));
   return mix(color,air,haze);
 }
 float fog=1.-exp(-r*(.000088+r*.000000058));
 return mix(color,mix(mist,dusk,uNight),fog);
}
`,Ko=`uniform sampler2D uSummerSky;

// A circling panorama of original painted cloud banks. Kept separate from
// the blue gradient so the sky stays smooth even in the high-altitude shots.
vec3 summerSky(vec3 d) {
  float h = clamp(d.y, 0., 1.);
  float sun = max(0., dot(d, vec3(-.6392, .7042, .3077)));
  vec3 zenith = mix(vec3(.032,.475,.937), vec3(.091,.237,.755), smoothstep(.32,1.,h));
  vec3 sky = mix(zenith, vec3(.20,.817,.996), exp(-h * 3.65));
  sky = mix(sky, vec3(.995,.952,.912), exp(-h * 9.6));
  sky += vec3(.49,.28,.105) * sun * sun * sun * sun;
  if (h > 0. && h < .832) {
    float azimuth = atan(d.z,d.x) * .15915494309;
    float t = uTime * .000061;
    vec2 uv = vec2(azimuth+.5-t, 1.-asin(h)*1.018591636);
    vec4 cloud = textureLod(uSummerSky, uv, .12);

    // The two narrow wakes converge towards the glint at the leading end.
    if (d.x > .66 && h > .215 && h < .64) {
      float nose = fract(uTime*.0032+.525)-.5;
      float fade = 1.-smoothstep(.30,.48,abs(nose));
      float q = d.z - nose;
      float v = dot(d,vec3(-.475,.866,-.239));
      float width = .00068 - .0026*min(q,0.);
      float f = abs(abs(v)-.00085);
      float opacity = smoothstep(-.45,-.01,q)*(1.-smoothstep(-.002,.001,q))*fade;
      float line = 1.-smoothstep(width*.14,width+.00034,f);
      float glow = exp(-8e4*(v*v+q*q));
      sky = mix(sky,vec3(1.),.84*opacity*line);
      sky += vec3(.86,.75,.63)*glow*fade;
    }
    // ImageBitmap stores premultiplied RGBA. Interpolate the premultiplied
    // colour once to retain bright, feathered edges around the cirrus.
    float seam = abs(fract(uv.x)-.5);
    float veil = smoothstep(.002,.108,h)*(1.-smoothstep(.481,.5,seam));
    sky += (cloud.rgb-sky*cloud.a)*veil;
  }
  float flare = max(0., 1.-sun);
  sky += vec3(1.,.78,.49)*(.56*exp(-19.*flare)+1.5*exp(-1140.*flare));
  return clamp(sky, 0., 1.);
}
`,Nt=Zo.replace("/* SKY */",Ko),V1=2*Math.PI,Rt=(n,o,d,s=0)=>new y0(o*Math.cos(n)-s*Math.sin(n),d,-o*Math.sin(n)-s*Math.cos(n)),Qo=(n,o)=>new y0(n.x,n.y+o,n.z),u1=n=>[n>>16,n>>8&255,n&255],Mt=(n,o=0,d=!1)=>[...u1(n),...u1(o),d==="spiral"?96:d==="ruby"?128:d==="window"?192:d?255:0],At=Mt(10925247),Jo=Mt(14935522),gt=Mt(6584454),le=Mt(2571596),tn=Mt(8360348),Ue=Mt(12047071,4904191),en=Mt(16315363,16770237);function on(){const n=[],o=[],d=[],s=[],e=[],t=[],i=new y0,f=new y0,h=new y0;function r(k,p,C,c,b,g=p.distanceToSquared(b)<.14){const u=n.length/3;h.crossVectors(i.subVectors(C,p),f.subVectors(b,p)).normalize().multiplyScalar(127);for(const x of[p,C,c,b])n.push(x.x,x.y,x.z),o.push(Math.round(h.x),Math.round(h.y),Math.round(h.z)),d.push(k[0],k[1],k[2],k[6]),s.push(k[3],k[4],k[5]);const S=k[3]!==0&&k[6]===0;(g&&!S?t:e).push(u,u+1,u+2,u,u+2,u+3)}function a(k,p,C,c,b=c){const g=C.clone().sub(p),u=Math.abs(g.x)+Math.abs(g.z)<1e-6?new y0(1,0,0):new y0(g.z,0,-g.x),S=new y0().crossVectors(u,g).setLength(b*.5);u.setLength(c*.5);const y=p.clone().sub(u).sub(S);u.multiplyScalar(2),S.multiplyScalar(2);const x=[y,y.clone().add(u),y.clone().add(u).add(S),y.clone().add(S)],T=x.map(U=>U.clone().add(g)),Z=Math.max(c,b)<.37;r(k,...x,Z),r(k,...T,Z);for(let U=0;U<4;U++){const z=(U+1)%4;r(k,x[U],x[z],T[z],T[U],Z)}}function l(k,p,C){let c=C(0);const b=c.every((g,u)=>u===0||g.distanceToSquared(c[u-1])<.14);for(let g=1;g<=p;g++){const u=C(g%p*V1/p);for(let S=1;S<c.length;S++)r(k,c[S-1],u[S-1],u[S],c[S],b);c=u}}function A(k,p,C,c,b,g=96){l(k,g,u=>[Rt(u,C-b,p),Rt(u,C,p),Rt(u,C,p+c),Rt(u,C-b,p+c)])}function v(k){const p=new st;return p.setIndex(e.concat(t)),p.userData.broadCount=e.length,p.setAttribute("position",new E0(n,3)),p.setAttribute("normal",new to(o,3,!0)),p.setAttribute("paint",new ke(d,4,!0)),p.setAttribute("lamp",new ke(s,3,!0)),p.computeBoundingBox(),p.computeBoundingSphere(),new bt(p,k)}return{beam:a,face:r,band:l,rim:A,mesh:v}}function nn({beam:n,face:o}){const d=.1385*V1,s=(i,f,h)=>Rt(d,i,h,f),e=i=>42.2-35.08*(i/492)**1.754,t=i=>18.12+(i-436)*.214;for(const i of[-1,1]){const f=(h,r,a)=>s(i*(t(h)-a),r*e(h),h);for(let h=0;h<12;h++){const r=436+h*4;o(h%2?gt:At,f(r,-.95,.09),f(r,.95,.09),f(r+4,.95,.09),f(r+4,-.95,.09));for(let a=-3;a<=3;a++){const l=a/3.28;n(At,f(r,l,.2),f(r+4,l,.2),.16)}for(const a of[-1,1]){n(le,f(r,a*.8,.17),f(r+4,a*.8,.17),.48,.32),n(Ue,f(r,a*.8,.36),f(r+4,a*.8,.36),.15);const l=(A,v)=>s(i*dt.lerp(t(A),42.2-e(A),v),a*(e(A)+.17),A);for(let A=1;A<4;A++)n(gt,l(r,A/4),l(r+4,A/4),.14);n(At,l(r,.03),l(r,.97),.28,.26)}if(n(gt,f(r+.12,-.98,.24),f(r+.12,.98,.24),.43,.22),h%3===0)for(let a=0;a<3;a++)n(le,f(r+.56+.32*a,-.66,.19),f(r+.56+.32*a,.66,.19),.29,.15)}for(let h=1;h<=3;h++){const r=i*(e(484)*h/3.3);n(h===3?Ue:At,s(-28.6,r,483.83),s(28.6,r,483.83),.21,.36)}for(const h of[432.24,434.91,485.28,490.34]){const r=i*(e(h)+.26),a=42.2-e(h);n(le,s(-a,r,h),s(a,r,h),.34,.39),n(h>485?en:Ue,s(-a,r+i*.22,h),s(a,r+i*.22,h),.17,.18)}for(let h=0;h<16;h++){const r=175+h*16,a=(l,A)=>s(A*(42.2-e(l)),i*(e(l)+.17),l);for(let l=-5;l<=5;l++)n(l%2?gt:At,a(r,l/6),a(r+16,l/6),.14,.23)}}for(const i of[436,492]){const f=i===436?17.94:34.24,h=e(i)-.48,r=i===436?12:22;for(let a=0;a<r;a++){const l=((a+.5)*2/r-1)*f,A=f*2/r-.086;n(a%3===1?gt:tn,s(l,-h,i+.11),s(l,h,i+.11),A,.13);for(const v of[-1,1]){n(At,s(l,v*h,i+1.17),s(l,v*h,i+.14),.11),n(le,s(l,v*(h-1.73),i+.29),s(l,v*(h-.49),i+.29),A*.78,.2);for(let k=1;k<5;k++){const p=l+A*(k-2.5)*.155;n(gt,s(p,v*(h-1.74),i+.41),s(p,v*(h-.44),i+.41),.16,.1)}}}for(let a=-3;a<=3;a++){const l=a*(h-1.98)/3;n(gt,s(-f,l,i+.195),s(f,l,i+.195),.11,.055)}for(const a of[-1,1]){for(const l of[.67,1.19])n(Jo,s(-f,a*h,i+l),s(f,a*h,i+l),.11);n(gt,s(-f,a*1.94,i+.32),s(f,a*1.94,i+.32),.29,.31),n(At,s(-f,a*1.94,i+.5),s(f,a*1.94,i+.5),.42,.1)}}}function sn(n){const o=n?.geometry;if(!o?.index)return;n.updateWorldMatrix(!0,!1);const d=o.index.array,s=o.getAttribute("position"),e=new y0,t=new Uint8Array(s.count);for(let f=0;f<s.count;f++)e.fromBufferAttribute(s,f).applyMatrix4(n.matrixWorld),t[f]=e.y>120&&(e.x+451.5)**2+(e.z+431.5)**2<256;let i=0;for(let f=0;f<d.length;f+=3)t[d[f]]&&t[d[f+1]]&&t[d[f+2]]||(d[i++]=d[f],d[i++]=d[f+1],d[i++]=d[f+2]);o.setDrawRange(0,i),o.index.needsUpdate=!0}function an(n,o,d){sn(d.Local);const s=new O0({side:J0,uniforms:o,vertexShader:`
      attribute vec4 paint;
      attribute vec3 lamp;
      uniform mat4 uSunMatrix;
      varying vec4 vPaint;
      varying vec3 vLamp, vNormal, vShadow, vEye;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vShadow = (uSunMatrix * world).xyz * .5 + .5;
        vEye = world.xyz - cameraPosition;
        vNormal = normal;
        vPaint = paint;
        vLamp = lamp;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:Nt+`
      uniform sampler2D uDepth, uEnv;
      uniform float uTexel;
      ${Xo}
      varying vec4 vPaint;
      varying vec3 vLamp, vNormal, vShadow, vEye;
      void main() {
        vec3 d = normalize(vEye);
        vec3 n = faceforward(normalize(vNormal), d, vNormal);
        float lit = max(0., dot(n, disk));
        float z = vShadow.z - uTexel * (1.42 - .91*lit);
        vec2 uvDepth = vShadow.xy / uTexel - .5;
        vec2 f = fract(uvDepth);
        uvDepth = (floor(uvDepth)+.5)*uTexel;
        float sun = mix(
          mix(step(z,texture2D(uDepth,uvDepth).r),step(z,texture2D(uDepth,uvDepth+vec2(uTexel,0.)).r),f.x),
          mix(step(z,texture2D(uDepth,uvDepth+vec2(0.,uTexel)).r),step(z,texture2D(uDepth,uvDepth+vec2(uTexel)).r),f.x),f.y);
        if(vPaint.a>.31 && vPaint.a<.42){
           gl_FragColor=vec4(aerial(towerGlass(vEye+cameraPosition,d,n,sun),length(vEye)),1.);
           return;
        }
        vec3 r = reflect(d,n);
        float shine = max(0., dot(r, disk));
        float edge = pow(max(0., 1. + dot(n, d)), 3.);
        vec3 diffuse = (.60 + .14 * n.y + .48 * lit * sun) * vPaint.rgb;
        diffuse *= mix(vec3(.85,.94,1.06), vec3(1.06,1.,.94), lit * sun);
        float specular = (.28 * pow(shine, 48.) + .49 * pow(shine, 251.)) * sun;
        vec3 steel = diffuse + specular + vec3(.7,.83,1.) * edge * .146;
        vec3 interior = vec3(0.);
        if(vPaint.a > .4) {
          vec2 uv = vec2(atan(r.z,r.x) / (2.*PI) + .5, .5-asin(clamp(r.y,-1.,1.))/PI);
          vec3 glass = texture2D(uEnv,uv).rgb;
          if(vPaint.a < .62) {
            // Rose glass is strongly reflective at oblique angles. Keep
            // the sky contribution neutral at the edge of the domes.
            vec3 sky = mix(glass,dome(r),smoothstep(-.08,.26,r.y));
            float luma=dot(sky,vec3(.25,.64,.11));
            steel = vPaint.rgb*(.34+.25*sun*lit+.57*luma)+.15*sky*sky*vec3(.97,.62,.72);
            steel += specular*vec3(1.,.89,.91)+edge*.23*sky;
          } else if(vPaint.a < .88) {
            vec3 pos = vEye+cameraPosition-vec3(133.,4.,82.8);
            vec2 tangent=normalize(vec2(n.z,-n.x)+vec2(.00001));
            vec2 tile=vec2(dot(pos.xz,tangent)/1.54,pos.y/(340.1/87.));
            vec2 cell=fract(tile);
            float pane=hash21(floor(tile));
            vec2 blur=max(vec2(.001),fwidth(tile));
            float detail=1.-smoothstep(.32,1.12,max(blur.x,blur.y));
            float spandrel=1.-smoothstep(.17-blur.y*.5,.17+blur.y*.5,cell.y);
            vec2 strip=1.-smoothstep(vec2(.017)-.5*blur,vec2(.017)+.5*blur,min(cell,1.-cell));
            float mullion=max(strip.x,strip.y);
            vec3 refl=mix(glass,dome(r),smoothstep(-.07,.18,r.y));
            float blinds=.086*step(.6,pane)*smoothstep(.62, .67, cell.y);
            steel=mix(steel,refl*vec3(.62,.77,.91),.34+.24*edge);
            steel*=.94+detail*(.17*(pane-.5)-.27*spandrel+blinds);
            steel+=specular*.48;
            steel=mix(steel,vec3(.54,.63,.68)*(.6+.36*lit),mullion*detail*.8);
            float occupied=step(.63,hash21(floor(tile*vec2(.34,1.))));
            vec3 warmth=mix(vec3(.56,.75,.97),vec3(.98,.71,.365),step(.41,hash21(vec2(3.,floor(tile.y)))));
            interior=warmth*mix(.17,occupied*(.57+.41*pane)*(1.-spandrel)*(1.-mullion),detail);
          } else {
            steel = mix(steel, glass * vec3(.59,.74,.87), .5 + .25 * edge);
          }
        }
        if(n.y>.96 && vPaint.a<.1 && length(vEye)<300.) {
          vec2 panel=(vEye+cameraPosition).xz*.67;
          vec2 line=abs(fract(panel+.5)-.5)/max(fwidth(panel),vec2(.0001));
          steel*=.965+.063*hash21(floor(panel))-.15*(1.-smoothstep(.0,.54,min(line.x,line.y)));
        }
        if(uAnime){
          vec3 enamel=paintSun(vPaint.rgb,lit*sun);
          if(vPaint.a>.4 && vPaint.a<.62){
            vec3 rose=mix(vec3(.65,.061,.29),vec3(1.,.245,.402),cel(lit*sun));
            rose=mix(rose,vec3(1.,.727,.665),smoothstep(.72,.758,shine));
            steel=mix(steel*vec3(1.18,.85,.91),rose,.56);
            steel+=vec3(.248,.20,.109)*smoothstep(.6,.71,dome(r).r);
          }else if (vPaint.a>.4) {
            vec3 washed=dome(normalize(vec3(r.x,.29+r.y,r.z)))*vec3(.41,.76,.967);
            steel=mix(steel*vec3(.91,1.15,1.32),washed*.68+.35*enamel,.43);
          }else{
            steel=mix(steel,enamel,.73);
          }
          steel+=vec3(.34,.27,.183)*smoothstep(.89,.94,shine)*sun;
          steel+=vec3(.128,.136,.15)*smoothstep(.34,.38,edge);
        }
        vec3 dark = steel * vec3(.21, .32, .49) + vLamp*1.16 + interior*1.14;
        vec3 center=vEye+cameraPosition;
        if(length(center.xz+vec2(451.5,431.5))<72.){
          if(vPaint.a<.2)dark+=vec3(.138,.143,.215)*vPaint.rgb;
          if(center.y<115.)dark+=vec3(.19,.099,.043)*max(0.,1.-center.y*.01);
        }
        gl_FragColor = vec4(aerial(mix(steel, dark, uNight), length(vEye)), 1.);
      }`}),e=[["Business",0,0,Go],["Waterfront",0,0,Oo],["Pearl",-451.5,431.5,Yo],["JinMao",133,-82.8,Ho],["SWFC",289.4,-157.45,nn],["Shanghai",120.6,-269,$o]].map(([t,i,f,h])=>{const r=on();h({...r,point:Rt,rise:Qo,finish:Mt});const a=r.mesh(s);a.name=t+"Details",a.position.set(i,i===0?0:4,-f),a.updateMatrix(),a.matrixAutoUpdate=!1,n.add(a);const l=t!=="SWFC";return l&&d[t]&&(d[t].visible=!1),{mesh:a,name:t,complete:l,level:2}});return(t,i)=>{const f=405*i.projectionMatrix.elements[5];for(const h of e){const{mesh:r,name:a,level:l}=h,{x:A,z:v}=r.position,k=r.geometry.boundingBox,p=i.position.y-r.position.y,C=Math.max(0,p-k.max.y,k.min.y-p),c=f/Math.max(1,Math.hypot(i.position.x-A,i.position.z-v,C)),b=i.userData.filming||A===0?2:c<(l===0?1.34:1.18)?0:c<(l===2?1.82:2.04)?1:2;b!==l&&(h.level=b,r.geometry.setDrawRange(0,b===2?1/0:r.geometry.userData.broadCount)),r.visible=(h.complete||b>0)&&!(i.userData.inside&&a==="Shanghai")}}}function cn(){const n=document.createElement("canvas");n.width=512,n.height=512;const o=n.getContext("2d");let d=37;const s=()=>(d=Math.imul(48271,d)>>>0)/4294967296;for(let t=0;t<4;t++){o.save(),o.translate(128+t%2*256,128+Math.floor(t/2)*256);for(let i=0;i<34;i++){const f=s()*Math.PI*2,h=26+75*s(),r=h*Math.cos(f),a=h*Math.sin(f);o.strokeStyle="#767676",o.lineWidth=2.5,o.beginPath(),o.moveTo(0,27),o.quadraticCurveTo(r*.7,a*.34,r,a),o.stroke();for(let l=0;l<12;l++){const A=s()*.62+.36,v=Math.round(132+114*s());o.fillStyle="rgb("+[v,v,v]+")",o.beginPath(),o.ellipse(r*A+s()*22-11,27*(1-A)+a*A+s()*22-11,7+s()*8,3+s()*4,f+(s()-.5)*1.97,0,Math.PI*2),o.fill()}}o.restore()}const e=new Je(n);return e.flipY=!1,e}function rn(n,o,d,s,e){const t=new DataView(d),i=[],f=[];function h(l,A,v,k,p){const C=Math.hypot(l+374.05,v+238.13);A>8&&C>50&&C<66.5||(i.push(l,A,v),f.push(k,p))}for(let l=0;l<t.byteLength;l+=6){const A=t.getUint8(l+5);h(t.getUint16(l,!0)/32-1e3,t.getUint8(l+4)/10,1e3-t.getUint16(l+2,!0)/32,(A&31)*.135,(A>>5)/4)}const r=new y0;for(const l of[s.Groves,s.Green]){l.updateMatrix();const A=l.geometry.attributes.position;for(let v=0;v<A.count;v++)r.fromBufferAttribute(A,v).applyMatrix4(l.matrix),r.x>-563&&r.x<-146&&r.z>-520&&r.z<-64&&h(r.x,r.y,r.z,2.17+v%11*.163,v*13%43/46)}for(const[l,A,v,k,p]of e)i.push(l,A,v),f.push(k,p);const a=new st;a.setAttribute("position",new E0(i,3)),a.setAttribute("leafSize",new E0(f,2)),n.add(new Ke(a,new O0({uniforms:{...o,uLeaf:{value:cn()}},vertexShader:`
    attribute vec2 leafSize;
    varying vec3 tint;
    varying vec2 tile;
    uniform float uHeight,uNight;
    uniform bool uMirror;
    uniform mat4 uSunMatrix;
    uniform sampler2D uDepth;
    uniform float uTexel;
    void main(){
      vec4 p=viewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      float w=leafSize.x*.5*uHeight*projectionMatrix[1][1]/max(.5,-p.z);
      gl_PointSize=clamp(w*(uMirror?.52:1.),1.,162.);
      float l=leafSize.y;
      vec3 color=mix(vec3(.119,.25,.098),vec3(.48,.601,.186),l);
      if(l>1.)color=l>1.5?vec3(1.,.91,.77):vec3(1.,.23,.264);
      vec3 q=(uSunMatrix*vec4(position,1.)).xyz*.5+.5;
      float sun=step(q.z-uTexel*1.6,texture2D(uDepth,q.xy).r);
      tile=vec2(float(gl_VertexID&1),float((gl_VertexID>>1)&1));
      tint=color*(.75+.55*smoothstep(4.,16.,position.y))*(.69+.39*sun)*(1.-.817*uNight);
      if(w<.5||-p.z>1800.)gl_Position=vec4(3.,3.,3.,1.);
    }`,fragmentShader:`varying vec3 tint; varying vec2 tile;
      uniform sampler2D uLeaf;
      uniform bool uAnime;
      void main(){
        vec4 spray=texture2D(uLeaf,.5*(tile+gl_PointCoord));
        if(spray.a<.33)discard;
        vec3 leaf=tint*(.39+spray.r*.92-gl_PointCoord.y*.317);
        if(uAnime && tint.g>tint.r){
          float shade=leaf.g+.11*(1.-gl_PointCoord.y);
          leaf=mix(vec3(.036,.33,.315),vec3(.116,.647,.429),smoothstep(.30,.33,shade));
          leaf=mix(leaf,vec3(.658,.888,.281),smoothstep(.545,.588,shade));
        }
        gl_FragColor=vec4(leaf,1.);
      }`})))}const{sin:I0,cos:B0,PI:jt,abs:$t,max:fe}=Math,pt=2*jt;function ln(n){let o=0;function d(r,a){const l=new r(n,o,a);return o+=a*r.BYTES_PER_ELEMENT,l}const[s,e,t,i]=d(Uint16Array,4),f=d(Uint16Array,3*e),h=Array.from({length:t},()=>({index:f,steps:i,eye:d(Int16Array,3),brows:d(Int16Array,6*i),v:d(Int16Array,s*3),blink:d(Int8Array,s*3),pigment:d(Uint8Array,s*3)}));if(o!==n.byteLength||t!==12)throw Error("Portrait geometry is incomplete");return h}function fn(n,o,d){const{P:s,I:e,A:t,bead:i,loft:f,seam:h,SKIN:r,HAIR:a,HEAD:l,GOLD:A,TRIM:v,COAT:k,COLLAR:p,TOTE:C}=n,c=s.length/3,b=!!(o%2),{eye:g,brows:u,v:S,index:y,steps:x,blink:T,pigment:Z}=d;for(let J=0;J<S.length;J+=3){s.push(S[J]*1e-5,S[J+1]*1e-5,S[J+2]*1e-5);const e0=S[J+1]>18800||S[J]<-4300&&S[J+1]>7600;t.push(l,e0?a:r,1,.028)}for(const J of y)e.push(c+J);for(const J of[-1,1]){const[e0,X,t0]=Array.from(g,L=>L/1e5),K=J*t0,_=11,R=12,P=14;i(l,_,e0-.0151,X,K,.01545,.0137,.0147,20,.12);const m=s.length/3;for(const[L,[N,B,q]]of[[0,P,1],[.00261,P,1],[.00271,R,.75],[.0046,R,1.22],[.0055,R,.54],[.006,P,.86]].entries())for(let w=0;w<20;w++){const j=w*pt/20,F=I0(j)*N+99e-5,V=B0(j)*N-J*18e-5;s.push(e0+58e-5-37*(F*F+V*V),X+F,K+V),t.push(l,B,q*(.91-.23*I0(j)),.06);const c0=m+L*20+w,o0=m+L*20+(w+1)%20;L&&e.push(c0,o0,c0-20,c0-20,o0,o0-20)}i(l,13,e0+53e-5,X+.0021,K+.0019,54e-5,64e-5,65e-5,8),i(l,13,e0+26e-5,X-.0016,K-.0028,27e-5,38e-5,4e-4,6);const M=s.length/3;for(let L=0;L<x;L++){const N=L/(x-1),B=3*(L+(J>0?x:0)),q=(b?.00225:.00327)*(.31+.69*I0(jt*N)**.56)*(1-.24*N);for(let w=-1;w<=1;w++){s.push(u[B]*1e-5+(1-$t(w))*6e-4,u[B+1]*1e-5+q*w,u[B+2]*1e-5),t.push(l,a,1.16+.64*$t(w)+.22*B0(11*L),0);const j=M+3*L+w+1;L&&w>-1&&e.push(j-4,j-1,j,j-4,j,j-3)}}if(b&&o!==5){const L=o===3?-.002:-.003;if(i(l,A,L,.061,J*.078,.0035,.004,.0035,8,.84),o%4===3){const N=[];for(let B=0;B<=16;B++)N.push([L+.008*B0(pt*B/16),.053+.009*I0(pt*B/16),J*.078]);h(l,A,.00112,...N)}}if(o===0||o===9||o===4){const L=[];for(let B=0;B<=30;B++){const q=B*pt/30,w=Math.sign(B0(q))*$t(B0(q))**.81;L.push([.106-.006*w,.112+.0176*Math.sign(I0(q))*$t(I0(q))**.83,J*(.035+.026*w)])}const N=o===4?A:a;h(l,N,o===4?94e-5:.00152,...L),h(l,N,.00128,[.111,.115,0],[.112,.115,J*.009]),h(l,N,.00166,[.1,.117,J*.06],[.093,.117,J*.07],[.01,.118,J*.079],[-.013,.104,J*.077])}}function U(J,e0,X=1,t0=5,K=1){const _=new We(J.map(N=>new y0(...N))),R=J.length*2,P=_.getPoints(R),m=_.computeFrenetFrames(R,!1),M=s.length/3,L=t0*2;for(let N=0;N<=R;N++){const B=N/R,q=e0*(.72+.4*I0(B*jt))*fe(.015,1-B**3.5),w=m.normals[N],j=m.binormals[N];for(let F=0;F<L;F++){const V=pt*F/L+.39*B,c0=B0(V)*q,o0=I0(V)*q*X,G=P[N];s.push(G.x+w.x*c0+j.x*o0,G.y+w.y*c0+j.y*o0,G.z+w.z*c0+j.z*o0),t.push(l,a,K*(.89+.09*B0(F*3.6)+.1*I0(B*10)),.083);const H=M+N*L+F,E=M+N*L+(F+1)%L;N&&e.push(H-L,H,E,H-L,E,E-L)}}}const z=o===8,D=o===3,I=[5,7,11].includes(o),W=o===6,Y=W||z||o===2||o===0,s0=76,Q=14,p0=s.length/3;function f0(J,e0,X=0){const t0=Math.acos(B0(J)),K=(W?.192:.177)+.004*I0(J*4+o)-.007*B0(5*J+o)*I0(t0),_=dt.smoothstep(t0,.55,1.33);let R=dt.lerp(K,.093,_);R+=.028*Math.exp(-((t0-1.65)**2)/.045)-.058*dt.smoothstep(t0,1.58,2.21),R+=.0019*I0(19*J);const P=Math.asin((R-.126)/.121),m=P+(jt*.5-P)*e0,M=(Y?.0015:.0065)+X+.0018*B0(J*10+2*e0+o),L=(b?.103:.109)+M+.006*fe(-B0(J),0),N=(b?.085:.078)+M,B=(o%3-1)*.008*e0;return[(b?0:-.006)+B0(J)*B0(m)*L,.126+I0(m)*(.106+M)-.014*(1-e0)*fe(0,-B0(J))*(1-e0),I0(J)*B0(m)*N+B]}for(let J=0;J<=Q;J++){const e0=fe(0,(J-1)/(Q-1));for(let X=0;X<s0;X++){const t0=X*pt/s0;s.push(...f0(t0+.22*e0,e0,J===0?-.014:0)),t.push(l,a,.78+.17*I0(27*t0+2*e0)+.08*I0(35*t0),.095);const K=p0+J*s0+X,_=p0+J*s0+(X+1)%s0;J&&e.push(K-s0,K,_,K-s0,_,_-s0)}}if(!z&&!D){const J=(o%4<2?-1:1)*(b?.26:.63);for(let e0=0;e0<39;e0++){const X=e0/38,t0=e0%5?Math.sign(-J):Math.sign(J),K=t0*(.58+X*1.27+.118*I0(4*e0)),_=[f0(J,.18+X*.8),f0(J+K*.41,.23+X*.52,.004),f0(J+K*.75,.122+.38*X,.006),f0(J+K,.013+X*.18,.004),f0(J+K+.175*t0,0,-.004)];if(_[3][1]-=.018*(1-X)*(o===2||o===11?1.8:.65),_[4][1]-=.017*(1-X),o===2||o===10){const R=o===2?.023:.012;_[0]=f0(-.45+.9*X,.52+.09*B0(e0)),_[1]=f0(-.74+1.4*X,.29,.006),_[2]=f0(-.86+1.44*X,.07,.008),_[3]=f0(-.92+1.45*X,.03,.009),_[3][1]-=R*.54+.005*I0(4*e0),_[4]=f0(-1.08+1.42*X,0,.004),_[4][1]=_[3][1]-R*.53,_[4][0]+=.006}else(o===0||o===6)&&(_[1][1]+=.008*I0(X*jt),_[2][1]+=.011*I0(X*jt));U(_,(Y?.0041:.0053)+.0014*B0(e0*2),.74,4,1+.26*I0(e0*4))}}for(const J of[-1,1])if(b&&!I)for(let e0=0;e0<24;e0++){const X=e0/23,t0=J*(1.02+2.1*X),K=o===1?-.026:o===9?.006:-.079,_=e0>6,R=.093*B0(t0)+.001,P=J*(.082*$t(I0(t0))+.004),m=K+.022*B0(6*X)+.014*I0(11*e0);U([f0(t0,.63),f0(t0,.31,.004),[R,.122,P],[R-.009,.068,P+.007*J],[R-(_?.013:.002),.029+m*.23,P+.008*J],[R+(_?-.019:.031),m,P+(.013+.009*B0(X*5))*J]],.014+.004*B0(e0*2.28),.78,5,1+.17*B0(e0*11))}else for(let e0=0;e0<15;e0++){const X=J*(1.02+e0*.136),t0=f0(X,0,-.006);t0[1]-=(e0>5?.015:.005)+.004*B0(e0),U([f0(X-.25*J,.71),f0(X,.45,.002),f0(X,.064,.001),t0],.006,.91,4,1.1)}if(b&&!I)for(let J=0;J<27;J++){const e0=(J-13)/13,X=jt+e0*.92,t0=.071*e0,K=o===1?-.012:o===9?.014:-.082;U([f0(X,.76),f0(X,.55,.003),[-.113+.036*e0*e0,.143,t0],[-.12+.031*e0*e0,.096,t0],[-.119+.031*e0*e0,.042,t0],[-.118+.028*e0*e0,.016,t0],[-.111+.017*e0*e0,K+.007*I0(J*8),t0+.009*I0(J*2)]],.009+.002*B0(J*3.1),.88,4,1+.18*I0(J*8))}if(b)for(const J of[-1,1])for(let e0=0;e0<9;e0++){const X=e0/9,t0=J*(.57+.42*X),K=I?.036:D?.106:.072;U([f0(t0,.45),f0(t0,.18,.005),[.069-X*.021,.15,J*(.072+.008*X)],[.062-X*.019,.129,J*(.074+.007*X)],[.048-X*.024,.111-K*.26,J*(.081+.005*X)],[.055-X*.02,.101-K*(.59+.54*X),J*(.062+.023*X)]],.0024+.0011*I0(e0*5),.75,3,1+.23*B0(5*e0))}if(I){const J=o===5?.145:o===7?.09:.182;if(i(l,a,-.091,J,0,.047,.043,.049,18,.1),o!==11)for(let e0=0;e0<15;e0++){const X=e0*pt/15;U([[-.102,J,.022*I0(X)],[-.138+.023*B0(X),J-.031,.032*I0(X)],[-.145+.024*B0(X),.053,.035*I0(X)],[-.143+.016*B0(X),-.031,.022*I0(X)],[-.139+.02*B0(X),-.091+.022*B0(X*6),.012*I0(X)]],.014,.9,4,1+.14*I0(e0*4))}o!==11&&f(l,k,[[J-.045,-.127,.038,.037],[J-.034,-.127,.037,.037]],18)}if(D||z){const J=z?k:C,e0=s.length;if(f(l,J,[[.148,0,.12,.108],[.182,0,.117,.104],[.219,-.005,.103,.092],[.24,-.009,.083,.072],[.248,-.009,.058,.05],[.249,-.009,.006,.005]],40),D){const X=s.length/3;for(let t0=0;t0<7;t0++)for(let K=0;K<64;K++){const _=K*pt/64,R=t0/6;s.push((.109+.065*R)*B0(_),.157-.019*R+.009*R*R*I0(2*_+.24),(.098+.066*R)*I0(_)),t.push(l,J,.97-.08*(t0%2),.015);const P=X+t0*64+K,m=X+t0*64+(K+1)%64;t0&&e.push(P-64,P,m,P-64,m,m-64)}f(l,v,[[.156,0,.122,.11],[.178,0,.12,.107]],48)}else i(l,k,.114,.149,0,.078,.0065,.089,22),i(l,p,.109,.195,0,.004,.018,.016,14);if(z)for(let X=e0;X<s.length;X+=3)s[X]<0&&(s[X]*=1.09);if(D){for(let t0=0;t0<6;t0++){const K=t0/5;f(l,C,[[.181+K*.037,0,.118-K*.013,.105-K*.012,0,.9],[.182+K*.037,0,.118-K*.013,.105-K*.012,0,1.04]],36)}const X=[];for(let t0=0;t0<=64;t0++){const K=t0*pt/64;X.push([.174*B0(K),.138+.009*I0(2*K+.24),.164*I0(K)])}h(l,J,.00145,...X),i(l,A,.081,.166,.081,.007,.008,.007,10,.54);for(let t0=e0;t0<s.length;t0+=3)s[t0+1]+=.009+.046*s[t0]}}return{first:c,blink:T,pigment:Z}}const{sin:V0,cos:ot,PI:we,sqrt:h1,hypot:dn,atan2:v1,floor:un,max:Xt,min:hn}=Math,p1=2*we,vn=10.613,_e=.424,at=n=>n-un(n),Ut=(n,o,d)=>dt.smoothstep(n,o,d),rt=()=>new y0,St=rt(),x1=rt(),Fe=rt(),qe=rt(),Be=rt(),m1=rt(),Yt=rt(),de=rt(),ue=rt(),g1=[rt(),rt()],y1=[rt(),rt()],Re=[0,0],b1=[0,0],he=new et,_t=new et,Bt=new et,pn=new eo(0,0,0,"YZX");function Pt(n,o,d,s=0){return n.makeRotationFromEuler(pn.set(s,o,d,"YZX"))}function w1(n,o,d){const s=o.x-n.x,e=o.y-n.y,t=o.z-n.z,i=ot(d),f=V0(d),h=i*s-f*t,r=f*s+i*t;return Pt(Bt,d,v1(h,-e),v1(-r,dn(h,e)))}function xn(n,o,d,s,e,t,i,f){const{size:h,speed:r,type:a,seed:l}=d,A=o*f*4,v=a%2===1,k=[0,1,3].includes(a%6),C=(1.218+.398*(r-1.03)+.077*at(l*.57)-(v?.042:0))*h/r,c=at(s/C+l*.63),b=p1*c,g=V0(b-.256),u=ot(b-.084),S=.024+.007*at(l*.217),y=-.076*u,x=.042*g,T=.068+.008*at(l*.87),Z=ot(i),U=V0(i);function z(P,m,M){const L=m.elements,N=A+P*12;for(let B=0;B<3;B++){const q=B*4;n[N+B]=h*(Z*L[q]+U*L[q+2]),n[N+4+B]=h*L[q+1],n[N+8+B]=h*(Z*L[q+2]-U*L[q])}n[N+3]=e+(Z*M.x+U*M.z)*h,n[N+7]=vn+M.y*h,n[N+11]=t+(Z*M.z-U*M.x)*h}St.set(.005*V0(2*b-.3),0,-S*g);let D=.911-.025*ot(2*b-.21);const I=d.r||58.45,W=d.dir||1,Y=P=>I+.084*V0(l+P*.63)+.029*V0(l*9+P*.3),s0=Y(s);for(let P=0;P<2;P++){const m=2*P-1,M=at(c+P*.5),L=Xt(0,(M-.595)/.405),N=L*L*(3-2*L),B=(.269-M+N)*C,q=W*r*B/I,w=Y(s+B)+W*h*m*T,j=y1[P],F=q-m*(.055+.051*at(l*.811)+.018*V0(we*L)),V=.191*(1-Ut(M,0,.097))-.61*Ut(M,.403,.629)+.826*Ut(M,.645,.932)-.025*Ut(M,.932,1),c0=V>0?-.079:.171,o0=c0*(1-ot(V))-.087*V0(V),G=.053*V0(we*L)**2+.026*V0(we*L)*V0(p1*L);j.set(W*w*V0(q)/h+o0*ot(F),.087*ot(V)-c0*V0(V)+G,W*(w*ot(q)-s0)/h-o0*V0(F)),Re[P]=F,b1[P]=V;const H=g1[P].set(St.x+m*.087*V0(y),-m*.087*x,St.z+m*.087*ot(y)),E=.116+.183*Xt(0,1-Math.abs(M-.107)/.105)**2,r0=2*_e*ot(.5*E),m0=j.y-H.y+h1(Xt(0,r0*r0-(j.x-H.x)**2-(j.z-H.z)**2)),d0=Xt(0,.014-Math.abs(D-m0));D=hn(D,m0)-d0*d0/.056}St.y=D;const Q=k?.016:0,p0=.025+.021*at(l*.4)+.009*V0(2*b-.32),f0=(.079+.037*at(l*.61))*ot(b-.31),J=-.023*g-Q;Pt(he,f0,-p0,J),z(0,he,St),x1.set(.014,.559-.18*(D-.911),0).applyMatrix4(he).add(St);const e0=s*(.86+.28*at(l*.21))+l*.97,X=Ut(ot(e0),.29,.93)*(.192+.223*at(l*.59)),t0=V0(l*1.72+e0*.49),_=(a===3?.24*Ut(V0(1.57*s+2.54),.12,.94):0)+X*t0+.038*V0(s*1.61+l)+.042*u+.068*W,R=-.043-.052*at(l*.374)+.017*V0(2*b-.63)+.032*V0(e0-.83);z(1,Pt(Bt,_,R,-.014*g-.066*X*t0),x1);for(let P=0;P<2;P++){const m=2*P-1,M=g1[P],L=y1[P];M.y+=D;const N=2+3*P;Yt.subVectors(L,M);const B=Yt.length();Yt.multiplyScalar(1/B),de.set(1,0,m*.046),de.addScaledVector(Yt,-de.dot(Yt)).normalize(),ue.lerpVectors(M,L,.5).addScaledVector(de,h1(Xt(0,_e*_e-.25*B*B))),z(N,w1(M,ue,-m*.033),M),z(N+1,w1(ue,L,Re[P]*.6),ue),z(N+2,Pt(Bt,Re[P],b1[P]),L);const q=k&&P===1,w=8+2*P;Fe.set(.002,.434,m*(v?.18:.209)).applyMatrix4(he).add(St);const j=m*ot(b-.28),F=.205+.067*at(l*.33)+.037*(r-1),V=(q?-.063:-.134)+(q?.086:F)*j+.018*V0(b*2+.37),c0=q?.161+.029*j:.325+.11*at(l*.49)+.113*m*ot(b-.64),o0=(q?.21:.137)+(v?.029:0)+.023*V0(b+m*1.47);Pt(_t,.25*f0,V,-m*o0),z(w,_t,Fe),qe.set(0,-.302,0).applyMatrix4(_t).add(Fe);const G=q?.097:.008+.047*j;Pt(Bt,(q?-.009:m*.095)+.061*f0,V+c0,-m*G),z(w+1,Bt,qe),q&&(Be.set(.002,-.342,-.014).applyMatrix4(Bt).add(qe),Pt(_t,-.01+.027*V0(b-.73),.105*ot(b-.82)+.016*V0(2*b),-.04+.025*g),m1.set(0,-.009,0).applyMatrix4(_t),Be.sub(m1),z(12,_t,Be))}}const{sin:xt,cos:Ct,PI:G1,abs:M1}=Math,ve=2*G1;function mn(n,o){const{LEG:d,ARM:s,PANTS:e,SKIN:t,TOTE:i,COLLAR:f,SHOE:h,TRIM:r,GOLD:a,SOLE:l,P:A,I:v,A:k,loft:p,bead:C,seam:c,near:b=!0}=n,g=o%2===1,u=[0,1,4,7].includes(o),S=[0,1,3].includes(o%6),y=o===8,x=o===6,T=[2,3,5,8,9,11].includes(o),Z=[1,7,10,11].includes(o),U=[5,6,9,10].includes(o),z=g?.946:1;function D(_,R,P,m=0,M=!0){const L=P[0].length,N=A.length/3;for(let B=0;B<P.length;B++)for(let q=0;q<L;q++){const[w,j,F,V=1,c0=_]=P[B][q];if(A.push(w,j,F),k.push(c0,R,V,m),!B)continue;const o0=N+(B-1)*L+q,G=N+(B-1)*L+(q+1)%L;v.push(o0,o0+L,G,G,o0+L,G+L)}if(M)for(let B=1,q=N+(P.length-1)*L;B<L-1;B++)v.push(N,N+B,N+B+1,q,q+B+1,q+B);return N}const I=g?.101:.111,W=g?.137:.15,Y=[[-.066,-.011,.108,.164,.986],[-.028,-.012,.118,.168,1],[.002,-.01,.121,.169,1],[.039,-.005,I+.005,W+.008,.97],[.074,-.005,I+.002,W+.006,.87],[.086,-.005,I,W,.84]].map(([_,R,P,m,M],L)=>Array.from({length:24},(N,B)=>{const q=ve*B/24;return[R+P*Ct(q),_+(L===0?.013*Ct(q)**6:0),m*xt(q),M]})),s0=D(0,e,Y,.037,!1),Q=s0+120;for(let _=1;_<23;_++)v.push(Q,Q+_+1,Q+_);const p0=[s0];for(const[_,R]of[[.062,-.093],[-.008,-.11],[-.085,-.095]])p0.push(A.length/3),A.push(_,R,0),k.push(0,e,.804,.037);p0.push(s0+12);function f0(_,R){return _===1&&R>10&&R<14?p0[14-R]:_===-1&&R>2&&R<6?p0[R-2]:_===1?s0+(R+2)%16:s0+(R<=2?(R+22)%24:R+6)}function J(_,R,P){const m=P.map(([M,L,N,B],q)=>{const w=P[Math.max(0,q-1)],j=P[Math.min(P.length-1,q+1)],F=new y0(j[0]-w[0],j[1]-w[1],R*(j[2]-w[2])).normalize(),V=new y0(1,0,0).cross(F).normalize(),c0=V.clone().cross(F);return Array.from({length:7},(o0,G)=>{const H=ve*G/7,E=V.clone().multiplyScalar(B*Ct(H)).addScaledVector(c0,B*xt(H));return[M+E.x,L+E.y,R*N+E.z,q===0?.86:q===P.length-1?.981:1]})});D(_,t,m,.046)}function e0(_,R){const P=S&&R===1,m=g?.9:1;(N=>p(_,t,N.map(([B,q,w,j,F=0,V=1])=>[B,q,w*m,j*m,F*R,V]),14,0,.045))([[-.349,-.003,.031,.012,.003,.9],[-.338,0,.041,.016,.003],[-.319,.002,.044,.019,.002],[-.297,.003,.039,.022],[-.281,.001,.031,.023],[-.27,0,.031,.024],[-.242,0,.029,.024,0,.83]]),C(_,t,.023,-.301,-.011*R,.019*m,.029,.014*m,10),C(_,t,-.022*m,-.277,.012*R,.007,.008,.008,8),J(_,R,P?[[.019,-.291,-.01,.014],[.038,-.311,-.019,.013],[.042,-.33,-.034,.011],[.029,-.346,-.039,.009],[.024,-.349,-.038,.005]]:[[.018,-.294,-.009,.015],[.04,-.314,-.015,.013],[.046,-.328,-.022,.011],[.046,-.344,-.027,.009],[.044,-.35,-.028,.005]]);for(let N=0;N<4;N++){const B=(.029-.0191*N)*m,q=-.332+.006*(N===3?1:0),w=[.071,.078,.073,.059][N]*m,j=[.0091,.0095,.009,.0081][N]*m,F=(1.5-N)*.0017,V=.024+.0035*N+.004*xt(o*1.6),c0=P?[[B,q,.005,j*1.09],[B,-.347,.007,j],[B,-.36,-.002,j*.96],[B,-.368,-.019,j*.89],[B,-.358,-.032,j*.79],[B,-.346,-.032,j*.61]]:[[B,q+.006,.003,j*1.14],[B,q-.014,.003,j*1.03],[B+F,q-w*.46,-.002,j],[B+F,q-w*.751,-V*.43,j*.89],[B+F*.5,q-w*.88,-V*.79,j*.8],[B,q-w*.918,-V,j*.49]];J(_,R,c0),P||(c(_,t,.0018,[B*.59,-.288,.019*R],[B*.81,-.306,.021*R],[B,-.331,.016*R]),N===2&&(o===1||o===4||o===7||o===11)&&p(_,a,[[q-.021,B,.0101*m,.0097*m],[q-.017,B,.0101*m,.0097*m]],10,.002*R,.86))}if(R===-1&&![3,9].includes(o)){const N=[0,4,6,10].includes(o),B=g?.016:.019;p(_,N?i:r,[[-.268,0,.033*m,.027*m],[-.265,0,.034*m,.029*m],[-.247,0,.034*m,.029*m],[-.244,0,.033*m,.027*m]],16,0,.3);const q=-(.026*m+.003);C(_,a,0,-.256,q,B,B,.0053,14,.82),C(_,r,0,-.256,q-.0034,B*.87,B*.87,.0032,14,.63);const w=q-.0067;if(N||o===1||o===7){for(let j=0;j<4;j++){const F=j*G1/2;C(_,f,B*.7*Ct(F),-.256+B*.7*xt(F),w,.0012,.0012,.0012,6,.44)}c(_,a,84e-5,[-B*.43,-.251,w],[0,-.256,w],[B*.46,-.248,w]),C(_,a,B,-.256,q,.0026,.0026,.002,8,.86)}else c(_,f,.0017,[-.005,-.254,w],[.004,-.254,w]),c(_,f,9e-4,[-.005,-.26,w],[.002,-.26,w])}if([3,7,9].includes(o)&&R===-1)for(const N of[-.272,-.261])p(_,a,[[N,0,.033,.027],[N+.003,0,.033,.027]],14,0,.78)}function X(_,R,P,m=!1,M=e){const N=P.map(([j,F,V,c0,o0=0,G=1,H=_],E)=>Array.from({length:16},(r0,m0)=>{const d0=m0*ve/16,v0=xt(d0),l0=Ct(d0),x0=M1(v0)>.999,u0=M===t?0:xt(4*d0+.6*R+o)*.025+.014*xt(7*d0+E*.51),h0=m&&M1(l0)>.999?.042:0,C0=1+u0+h0+(x0?.012:0),W0=o0*(.61*l0+.46*v0*R+.15*xt(3*d0)),L0=H===0?R*.078:0;return[F+V*l0*C0,j+W0,L0+c0*v0*C0,G*(x0&&M!==t?.942:1)*(1+.68*u0+h0),H]})),B=D(_,M,N,.037,M!==e);if(M===t)return;const q=B+(N.length-1)*16;for(let j=0;j<16;j++){const F=(j+1)%16,V=f0(R,j),c0=f0(R,F);v.push(q+j,V,q+F,q+F,V,c0)}for(let j=1;j<15;j++)v.push(B,B+j,B+j+1);const w=N.map(j=>j[R===1?4:12]);for(let j=1;j<w.length;j++){const F=w[j-1],V=w[j];F[4]===V[4]&&c(V[4],e,U?.00142:.0011,[F[0],F[1],F[2]+R*55e-5],[V[0],V[1],V[2]+R*55e-5])}}function t0(_,R){const P=_+1,m=[1,.93,1.017,1.078,.998,.94,1.047,.919,1,.986,1.021,.998][o],M=[-.391,-.353,-.385,-.325,-.404,-.343,-.37,-.33,-.37,-.346,-.356,-.345][o],L=[.064,.048,.048,.068,.063,.053,.064,.047,.042,.059,.06,.055][o],N=[[-.401,.002,.068,.062,-.009],[-.379,.001,.071,.062,.007,.935],[-.352,.003,.068,.061,.011],[-.283,.002,.075,.067,.005],[-.205,.007,.082,.072,-.005],[-.169,.003,.087,.076,-.003]],B=F=>F.map(([V,c0,o0,G,H,E])=>[V,c0,o0*m,G*m,H,E]),q=B(N).map(F=>[...F,_]);if(q.push(o===0?[-.149,-.006,.079,.074,-.018,.965,_]:[-.115,-.005,.081,.078,-.009,.985,_]),o===0&&q.push([-.09,-.008,.077,.074,.002,.945,0]),y)X(_,R,[[-.351,0,.083,.075,.005,.87],[-.342,0,.083,.075,.005],[-.32,0,.085,.074,-.004],...q.slice(3)]),X(P,R,[[-.394,.001,.034,.033],[-.352,-.002,.036,.031],[-.292,-.009,.038,.037],[-.204,-.019,.05,.048],[-.146,-.019,.061,.054],[-.104,-.012,.058,.051],[-.07,0,.052,.047],[-.037,.002,.056,.05,.01],[-.399,.003,.06,.053,-.014,1,_],[-.378,0,.06,.054,0,1,_],[-.36,-.006,.065,.057,0,1,_],[-.313,0,.071,.064,0,1,_]],!1,t);else{const F=L,V=M+.052;if(X(P,R,[[M,0,F,F*.958,.004,.825],[M+.006,-.001,F*1.034,F*.986,.004],[M+.024,.002,F+.002,F,-.007,.98],[V,0,F-.003,F-.003,.01,.922],[V+.019,-.004,F+.003,F+.002,-.007],[V+.043,-.005,F+.002,F,.005],...B([[-.228,-.011,.063,.056,.004],[-.156,-.015,.069,.061,.005],[-.105,-.011,.067,.061,-.008],[-.068,-.006,.067,.061,.012,.931],[-.048,-.003,.068,.061,.006],[-.031,.002,.066,.059,.008,.968]]),...q],u),U||o===2){const c0=o===2?.048:.029;p(P,e,[[M-.008,0,F+.001,F,0,.78],[M-.006,0,F+.006,F+.004,0,.956],[M+c0,0,F+.007,F+.004,0,1.11],[M+c0+.004,0,F+.004,F+.001,0,.73]],16)}x&&(p(_,e,[[-.32,-.006,.052,.009],[-.31,-.007,.067,.015],[-.198,-.009,.068,.016],[-.179,-.008,.062,.009]],10,R*.068),p(_,e,[[-.227,-.008,.063,.013,0,.89],[-.205,-.008,.071,.016],[-.18,-.008,.066,.011]],10,R*.076),C(_,a,0,-.209,R*.093,.004,.004,.0025,8,.44))}const w=Z||o===3?t:T?f:r,j=y?-.311:M+.033;if(p(P,w,[[-.456,0,.034,.033],[-.424,0,.036,.036],[-.396,.003,.036,.035],[j-.02,-.003,.037,.035],[j,0,.039,.036,0,.891]],12),y||o===5||o===9)for(const F of[.015,.023])p(P,r,[[j-F-.004,-.002,.038,.036],[j-F,-.002,.038,.036]],12)}function K(_,R){const P=[[-.091,.013,-.001,.038],[-.082,.036,0,.053],[-.063,.046,0,.058],[-.035,.049,0,.048],[.004,.048,0,.039],[.039,.046,.001,.036],[.061,.05,.002,.025],[.085,.056,.002,.006],[.109,.057,.001,-.009],[.139,.053,-.002,-.018],[.16,.046,-.006,-.023],[.18,.032,-.009,-.029],[.193,.013,-.011,-.037]],m=o===0||o===4,M=T?-.052:-.066,L=P.concat([...P].reverse()),N=(q,w,j=0)=>{const F=w.map(([V,c0,o0=1])=>L.map(([G,H,E],r0)=>{const m0=r0<P.length?1:-1,d0=!T&&V<-.074&&G>0&&G<.061?.006:0,v0=.05+(G-.05)*c0,l0=Math.max(0,(v0-.171)*.75-(V+.087)*.61,(-.079-v0)*.35);return[v0,V+l0+d0,R*E+m0*H*c0*z,o0]}));D(_,q,F,j)};N(l,[[-.087,.976,.721],[-.083,1.006,.853],[M-.006,1.015],[M,1,.97]],.112),N(T?f:h,[[M-.008,1.016,.86],[M-.004,1.018],[M+.001,1.004]],.15);const B=P.map(([q,w,j,F])=>Array.from({length:12},(V,c0)=>{const o0=ve*c0/12,G=M-.003+(q>.171?.005:0),H=G+(F-G)*Math.pow((1+Ct(o0))*.5,.705);return[q,H,j*R-w*z*xt(o0),.878+.136*Ct(o0)]}));if(D(_,h,B,T?.136:.316),p(_,h,[[-.049,-.022,.065,.042],[-.018,-.022,.068,.046],[.026,-.017,.066,.047],[.043,-.018,.064,.045],[.05,-.018,.057,.041,0,.945]],14,0,.184),p(_,T?f:h,[[.041,-.02,.061,.044],[.049,-.02,.061,.045],[.053,-.018,.055,.041],[.052,-.016,.047,.037,0,.713]],14,0,.12),Z)c(_,h,.007,[.068,-.014,-.046],[.065,.013,-.027],[.062,.029,0],[.065,.013,.027],[.068,-.014,.046]),c(_,a,.003,[.065,.024,-.02],[.065,.032,0],[.065,.024,.02]);else{const q=T?f:r;c(_,h,.016,[.024,.04,0],[.061,.017,0],[.096,-.004,0]);for(let w=0;w<4;w++){const j=.047+.014*w,F=.038-.0101*w;c(_,q,T?.0026:.00195,[j,F-.011,-.026],[j+.007,F+.001,0],[j+.01,F-.016,.026]),w<3&&c(_,q,.0018,[j,F-.011,.026],[j+.009,F-.001,0],[j+.014,F-.018,-.026])}}if(m)c(_,h,.0017,[.124,-.045,-.051],[.126,-.02,-.031],[.128,-.014,0],[.126,-.02,.031],[.124,-.045,.051]);else if(T){const q=o===5||o===8?i:r;c(_,q,.005,[.011,-.016,.046*R],[.042,-.031,.046*R],[.077,-.024,.054*R]),c(_,f,.003,[.019,-.023,.046*R],[.04,-.038,.046*R],[.072,-.032,.054*R]),c(_,q,.005,[-.086,.013,0],[-.088,.044,0],[-.075,.051,0])}}for(let _=0;_<2;_++){const R=d+3*_,P=s+2*_+1,m=2*_-1;b?(e0(P,m),t0(R,m),K(R+2,m)):(p(R,e,[[-.481,0,.063,.063],[-.132,0,.095,.079],[.029,0,.072,.067]]),p(R+1,e,[[-.437,0,.055,.055],[.041,0,.068,.067]]),p(R+2,h,[[-.087,.049,.14,.059],[-.04,.049,.14,.059],[.042,0,.077,.054]]),p(P,t,[[-.397,.004,.027,.017],[-.324,.004,.042,.022],[-.241,0,.029,.026]]))}}function gn(n,o){const{P:d,I:s,A:e,loft:t,seam:i,BODY:f,ARM:h,BAG:r,COAT:a,PANTS:l,SKIN:A,TOTE:v,COLLAR:k,TRIM:p,GOLD:C}=n,{sin:c,cos:b,PI:g,abs:u,pow:S,min:y,max:x}=Math,T=g*2,Z=[-1,1],U=o%2===1,z=o===0,D=o===1,I=o===2,W=o===3,Y=o===4,s0=o===5,Q=o===6,p0=o===7,f0=o===8,J=o===9,e0=o===10,X=z||D,t0=D||J,K=I||s0||f0||o===11,_=I||W||s0||p0||f0||e0,R=o%6<2||o%6===3,P=($,O)=>Math.sign($)*S(u($),O),m=($,O,a0)=>$+(O-$)*a0,M=$=>x(0,y(1,$)),L=$=>Math.exp(-$*$),N=($,O)=>Array.from({length:$+1},(a0,n0)=>O(n0/$));function B($,O,a0,n0,i0,{closed:w0=!1,cap:g0=!1,gloss:A0=0}={}){const S0=d.length/3,T0=w0?n0:n0+1;for(let b0=0;b0<a0.length;b0++)for(let k0=0;k0<T0;k0++){const[z0,j0,N0,P0=1,R0=$]=i0(a0[b0],k0/n0,b0);if(d.push(z0,j0,N0),e.push(R0,O,P0,A0),b0&&k0<n0){const D0=S0+(b0-1)*T0+k0,q0=k0+1===T0?D0-k0:D0+1;s.push(D0,D0+T0,q0,q0,D0+T0,q0+T0)}}if(g0){const b0=S0+(a0.length-1)*T0;for(let k0=1;k0<T0-1;k0++)s.push(S0,S0+k0,S0+k0+1,b0,b0+k0+1,b0+k0)}}function q($,O,a0,n0,i0,w0=0){B($,O,a0,n0,(g0,A0)=>i0(g0,T*A0),{closed:!0,cap:!0,gloss:w0})}function w($,O,a0,n0){i($,O,a0,...n0.map(([i0,w0,g0])=>[i0,w0,g0]))}function j($,O,[a0,n0,i0],w0,g0="x",A0=.34){q($,O,[[-.46,.64],[-.18,1],[.22,1],[.46,.69]],8,([S0,T0],b0)=>{const k0=S0*w0,z0=w0*T0*c(b0),j0=w0*T0*b(b0);return g0==="x"?[a0+k0,n0+j0,i0-z0]:[a0+j0,n0+z0,i0+k0]},A0)}const F=U?.101:.111,V=U?.137:.15,c0=Y||W||p0;if(c0){const $=(O,a0,n0=0)=>[-.005+(F+.008+n0)*b(a0),O,(V+.011+n0)*c(a0)];q(f,v,[.053,.058,.083,.086],28,(O,a0)=>$(O,a0,O===.053||O===.086?-.002:0),.13);for(const O of Z)for(const a0 of[.41,1.47,2.52])B(f,l,[.045,.057,.083,.091],2,(n0,i0)=>$(n0,O*a0+.084*(i0-.5),.003));w(f,C,.0025,[[F+.008,.059,-.02],[F+.008,.082,-.02],[F+.008,.082,.02],[F+.008,.059,.02],[F+.008,.059,-.02]]),w(f,C,.002,[$(.071,-.1,.005),$(.071,.1,.005)])}const o0=z?-.079:Q?-.044:t0?.048:c0?.083:f0?.015:-.012,G=U?.161:.191,H=U?.172:.178,E=c0?V+.001:t0?V+.018:H,r0=U?p0?.121:.128:X?.156:.161,m0=f0?-.006:Q?.008:0,d0=[[o0,-.006,c0?F:.132,E,.73],[o0+.006,-.007,c0?F+.002:.134,E+.003,.99],[o0+.014,-.007,c0?F+.008:.133,E+.002,.95],...o0<0?[[.023,-.006,.132,H-.002,1],[.071,-.005,.126,r0+.017,1]]:[],[.111,-.004,U?.112:.121,r0+.014,c0?.93:1],[.137,-.001,U?.105:.117,r0+.004,1],[.176,0,U?.1:.113,r0,.98],[.215,.001,U?.1:.113,r0+.002,1],[.25,.003,U?.104:.114,r0+.008,.97],[.284,.005,U?.11:.117,r0+.01,U?.92:.97],[.318,.007,U?.118:.122,G*.9,1],[.35,.006,U?.119:.124,G*.928,1],[.38,.002,U?.111:.121,G*.95,.99],[.414,-.002,U?.109:.116,G,1],[.446,-.007,U?.094:.105,G+.002,.99],[.468,-.009,U?.086:.095,G-.006,1],[.485,-.011,.081,G-.024,.99],[.497,-.011,.075,G-.057,.99],[.509,-.01,.069,.101,.95],[.52,-.008,.064,.079,.82]];function v0($,O,a0=0,n0=1){let i0=1;for(;i0<d0.length-1&&d0[i0][0]<$;)i0++;const w0=d0[i0-1],g0=d0[i0],A0=M(($-w0[0])/(g0[0]-w0[0])),S0=ut=>m(w0[ut],g0[ut],A0),T0=b(O),b0=c(O),k0=M((.45-$)*19),z0=c(12*O+c(5*O)+$*4+o)*.54+b(22*O-$*9)*.46,j0=c(57*$+c(5*O-1.5*$)+O*4)*.62+c(99*$-3*O)*.38,N0=L(($-.16)*11)*j0*(.2+u(b0)*.8),P0=L(($-.32)*12)*u(b0)**5,R0=k0*((X?.002:.004)*z0+.006*N0)+P0*.003*j0,D0=M((o0+.045-$)*24)*(c0?.002:.006)*(c(O*4+o)+.45*b(O*7)),q0=U?.012*L(($-.334)*22)*L((u(b0)-.45)*3.6)*x(0,T0):0,Z0=R0+m0*k0+a0,nt=S0(4)+k0*(.024*z0+.118*N0)-.13*P0;return[S0(1)+(S0(2)+Z0+q0)*P(T0,.925),$+D0,(S0(3)+Z0)*P(b0,.958),nt*n0]}q(f,a,d0,40,([$],O)=>v0($,O));function l0($,O,a0,n0=.002,i0=1){const w0=[O,...d0.map(([g0])=>g0).filter(g0=>g0>O+1e-6&&g0<O+a0-1e-6),O+a0];B(f,$,w0,40,(g0,A0)=>{let S0=1;for(;S0<d0.length-1&&d0[S0][0]<g0;)S0++;const T0=d0[S0-1][0],b0=d0[S0][0],k0=v0(T0,T*A0,n0,i0),z0=v0(b0,T*A0,n0,i0);return k0.map((j0,N0)=>m(j0,z0[N0],(g0-T0)/(b0-T0)))},{closed:!0})}function x0($,O,a0=6,n0=.008){B(f,$,O,a0,([i0,w0,g0,A0=.003,S0=1],T0)=>v0(i0,m(w0,g0,T0),A0+.0014*c(g*T0),S0*(.955+.045*c(g*T0))),{gloss:n0})}function u0($,O,a0){w(f,$,O,a0.map(([n0,i0,w0=.004])=>v0(n0,i0,w0)))}function h0($,O,a0,n0,i0=.005){j(f,$,v0(O,a0,i0),n0)}c0||(l0(a,o0+.006,.003,.0025,.69),l0(a,o0+.013,.0018,.0025,1.07));for(const $ of Z)u0(a,.0016,d0.slice(1,-5).filter((O,a0)=>a0%2===0).map(([O])=>[O,$*1.59,.001])),u0(a,.0018,[[.473,$*1.67],[.485,$*1.68],[.497,$*1.69],[.509,$*1.7],[.52,$*1.71]]);u0(a,.0018,d0.slice(1).map(([$])=>[$,g,.001]));const C0=U?.043:.05,W0=[[.527,-.001,C0+.011,C0+.013,0,.91],[.54,0,C0+.004,C0+.002,0,.875],[.557,.002,C0,C0-.002,0,.79],[.58,.005,C0-.002,C0,0,.69],[.608,.004,C0,.057,0,.64]],L0=z||Y||Q||I||J||W,_0=z||Y,M0=_0||W?k:a,F0=I||W||J||Q;if(F0||t(f,A,[[.499,-.005,.061,.077,0,.81],[.516,-.002,.063,.069,0,.92],...W0],24),F0){q(f,A,[...[[W?.46:.473,.008],[.485,W?.14:.09],[.497,W?.226:.169],[.509,.278],[.52,.394]],...W0],32,([O,a0,n0,i0,w0,g0],A0)=>{const S0=A0/T,T0=n0?.51:a0,b0=S0<=.25?m(-T0,T0,S0*4):m(T0,T-T0,(S0-.25)/.75);if(n0)return[a0+n0*b(b0),O,i0*c(b0),g0];const[k0,z0,j0]=v0(O,b0,S0<=.25?.0036:-.009);return[k0,z0,j0,.862+.049*M((O-.473)/.045)]}),B(f,M0,[[.495,.079,.104,.38,.9],[.506,.075,.097,.39,1],[.526,.067,.082,.45,1],[.533,.06,.066,.51,.93],[.534,.052,.057,.53,.83]],32,([O,a0,n0,i0,w0],g0)=>{const A0=i0+(T-2*i0)*g0;return[-.004+a0*b(A0),O-.016*x(0,b(A0)),n0*c(A0),w0]});for(const O of Z){const a0=[[.439,.241,.263],[.446,.165,.337],[.468,.084,.441],[.485,W?.114:.07,.526],[.497,W?.19:.146,.648],[.509,.259,.758],[.519,.361,.698]];x0(M0,a0.map(([n0,i0,w0])=>[n0,O*i0,O*w0,.01]),7),u0(M0,.0013,a0.map(([n0,i0])=>[n0,O*i0,.009]))}}else L0?t(f,M0,[[.486,-.006,.078,.102,0,.88],[.507,-.003,.083,.094],[.526,-.001,.069,.078],[.533,.001,.063,.066,0,.98],[.534,.002,.059,.059,0,.87]],24):t(f,f0||s0||e0||D?k:a,[[.5,-.008,.074,.107,0,.87],[.508,-.006,.077,.103],[.52,-.003,.068,.083],[.523,-.002,.063,.073,0,.88],[.5235,-.002,.053,.051,0,.85]],24);const G0=($,O,a0,n0,i0)=>{const w0=[O,...d0.map(([g0])=>g0).filter(g0=>g0>O&&g0<a0),a0];x0($,w0.map(g0=>[g0,-.076,.076,.004]),3),u0($,.0015,w0.map(g0=>[g0,.078,.005]));for(const g0 of n0)h0(i0,g0,0,.0058,.0065)},Y0=($,O,a0,n0,i0,w0,g0)=>{const A0=$*(n0+i0)*.5,S0=[O,O+.014,(O+a0)/2,a0];x0(a,S0.map((b0,k0)=>[b0,$*(i0+(k0?0:.07)),$*(n0-(k0?0:.07)),.005,k0?.98:.78]));for(const b0 of[i0,n0])u0(a,.0015,S0.map(k0=>[k0,$*b0,.006]));x0(i0===0?k:a,[[a0-.011,$*i0,$*n0,.006,.59],[a0,$*i0,$*n0,.008,.8]]),x0(g0,[[a0-(w0?.024:.007),$*i0,$*n0,.011,.95],[a0-.004,$*i0,$*n0,.01,1.05],[a0+.005,$*i0,$*n0,.007]]),w0&&h0(J||D?C:p,a0-.011,A0,.0065,.012)};if(z){x0(k,[[.218,.01],[.25,.079],[.284,.166],[.318,.241],[.35,.298],[.38,.351],[.414,.404],[.446,.51],[.468,.588],[.485,.656],[.509,.733]].map(([O,a0])=>[O,-a0,a0,.004]),9);for(const O of Z){const a0=[[.218,.01,.024],[.25,.079,.226],[.284,.166,.381],[.318,.241,.531],[.35,.298,.67],[.38,.351,.758],[.414,.404,.824],[.425,.437,.744],[.435,.466,.88],[.446,.51,.855],[.468,.588,.926],[.485,.656,1.014],[.509,.733,.966]];x0(a,a0.map(([n0,i0,w0])=>[n0,O*i0,O*w0,.01,1.045]),6),u0(a,.0027,a0.map(([n0,i0])=>[n0,O*i0,.011])),u0(a,.0016,a0.map(([n0,,i0])=>[n0,O*i0,.009])),Y0(O,.011,.101,1.02,.324,!1,a)}x0(a,[[.324,-.79,-.299,.008,.76],[.336,-.79,-.299,.009,1.05]]),u0(a,.0027,[[.218,0,.006],[.176,.063,.004],[.111,.078,.004],[.023,.089,.004],[-.042,.13,.004],[-.075,.26,.004]]);for(const O of[.206,.131])h0(p,O,.025,.009,.005)}else if(D){const $=[[.327,.01],[.35,.087],[.38,.191],[.414,.289],[.446,.395],[.468,.47],[.485,.55],[.497,.66],[.509,.76]];x0(k,$.map(([O,a0])=>[O,-a0,a0,.004]),9);for(const O of Z){const a0=[...d0.filter(([n0])=>n0<.318).map(([n0])=>[n0,.014]),...$];x0(k,a0.map(([n0,i0])=>[n0,O*i0,O*(i0+.053),.005]),2),u0(a,.0028,a0.map(([n0,i0])=>[n0,O*(i0+.067),.006])),Y0(O,.085,.16,.917,.299,!0,k),Y0(O,.282,.354,.851,.338,!1,k)}l0(k,o0+.006,.007,.003);for(const O of[.097,.165,.235,.305])h0(C,O,-.052,.009,.008)}else if(Q||J){for(const $ of Z)Y0($,.264,.371,.863,.226,!0,a),u0(a,.002,[[o0+.02,$*.28],[.176,$*.276],[.264,$*.42]]),u0(a,.002,[[.37,$*.229],[.376,$*.49],[.397,$*.799],[.423,$*1.26]]);G0(a,o0+.011,.472,[.085,.151,.218,.285,.351,.417],J?C:p),J&&l0(a,o0+.005,.027,.004,.87)}else if(I||e0)G0(I?p:a,.374,I?.472:.504,I?[.391,.439]:[.39,.429,.465],k),I&&(l0(k,.291,.015),l0(p,.308,.021),l0(k,.332,.004),x0(k,[[.371,-.633,-.461,.005],[.393,-.633,-.461,.005]]),x0(a,[[.376,-.59,-.492,.009],[.388,-.59,-.492,.009]]));else if(Y)G0(a,.103,.503,[],k),Y0(-1,.261,.355,.838,.193,!1,a),u0(p,.004,[[.335,-.29,.011],[.366,-.304,.011]]);else if(s0)for(const $ of[.049,.099,.149,.199,.249,.299,.349,.399,.449])l0(k,$,.013,.0028);else if(f0)for(const $ of Z){const O=[[o0+.02,1.06],[.071,1.1],[.111,1.11],[.137,1.12],[.176,1.13],[.215,1.17],[.25,1.21],[.284,1.24],[.318,1.27],[.35,1.35],[.38,1.44],[.414,1.49]];x0(p,O.map(([a0,n0])=>[a0,$*n0,$*(g-n0),.005]),10),u0(k,.0024,O.map(([a0,n0])=>[a0,$*n0,.005])),u0(k,.0026,[[.402,$*1.2],[.446,$*1.04],[.468,$*.945],[.485,$*.86],[.509,$*.766]])}else if(p0){const $=[[.088,1.01],[.111,.886],[.137,.712],[.176,.532],[.215,.38],[.25,.247],[.284,.13],[.318,0],[.35,-.096],[.38,-.198],[.414,-.294],[.446,-.4],[.468,-.467],[.485,-.528],[.497,-.616],[.509,-.74]];x0(k,$.slice(7).map(([O,a0])=>[O,a0-.007,.007-a0,.004]),8);for(const O of Z){const a0=O>0?$:$.slice(7);x0(a,a0.map(([n0,i0])=>[n0,O*i0,O*(i0-.132),.008,1.06])),u0(a,.0023,a0.map(([n0,i0])=>[n0,O*i0,.009]))}for(let O=0;O<3;O++)u0(a,.0022,[[.116+O*.012,-.9],[.108+O*.011,-.48],[.118+O*.01,0],[.116+O*.007,.61]])}else if(G0(a,c0?.114:.022,W?.458:.489,W?[.131,.197,.262,.327,.392]:[.131,.197,.262,.327,.392,.457],W?k:C),W){const $=(O,a0,n0)=>{const i0=v0(O,a0,.006);for(let w0=0;w0<7;w0++){const g0=w0*T/7,A0=v0(O+n0*b(g0),a0+n0*c(g0)*7.6,.006);w(f,k,.00145,[i0,A0])}j(f,C,i0,.0032)};u0(a,.002,[[.337,-.54,.005],[.35,-.56,.005],[.367,-.54,.005],[.384,-.48,.005]]),$(.384,-.48,.009),$(.361,-.62,.007),$(.353,-.51,.005);for(const O of Z)x0(a,[[.116,.54],[.137,.497],[.176,.49],[.215,.512],[.25,.556],[.284,.612]].map(([n0,i0])=>[n0,O*i0,O*(i0+.047),.002,.945]),2)}else l0(a,o0+.006,.029,.004,.82);if(_0){const $=[[.495,.142],[.468,.123],[.446,.108],[.414,.097],[.38,.094],[.35,.1],[.318,.122],[.284,.141],[.25,.155],[.224,.14]];Y&&$.push([.176,.162],[.135,.17],[.107,.003]),x0(p,$.reverse().map(([O,a0])=>[O,-a0,a0,.012]),8,.19),t(f,p,[[.452,.099,.009,.012,0,.78],[.474,.097,.014,.022],[.497,.082,.014,.023],[.504,.074,.012,.019]],12,0,.17)}if(_0)for(const $ of Z){const O=$*(_0?.208:.14),a0=[[.421,$*.279,$*.315],[.446,$*.192,$*.415],[.468,O,$*.537],[.485,O,$*.666],[.497,O,$*.76],[.509,O,$*.951]];x0(M0,a0.map(([n0,i0,w0])=>[n0,i0,w0,.017]),6),u0(M0,.0019,a0.map(([n0,i0])=>[n0,i0,.019]))}for(const $ of Z){const O=h+($===1?2:0),a0=O+1,n0=U?.836:.945,i0=U?.026:.029,w0=W?-.148:p0?-.128:e0?-.24:f0?-.155:-.182,g0=[[-.12,.062,.057,1,O,.002,0,.68],[-.087,.066,.061,.96,O,.001,0,.64],[-.044,.069,.066,1,O,0,-.008,.47],[-.012,.071,.068,1,O,-.003,-.012,.3],[.011,.069,.066,1,O,-.004,-.016,.21],[.029,.062,.063,1,O,-.006,-.024,.16],[.043,.054,.057,1,O,-.01,-.037],[.053,.036,.047,1,O,-.011,-.055],[.057,.011,.023,.96,O,-.012,-.078]],A0=([P0,R0,D0,q0=1,Z0=O,nt=0,ut=0,zt=0],vt)=>{const se=b(vt),Ot=c(vt),kt=c(6*vt+22*P0+$)*.5+c(87*P0+Ot*2.1+$)*.42+.27*c(3*vt+1.3),s1=.004*kt*zt;return[nt+(n0*R0+s1)*se,P0+zt*.005*c(vt+82*P0),$*ut+(n0*D0+s1)*Ot,q0*(1+kt*.084*zt),Z0]},S0=[[-.275,i0,i0*.91,.91,a0],[-.251,i0+.001,i0*.94,.99,a0],[-.236,.032,.028,1,a0,-.001,.001],[-.215,.032,.029,1,a0,-.002,.001],[-.179,.036,.031,1,a0,-.002,.001],[-.151,.039,.034,1,a0,-.001,.001],[-.122,.044,.037,1,a0,.002,.002],[-.083,.047,.042,1,a0,.004,.001],[-.046,.046,.042,.97,a0,.001],[-.023,.043,.041,.93,a0,-.003],[-.279,.042,.041,.96,O,-.004],[-.249,.045,.043,.98,O,-.004],[-.211,.05,.046,1,O,-.002],[-.169,.053,.049,.94,O,.001],[-.129,.054,.05,.86,O,.002],[-.094,.053,.05,.78,O]];for(const P0 of S0.slice(0,2))P0[1]/=n0,P0[2]/=n0;q(O,A,S0.slice(0,_?S0.length:5),20,(P0,R0)=>{const D0=A0(P0,R0);if(P0[4]===a0){const q0=L((P0[0]+.189)*14)*L((c(R0)*$-.82)*5),Z0=L((P0[0]+.043)*30)*L((b(R0)-.94)*7);D0[2]+=$*.0013*q0,D0[3]+=.021*q0-.056*Z0}return D0});const T0=[[-.23,.039,.037,.76,a0],[-.224,.041,.039,1,a0],[-.209,.043,.04,.99,a0],[-.198,.042,.041,.89,a0,.001,0,.23],[-.185,.049,.045,1,a0,.002,0,.53],[-.164,.046,.044,.94,a0,0,0,.62],[-.139,.049,.046,1,a0,.001,0,.56],[-.112,.05,.047,.96,a0,.003,0,.8],[-.082,.054,.05,.97,a0,.001,0,.82],[-.067,.055,.053,1,a0,.002,0,1],[-.05,.052,.05,.83,a0,-.002,0,1.35],[-.03,.055,.052,1,a0,-.004,0,.8],[-.279,.055,.052,.91,O,-.006,0,.81],[-.253,.056,.055,1,O,-.003,0,1.24],[-.233,.055,.051,.87,O,0,0,1.09],[-.215,.063,.055,1,O,-.001,0,1.27],[-.19,.059,.055,.95,O,.001,0,.79],[-.163,.061,.056,1,O,.001,0,.69]],b0=W||p0?.004:0,k0=[[w0,.062+b0,.06+b0,.75,O,.002],[w0+.006,.064+b0,.061+b0,1,O,.002],[w0+.018,.063+b0,.061+b0,.97,O,.002,0,.36]],z0=_?w0+.021:-.145;q(O,f0?p:a,[..._?k0:T0,...g0.filter(([P0])=>P0>z0)],18,A0);const N0=(P0,R0,D0,q0,Z0,nt=1)=>{t(P0,R0,[[D0,0,(q0-.002)*n0,(q0-.004)*n0,0,nt*.79],[D0+.002,0,q0*n0,(q0-.002)*n0,0,nt],[D0+Z0,0,(q0+.001)*n0,(q0-.001)*n0,0,nt]],18)};if(_)if(s0)for(const[P0,R0]of[[-.151,.065],[-.101,.068],[-.051,.072]])N0(O,k,P0,R0,.012);else N0(O,I||W||f0?k:a,w0-.002,.069+b0,W?.014:.011),I&&N0(O,p,w0+.015,.069,.006);else if(N0(a0,z||D?k:a,-.24,.041,.024),N0(a0,a,-.218,.045,.012,.89),z||D)for(const P0 of[-.204,-.189,-.174])j(a0,z?p:C,[-.008,P0,$*.043*n0],.005,"z");else j(a0,J?C:k,[-.009,-.225,$*.037*n0],.005,"z")}if(K){const $=U?.118:.135,O=f0?.064:.073,a0=f0?.112:s0?.085:.055,n0=s0?.421:.45,i0=-.175,w0=(b0,k0,z0,j0)=>[z0*P(b(b0),.584),k0,j0*P(c(b0),.584)],g0=([b0,k0,z0,j0,N0=1],P0)=>{const[R0,D0,q0]=w0(P0,b0,z0,j0);return[k0+R0,D0,q0,N0]};q(f,v,[[a0,i0,.044,$-.026,.72],[a0+.009,i0,O-.009,$-.009,.92],[a0+.028,i0,O,$,1],[a0+.056,i0,O+.002,$+.001,1],[.221,i0,O,$,.96],[.329,i0,O-.002,$,1],[n0-.052,i0+.006,O-.005,$-.009,.97],[n0-.025,i0+.01,.058,$-.021],[n0-.006,i0+.012,.042,$-.041],[n0,i0+.013,.029,$-.055,.94]],24,g0,.065),w(f,v,.008,[[i0,n0-.003,-.041],[i0+.011,n0+.027,-.022],[i0+.011,n0+.027,.022],[i0,n0-.003,.041]]);for(const b0 of Z){const k0=[[i0+.024,.342,.091,.019,1,0],[-.108,.441,.116,.022,.77,.59],[-.061,.483,.123,.022,.43,.88],[-.021,.501,.125,.022,.12,1],[.015,.493,.123,.021,-.36,.94],[.047,.473,.118,.021,-.81,.57],[.077,.443,.115,.021,-.91,.42]];for(const D0 of[.414,.38,.35,.318,.284,.25,.215,.176]){const q0=.635+(U?.09:0)+M((.414-D0)/.152)*.144+(D0<.284?(.284-D0)*3.51:0),[Z0,nt,ut]=v0(D0,q0,.015);k0.push([Z0,nt,ut,D0>.22?.021:.017,-1,0])}k0.push([.012,.142,r0+.019,.013,-.1,0,.98],[-.064,.117,r0+.012,.013,.14,0,1],[-.133,a0+.032,$-.005,.013,-1,0]),q(f,v,k0,8,([D0,q0,Z0,nt,ut,zt,vt=0],se)=>{const Ot=P(c(se),.56),kt=P(b(se),.53);return[D0-.008*ut*kt,q0+.008*zt*kt-nt*Ot*vt,b0*(Z0+nt*Ot*(1-vt)+.006*vt*kt),.83+.17*kt]},.046);const z0=k0.slice(0,-3).map(([D0,q0,Z0,nt,ut,zt])=>[D0-.007*ut,q0+.008*zt,b0*(Z0+nt*.71)]);w(f,p,.0016,z0);const[j0,N0,P0]=k0[12];w(f,p,.0035,[[j0+.007,N0-.007,b0*(P0-.018)],[j0+.013,N0-.007,b0*(P0+.018)],[j0+.013,N0+.007,b0*(P0+.018)],[j0+.007,N0+.007,b0*(P0-.018)],[j0+.007,N0-.007,b0*(P0-.018)]]);const R0=[[i0-.018,a0+.018,$-.006],[i0-.022,.213,$+.001],[i0-.022,.327,$],[i0-.015,n0-.052,$-.009],[i0-.008,n0-.025,$-.02],[i0-.005,n0-.005,$-.04],[i0,n0+.002,$-.061],[i0,n0+.003,0]].map(([D0,q0,Z0])=>[D0,q0,Z0*b0]);w(f,p,.0035,R0),w(f,v,.0026,R0.map(([D0,q0,Z0])=>[D0-.012,q0,Z0])),w(f,C,.003,[R0[4],[i0-.026,n0-.047,b0*($-.016)],[i0-.031,n0-.053,b0*($-.018)]])}const A0=i0-O-.009,S0=a0+.162;q(f,f0?p:v,[[a0+.024,A0+.003,.013,$-.05,.78],[a0+.033,A0,.029,$-.027,1],[a0+.061,A0,.031,$-.019,1],[S0-.025,A0,.027,$-.02,.92],[S0,A0+.003,.02,$-.025,.82]],16,g0,.09),q(f,s0?v:p,[[S0-.036,A0-.01,.023,$-.035,.77],[S0-.026,A0-.005,.032,$-.017,1],[S0+.001,A0+.004,.029,$-.016,.97],[S0+.013,A0+.009,.016,$-.022,.93]],16,g0,.095);const T0=A0-.034;w(f,s0?p:v,.009,[[T0,S0-.017,0],[T0,S0-.051,0]]),j(f,C,[T0-.008,S0-.042,0],.008),I||f0?w(f,k,.003,[[i0-O+.001,.314,-.047],[i0-O-.004,.29,0],[i0-O+.001,.314,.047]]):(j(f,p,[i0-O,.322,0],.024),j(f,C,[i0-O-.012,.322,0],.012))}if(R){const $=z||Q,[O,a0,n0,i0,w0]=z?[.206,.044,-.094,-.36,.28]:Q?[.181,.059,-.12,-.379,.37]:D?[.146,.051,-.106,-.31,.48]:W?[.184,.064,-.151,-.382,.58]:J?[.135,.053,-.121,-.289,.46]:[.156,.058,-.111,-.342,.71],g0=.009,A0=$?1:W?.84:1.08,S0=W?v:p,T0=(z0,j0,N0=1,P0=1)=>[O*N0*P(b(z0),w0),j0,g0+a0*N0*P(c(z0),w0),P0],b0=([z0,j0,N0],P0)=>T0(P0,z0,j0,N0);q(r,v,[[i0,.86*A0,.63],[i0+.007,.96*A0,.92],[i0+.022,A0,1],[m(i0,n0,.38),m(A0,1,.49),.98],[n0-.056,1,.97],[n0-.024,1,.96],[n0-.012,.98,.89],[n0,.91,.86]],28,b0,W?.024:.154);const k0=(z0,j0,N0,P0)=>w(r,N0,P0,N(28,R0=>T0(T*R0,z0,j0)));if(k0(n0-.019,1.008,S0,.003),k0(i0+.017,A0*.995,v,.0035),W)for(let z0=1;z0<10;z0++){const j0=z0/10,N0=m(A0,1,y(1,j0*1.43));k0(m(i0+.013,n0-.019,j0),N0,v,.0019)}else{const z0=$?.075:.06;B(r,v,[[n0-z0,1.062,.78],[n0-z0+.006,1.073,1],[n0-.013,1.031,1],[n0-.003,.949,.98]],14,([j0,N0,P0],R0)=>{const D0=(.14+.72*R0)*g,q0=T0(D0,j0,N0,P0);return q0[1]+=.01*u(2*R0-1),q0},{gloss:.12}),w(r,S0,.002,N(14,j0=>T0((.135+.73*j0)*g,n0-z0+.004+.01*u(2*j0-1),1.074))),w(r,C,.004,[[0,n0-z0+.019,g0+a0*1.1],[0,n0-z0-.014,g0+a0*1.1]]),j(r,C,[0,n0-z0,g0+a0*1.11],.012,"z",.74)}w(r,p,.003,[[-O*.77,n0,g0],[O*.77,n0,g0]]),w(r,C,.003,[[O*.63,n0+.003,g0],[O*.77,n0+.006,g0+.016]]);for(const z0 of Z){for(const j0 of Z){const N0=[z0*O*.456,n0-.011,g0+j0*a0*.737],P0=[z0*.048,-.009,j0*.0045],R0=[z0*O*.456,n0+.007,g0+j0*a0*.58];w(r,v,.008,[N0,R0]),w(r,C,.0026,N(8,D0=>[R0[0]+.008*b(D0*T),R0[1]+.008*c(D0*T),R0[2]])),w(r,v,.006,[R0,[z0*O*.446,n0*.52,g0*.5+j0*.011],[z0*.061,-.019,j0*.005],P0]),W||j(r,p,[z0*O*.58*A0,i0,j0*.026+g0],.005,"z")}w(r,v,.0028,[[z0*O*.98*A0,i0+.021,g0],[z0*O*m(A0,1,.49),m(i0,n0,.38),g0],[z0*O,n0-.056,g0],[z0*O*.966,n0-.009,g0]])}w(r,v,.009,[[-.052,-.009,0],[.052,-.009,0]])}}const ht=10.613,Ee=-374.05,Ve=-238.13,He=Math.PI*2,{sin:Vt,cos:Kt}=Math,Me=n=>n-Math.floor(n),pe=0,Ge=1,z1=2,k1=8,yn=12,Oe=0,xe=1,me=2,A1=3,bn=4,wn=5,S1=6,Mn=7,zn=9,kn=10,O1=39,ze=54,o1=[["28384f 32435d 414654","223149 29384e 383d4d","513531 352f31"],["e5b798 6a8e93 c75346","f3e9d7 3b4859 5b504c","86482e 453132"],["b44635 f1b84e 427282","465774 38465b 55514c","213949 3b3743"],["fcf3e4 99babe e2bd61","6b91ad 3b5568 945d51","b27440 9f573a"],["eff5f8 b8cedf c7ddec","263549 49494e 31333e","46322d 2c3540"],["a53837 1d7172 f3e9df","e9dfd1 323f55 366084","d7b487 754636"],["756851 839083 55616b","625345 3b4251 283443","6c3925 42302c"],["e5af9d 932b35 167575","ece3d7 263349 444758","462624 b7805a"],["256082 3b6351 964743","293247 485568 323339","323240 1f3945"],["557da2 6e8ba1 527198","f9ecd7 222940 624b4b","775039 a3653d"],["b1a18a c4ced3 536575","293448 795b48 353e43","875134 302d31"],["c4826a 9fb59a d3a877","3c4b61 304758 816449","893b27 333548"]];function C1(n,o){const d=!!o,s=[],e=[],t=[];function i(C,c,b,g=12,u=0,S=0){d||(g=5);let y=s.length/3;for(let x=0;x<b.length;x++){const[T,Z,U,z,D=0,I=1]=b[x];for(let W=0;W<g;W++){const Y=He*W/g;if(s.push(Z+U*Kt(Y),T,u+D+z*Vt(Y)),t.push(C,c,I,S),x){const s0=y+(x-1)*g+W,Q=y+(x-1)*g+(W+1)%g;e.push(s0,s0+g,Q,Q,s0+g,Q+g)}}}for(let x=1,T=y+g*(b.length-1);x<g-1;x++)e.push(y,y+x,y+x+1,T,T+x+1,T+x)}function f(C,c,b,g,u,S,y,x,T=8,Z=0){const U=[];for(let z=0;z<=T/2;z++){const D=Math.PI*(2*z/T-.5);U.push([g+y*Vt(D),b,S*Kt(D),x*Kt(D)])}i(C,c,U,T,u,Z)}function h(C,c,b,g,u,S=u,y=0){const x=new y0().subVectors(g,b).normalize(),T=new y0(0,0,1);Math.abs(x.z)>.93&&T.set(1,0,0),T.cross(x).normalize();const Z=new y0().crossVectors(T,x),U=s.length/3;for(let z=0;z<6;z++){const D=z*He/6,I=T.clone().multiplyScalar(Kt(D)).addScaledVector(Z,Vt(D));s.push(b.x+I.x*u,b.y+I.y*u,b.z+I.z*u,g.x+I.x*S,g.y+I.y*S,g.z+I.z*S),t.push(C,c,1,y,C,c,1,y);const W=U+2*z,Y=U+2*((z+1)%6);e.push(W,W+1,Y,Y,W+1,Y+1)}}function r(C,c,b,...g){for(let u=1;u<g.length;u++)h(C,c,new y0(...g[u-1]),new y0(...g[u]),b)}let a;if(d){const C={P:s,I:e,A:t,loft:i,bead:f,seam:r,BODY:pe,HEAD:Ge,LEG:z1,ARM:k1,BAG:yn,COAT:Oe,PANTS:xe,SKIN:me,HAIR:A1,TOTE:bn,COLLAR:wn,SHOE:S1,TRIM:Mn,GOLD:zn,SOLE:kn,near:d};gn(C,n),mn(C,n),a=fn(C,n,o)}else{i(pe,xe,[[-.086,-.004,.078,.123],[.04,0,.107,.15]]),i(pe,Oe,[[.004,0,.134,.17],[.45,0,.112,.199],[.52,0,.073,.093]]),i(pe,me,[[.49,0,.059,.066],[.609,.016,.052,.058]]),i(Ge,me,[[0,.035,.048,.051],[.114,0,.098,.085],[.175,0,.09,.081]]),i(Ge,A1,[[.088,-.026,.074,.09],[.151,0,.102,.095],[.234,-.013,.066,.06]]);for(let C=0;C<2;C++){const c=z1+C*3,b=k1+C*2;i(c,xe,[[-.466,0,.067,.065],[.032,0,.074,.067]]),i(c+1,xe,[[-.426,0,.055,.055],[.027,0,.068,.067]]),i(c+2,S1,[[-.086,.044,.14,.059],[.041,.01,.085,.057]]),i(b,Oe,[[-.323,0,.055,.053],[.035,0,.069,.068]]),i(b+1,me,[[-.39,0,.025,.028],[.035,0,.052,.049]])}}const l=new Uint8Array(s.length).fill(220),A=new Int8Array(s.length);a&&(l.set(a.pigment,a.first*3),A.set(a.blink,a.first*3));const v=new L1;v.setAttribute("pigment",new Wt(l,3)),v.setAttribute("closure",new Wt(A,3)),v.setAttribute("position",new E0(s,3)),v.setAttribute("joint",new E0(t,4)),v.setIndex(e);const k=v.attributes.position,p=k.clone();for(let C=0;C<p.count;C++){const c=t[4*C];c>=2&&c<=7&&p.setZ(C,s[C*3+2]+(c<5?-.087:.087)),(c===3||c===6)&&p.setY(C,s[C*3+1]-.424),(c===9||c===11)&&p.setY(C,s[C*3+1]-.302)}return v.setAttribute("position",p),v.computeVertexNormals(),v.setAttribute("position",k),v}function An(n,o,d){const s=d*17.41,e=(l,A)=>{const v=l.split(" ");return v[Math.floor(Me(s*A+.257)*v.length)]},[t,i,f]=o1[n.type],h=(d*ze+O1)*4,r=![0,1,4,7,10].includes(n.type),a=[e(t,1.13),e(i,3.08),e("ebb18a f0be9f da9d7b f6c5ac e7ae91",4.65),e("241921 221b1c 3f2b21 2d201e 372829",2.15),e(f,7.57),r?"eddfcd":"fcfafa",r?"c9c4bd":"352c29","223042","985244","d7ae69",r?"f4f2e8":"24212a","eee6db","503328","fffcf3","120f12"];n.type===3&&(a[4]="d79f58"),d===Jt.actor&&(a[0]="f4be59",a[1]="517b99",a[3]="422625"),d===90&&(a[0]="276275",a[1]="394969"),n.type===6&&(a[3]="4c423c"),n.type===5&&(a[5]="f3ecda");for(let l=0;l<a.length;l++){const A=parseInt(a[l],16);o[h+l*4]=(A>>16)/255,o[h+l*4+1]=(A>>8&255)/255,o[h+l*4+2]=(A&255)/255}}function Sn(){const n=[],o=[54.55,55.65,56.72,57.69,Jt.radius,60.35,61.42,62.49],d=[[14.9,6.9,6.45,17.8,Jt.mark,8.35,11.7,19.3],[6.2,17.6,12.8,6.6,15.1,9.3,5.9,10.4]],s=[1.03,1.18,1.19,1.37,Jt.speed,1.21,1.19,1.05];for(let e=0;e<o.length;e++){const t=o[e];for(let i=0;i<18;i++){const f=e*31.26+i*7.786,h=i%9===0,r=i<9?.66:-2.34,a=h?d[i===0?0:1][e]:8+(Me(f*.29)-.5)*14,l=h?[[4,0,5,1,3,2,4,5],[9,8,4,11,0,1,10,6]][i===0?0:1][e]:Math.floor(Me(f*1.81)*o1.length);n.push({a:r+He/18*(i%9)+a/t,r:t,dir:e<4?1:-1,speed:s[e],type:l,seed:f,size:(l%2?.952:1.013)+(Me(f*.703)-.5)*.08})}}return n}const j1=`
  uniform highp sampler2D uPose;
  uniform mat4 uSunMatrix;
  attribute float actor;
  attribute vec4 joint;
  attribute vec3 pigment, closure;
  uniform float uTime;
  varying vec3 albedo, N, P, sunUV, localPosition;
  flat varying float fabric;
  varying float gloss;
  void main(){
    int row=int(actor), j=int(joint.x)*3;
    vec4 x=texelFetch(uPose,ivec2(j,row),0);
    vec4 y=texelFetch(uPose,ivec2(j+1,row),0);
    vec4 z=texelFetch(uPose,ivec2(j+2,row),0);
    mat3 rot=transpose(mat3(x.xyz,y.xyz,z.xyz));
    fabric=joint.y;
    localPosition=position;
    if (joint.x==1.) {
      float interval=3.18+2.31*fract(actor*.9126);
      float cycle=fract(uTime/interval+actor*.47131)*interval;
      float blink=smoothstep(0.,.069,cycle)*(1.-smoothstep(.08,.18,cycle));
      localPosition+=closure*(blink/6500.);
      if(fabric>=11.)localPosition.x-=.004*blink;
      if(fabric>=12.) {
        float scan=sin(uTime*1.2+actor*1.6);
        localPosition.z+=.00114*smoothstep(.46,.62,abs(scan))*sign(scan);
        localPosition.y+=.00044*sin(uTime*.95+actor);
      }
      if(fabric==3.){
        float loose=1.-smoothstep(-.102,.076,position.y);
        localPosition.z+=.010*loose*sin(5.45*uTime+actor+12.*position.y);
        localPosition.x+=.006*loose*cos(10.8*uTime+.17*actor+7.*position.z);
      }
    }
    P=rot*localPosition+vec3(x.w,y.w,z.w);
    N=rot*normal;
    gloss=joint.w;
    albedo=texelFetch(uPose,ivec2(${O1}+int(joint.y),row),0).rgb*joint.z*(pigment/220.);
    sunUV=(uSunMatrix*vec4(P,1.)).xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,$1=`
  uniform bool uClose;
  uniform mat4 uCast;
  uniform highp sampler2D uCastDepth;
  uniform float uPitch;
  // The map covers the bridge immediately in front of the camera. Blend
  // into the much cheaper projected silhouette beyond that volume.
  vec2 visibility(vec3 point,float bias){
    if(!uClose)return vec2(1.,0.);
    vec3 uv=(uCast*vec4(point,1.)).xyz*.5+.5;
    vec2 edge=abs(uv.xy-.5);
    float strength=1.-smoothstep(.405,.49,max(edge.x,edge.y));
    if(strength==0.)return vec2(1.,0.);
    vec2 pixel=uv.xy/uPitch-.5;
    vec2 f=fract(pixel);
    vec2 origin=(floor(pixel)+.5)*uPitch;
    vec2 sum=vec2(0.);
    for(int i=-1;i<3;i++)for(int j=-1;j<3;j++){
      vec2 a=vec2(i,j);
      vec2 w=max(1.6-abs(a-f),0.);
      float z=texture2D(uCastDepth,origin+a*uPitch).r;
      sum+=w.x*w.y*vec2(smoothstep(-.00009,.00009,z-uv.z+bias*uPitch),1.);
    }
    return vec2(sum.x/sum.y,strength);
  }`,Cn=$1+`
  varying vec3 albedo, N, P, sunUV, localPosition;
  flat varying float fabric;
  varying float gloss;
  uniform float uNight, uTexel;
  uniform bool uAnime;
  uniform highp sampler2D uDepth;
  const vec3 sun=vec3(-.6392,.7042,.3077);
  void main(){
    vec3 v=normalize(cameraPosition-P);
    vec3 n=normalize(N);
    if(dot(n,v)<0.) n=-n;
    float direct=smoothstep(-.00008,.00008,
      texture2D(uDepth,sunUV.xy).r-sunUV.z+1.2*uTexel);
    float facing=dot(n,sun);
    vec2 exposed=visibility(P,.46+.73*(1.-abs(facing)));
    float castFactor=mix(1.,exposed.x,exposed.y);
    direct*=castFactor;
    float key=max(0.,facing)*direct;
    float h=max(0.,dot(n,normalize(v+sun)));
    float sky=.5+.5*n.y;
    bool skin=fabric==2.;
    float rim=pow(1.-clamp(abs(dot(n,v)),0.,1.),3.)*(skin ? .58 : 1.);
    bool hair=fabric==3.;
    vec3 base=albedo;
    // A softer penumbra on cheeks and knuckles. Most volume comes from
    // the sky, the bounce from the wooden deck, and the warm rim light.
    if(skin) key=smoothstep(-.5,1.,facing)*direct;
    float close=1.-smoothstep(.00055,.0024,length(fwidth(localPosition)));
    if(fabric==0. || fabric==1. || fabric==4.){
      vec3 p=localPosition;
      float twill=sin((p.y+.34*p.z+.29*p.x)*2200.);
      float micro=sin(dot(floor(p*800.),vec3(12.,19.,53.)));
      base*=1.+close*(.022*twill+.024*micro);
    }
    base*=.895+.105*castFactor;
    vec3 lit=mix(vec3(.605,.507,.479),vec3(.684,.804,.983),sky);
    vec3 day=base*(lit+vec3(.52,.447,.323)*key);
    float glint=pow(h,37.)*direct;
    day+=rim*(.019+gloss*.14+.045*key)+glint*(.017+.58*gloss);
    if(skin) {
      day+=vec3(.051,.012,.004)*(1.-key)+vec3(.065,.042,.019)*rim;
    }
    if(hair) day+=vec3(.081,.075,.067)*pow(max(0.,h),12.)*(.38+.62*direct);
    if(uAnime){
      float bright=.32*smoothstep(-.39,-.28,facing)+.68*smoothstep(.04,.12,facing*direct);
      day=base*mix(vec3(.54,.55,.76),vec3(1.16,1.067,.95),bright);
      if(skin) day=base*mix(vec3(.854,.68,.739),vec3(1.14,1.08,1.),bright)+vec3(.069,.019,.023);
      day+=vec3(.064,.048,.108)*(1.-bright)+vec3(.027,.014,.007);
      day-=max(day-.78,0.)*.52;
      day+=vec3(1.,.879,.654)*(.043+.37*gloss)*smoothstep(.919,.925,h)*direct;
      day+=vec3(.41,.28,.23)*smoothstep(.68,.8,rim)*bright;
    }
    // Warm promenade lamps, cool city fill, and a rim from the skyline.
    vec3 lamp=normalize(vec3(.32,.79,-.53));
    float keyN=smoothstep(-.34,1.,dot(n,lamp));
    vec3 night=base*(vec3(.224,.302,.489)+vec3(.54,.346,.195)*keyN);
    night+=vec3(.15,.21,.31)*rim*(.39+.61*sky);
    night+=vec3(.83,.55,.29)*gloss*pow(max(0.,dot(n,normalize(lamp+v))),23.);
    if(skin) night+=base*vec3(.199,.117,.07)*(.62+.38*keyN);
    if(skin){
      // Skylight on the shadowed side of faces and a trace of warm
      // reflection from the lamps even when the actor faces away.
      float eyeLight=max(0.,dot(n,normalize(v+vec3(.32,.31,-.15))));
      if(!uAnime)day+=base*vec3(.132,.134,.157)*eyeLight*(1.-key);
      night+=base*vec3(.21,.185,.131)*eyeLight;
    }
    if(hair) {
      float fiber=sin(1804.*localPosition.z+310.*localPosition.y);
      day*=1.+.07*fiber*close;
      night*=1.+.05*fiber*close;
    }
    if(fabric==13.){day=base;night=base*.72;}
    vec3 haze=mix(vec3(.823,.885,.953),vec3(.182,.253,.42),uNight);
    float d=max(0.,length(cameraPosition-P)-80.);
    gl_FragColor=vec4(mix(mix(day,night,uNight),haze,1.-exp(-d*(.000047+d*.000000055))),1.);
  }`,jn=`
  uniform highp sampler2D uPose;
  uniform mat4 uSunMatrix;
  uniform highp sampler2D uDepth;
  uniform float uTexel;
  attribute float actor;
  varying vec2 uvGround;
  flat varying vec4 legs[3],arms[2],body,feet,shoe;
  flat varying float light;
  vec3 jointAt(int i){
    int j=i*3, row=int(actor);
    return vec3(texelFetch(uPose,ivec2(j,row),0).w,texelFetch(uPose,ivec2(j+1,row),0).w,
                texelFetch(uPose,ivec2(j+2,row),0).w);
  }
  vec2 project(vec3 p){return p.xz+(p.y-${ht})*vec2(.9077,-.43695);}
  void main(){
    vec3 root=jointAt(0);
    vec2 head=project(jointAt(1))+vec2(.132,-.062);
    body=vec4(project(root),head);
    legs[0]=vec4(project(jointAt(4)),project(jointAt(7)));
    legs[1]=vec4(project(jointAt(3)),project(jointAt(6)));
    legs[2]=vec4(project(jointAt(2)),project(jointAt(5)));
    for(int i=0;i<2;i++){
      vec2 a=project(jointAt(8+2*i)), b=project(jointAt(9+2*i));
      arms[i]=vec4(a,b+(b-a)*.87);
    }
    feet=vec4(jointAt(4).xz,jointAt(7).xz);
    vec2 heading=vec2(texelFetch(uPose,ivec2(0,int(actor)),0).x,texelFetch(uPose,ivec2(2,int(actor)),0).x);
    shoe=vec4(heading,jointAt(4).y-${ht}-.087,jointAt(7).y-${ht}-.087);
    uvGround=root.xz+vec2(.79,-.37)+position.xy*vec2(3.25,2.55);
    vec3 coord=(uSunMatrix*vec4(root,1.)).xyz*.5+.5;
    light=smoothstep(-.0001,.0001,texture2D(uDepth,coord.xy).r-coord.z+uTexel);
    gl_Position=projectionMatrix*viewMatrix*vec4(uvGround.x,${ht+.003},uvGround.y,1.);
  }`,Pn=$1+`
  uniform float uNight;
  varying vec2 uvGround;
  flat varying vec4 legs[3],arms[2],body,feet,shoe;
  flat varying float light;
  float capsule(vec2 a,vec2 b){
    vec2 p=uvGround-a,d=b-a;
    return length(p-d*clamp(dot(p,d)/max(dot(d,d),.000001),0.,1.));
  }
  void main(){
    float radius=distance(uvGround,vec2(-374.05,-238.13));
    if(radius>63.84 || radius<53.17)discard;
    float edge=capsule(body.xy,mix(body.xy,body.zw,.69))-.195;
    edge=min(edge,capsule(mix(body.xy,body.zw,.68),body.zw)-.122);
    for(int i=0;i<2;i++){
      edge=min(edge,capsule(legs[i].xy,legs[i+1].xy)-.083);
      edge=min(edge,capsule(legs[i].zw,legs[i+1].zw)-.083);
      edge=min(edge,capsule(arms[i].xy,arms[i].zw)-.066);
    }
    float left=capsule(feet.xy-shoe.xy*.07,feet.xy+shoe.xy*.16);
    float right=capsule(feet.zw-shoe.xy*.07,feet.zw+shoe.xy*.16);
    float ao=1.-smoothstep(.015,.14,min(left+shoe.z,right+shoe.w));
    edge=min(edge,min(left+shoe.z,right+shoe.w)-.069);
    vec2 test=visibility(vec3(uvGround.x,${ht},uvGround.y),.2);
    float sun=mix(1.-smoothstep(-.016,.044,edge),1.-test.x,test.y)*light*(1.-uNight);
    gl_FragColor=vec4(.047,.091,.145,.31*sun+.364*ao);
  }`;function Tn(n,o,d,s=0){const e=ln(d),t=Sn(),i=new Float32Array(t.length*ze*4);t.forEach((z,D)=>An(z,i,D));const f=new t1(i,ze,t.length,oo,no),h=new et,r={...o,uPose:{value:f},uCast:{value:h},uClose:{value:!1},uPitch:{value:1/Math.max(1,s)},uCastDepth:{value:null}},a=new O0({uniforms:r,vertexShader:j1,fragmentShader:Cn,side:J0}),l=new ee;l.name="Pedestrians",n.add(l);function A(z,D,I){const W=new so(new Float32Array(t.length),1);W.setUsage(It),z.setAttribute("actor",W),z.instanceCount=0;const Y=new bt(z,D);return Y.frustumCulled=!1,Y.name=I,Y.visible=!1,l.add(Y),Y}const v=o1.map((z,D)=>A(C1(D,e[D]),a,"明珠环 · 行人 "+D)),k=A(C1(0,!1),a,"明珠环 · 远景"),p=new L1().copy(new oe(1,1)),C=A(p,new O0({uniforms:r,vertexShader:jn,fragmentShader:Pn,transparent:!0,depthWrite:!1,side:J0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,forceSinglePass:!0}),"明珠环 · 足影");function c(z,D){const I=z.geometry;I.attributes.actor.array[I.instanceCount++]=D}let b;const g=new Te(-9,9,9,-9,.1,48),u=new y0,S=new y0(-.6392,.7042,.3077),y=new Pe;y.overrideMaterial=new O0({uniforms:r,vertexShader:j1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1,side:J0});function x(z,D){const I=D.position,W=z&&s&&o.uNight.value<1&&Math.abs(I.y-ht)<6&&Math.abs(Math.hypot(Ee-I.x,Ve-I.z)-58.5)<13;if(r.uClose.value=!!W,!W)return;if(!b){const Q=new De(s,s,Ie);b=new te(s,s,{depthTexture:Q}),r.uCastDepth.value=Q}D.getWorldDirection(u).multiplyScalar(5.4).add(I),u.set(Math.round(u.x),ht+1,Math.round(u.z)),g.position.copy(u).addScaledVector(S,23),g.lookAt(u),g.updateMatrixWorld(),h.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);const Y=C.visible,s0=z.getRenderTarget();C.visible=!1,y.add(l),z.setRenderTarget(b),z.render(y,g),z.setRenderTarget(s0),n.add(l),C.visible=Y}const T=new N1,Z=new et,U=new U1(new y0,2.6);return function(D,I,W){const Y=I.position;if(l.visible=Math.hypot(Ee-Y.x,Ve-Y.z,ht-Y.y)<1500,!l.visible)return;const s0=W&&!I.userData.filming&&Y.y<38;s0&&(I.updateMatrixWorld(),T.setFromProjectionMatrix(Z.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)));for(const Q of l.children)Q.geometry.instanceCount=0;for(let Q=0;Q<t.length;Q++){const p0=t[Q],{r:f0,a:J,dir:e0,speed:X,seed:t0}=p0,K=J+e0*D*X/f0,_=f0+.084*Vt(t0+D*.63)+.029*Vt(t0*9+D*.3),R=Ee+_*Kt(K),P=Ve-_*Vt(K),m=(R-Y.x)**2+(P-Y.z)**2+(ht+1-Y.y)**2;s0&&m>4**2&&(U.center.set(R,ht+.9,P),!T.intersectsSphere(U))||(xn(i,Q,p0,D,R,P,K+e0*Math.PI/2,ze),c(m<27**2?v[p0.type]:k,Q),m<134**2&&c(C,Q))}f.needsUpdate=!0;for(const Q of l.children)Q.visible=Q.geometry.instanceCount>0,Q.visible&&(Q.geometry.attributes.actor.needsUpdate=!0);x(W,I)}}function Dn(){const n=[],o=new Ye,d=new F1(.5,.5,1,10),s=new c1(.316,.075,6,24),e=new c1(.345,.127,7,20),t=new Lt;function i(v,k,p,C,c,b=1,g=1,u=1,S=0){t.position.set(p,C,c),t.scale.set(b,g,u),t.rotation.set(0,0,S),t.updateMatrix();const y=v.clone().applyMatrix4(t.matrix);y.deleteAttribute("uv");const x=new Gt(k),T=new Float32Array(3*y.attributes.position.count);for(let Z=0;Z<T.length;Z+=3)x.toArray(T,Z);y.setAttribute("color",new Wt(T,3)),n.push(y)}const f=16119015,h=1519948,r=15942691,a=10201779,l=2040884;for(const v of[-1,1]){for(const k of[-15.1,-7.5,0,7.5,14.5]){const p=v*(k>14?3.77:4.12);i(e,l,k,1.15,p),i(d,a,k,1.78,p,.046,.91,.046),i(o,f,k,1.84,p,.31,.071,.18)}for(const k of[-11.77,-2.36,8.12]){i(s,r,k,5.67,v*3.95);for(let p=0;p<4;p++){const C=p*Math.PI/2;i(o,f,k+.315*Math.cos(C),5.67+.315*Math.sin(C),v*3.95,.158,.131,.163,C)}}for(let k=0;k<13;k++){const p=-16.5+k*2.34;i(o,h,p,3.72,v*3.978,.055,1.51,.074),i(o,h,p,4.5,v*3.95,2.32,.068,.101),i(o,h,p+.501,1.332,v*4.085,.94,.315,.047),i(o,a,p+.501,1.492,v*4.101,1,.043,.043)}for(let k=0;k<11;k++){const p=-11.69+k*2.3;i(o,h,p,6.671,v*3.52,.068,1.49,.089),i(o,h,p,7.453,v*3.52,2.3,.084,.079)}for(let k=0;k<4;k++)i(o,f,-1.5+k*1.31,8.43,2.8*v,.76,.9,.16),i(o,h,-1.5+k*1.31,8.2,2.49*v,.77,.14,.65);for(const k of[-19.65,16.7,17.55])i(d,h,k,2.32,v*2.45,.18,.51,.18),i(d,h,k,2.586,v*2.45,.31,.078,.31);i(o,r,18.91,2.161,v*1.76,2.35,.134,.061),i(o,h,-.31,5.01,4.12*v,34.16,.083,.072),i(o,h,.02,7.914,3.65*v,28.47,.083,.08);for(const k of[-10.52,-5.84])for(let p=0;p<8;p++)i(o,h,k-.84+p*.237,8.77,v*1.1,.102,.041,1.65);i(d,a,8.17,10.35,v*1.4,.055,1.73,.055),i(d,v>0?3327654:r,8.17,11.23,v*1.4,.149,.167,.149)}for(const v of[-1,1]){for(const k of[2.633,3.017]){const p=new Ye(4.612,.077,.082).rotateY(v*.513);i(p,f,20.89,k,1.13*v)}i(d,f,20.89,2.54,1.13*v,.078,1,.078)}i(d,f,22.87,2.54,0,.078,1,.078);for(const[v,k,p]of[[13.54,3.76,7.49],[12.34,6.68,6.53]]){i(o,h,v+.068,k,0,.121,1.54,p);for(let C=-3;C<4;C++)i(o,f,v+.139,k,C*p/7,.082,1.551,.072)}i(o,f,6.99,10.63,0,.417,.277,1.83),i(d,a,6.99,10.2,0,.26,.89,.26);for(let v=0;v<11;v++)i(o,f,-19.51,2.13+v*.247,-2.71,.68,.053,.105);for(const v of[-19.85,-19.17])i(d,f,v,3.71,-2.71,.063,3.33,.063);const A=yo(n);return n.forEach(v=>v.dispose()),A}function In(n,o,d,s,e){const t=s.geometry,i=t.index.array,f=t.attributes._surface;if(d==="Ferry"){const A=t.attributes.position;for(let v=0;v<A.count;v++){const k=A.getX(v)*s.scale.x+s.position.x,p=A.getY(v)*s.scale.y+s.position.y,C=A.getZ(v)*s.scale.z+s.position.z;if(k>10&&p>2.03&&p<3.26&&Math.abs(C)>3.8&&f.getX(v)===37){const c=.101*Math.min(5,k-10)+.324*Math.max(0,k-15);A.setZ(v,(C-Math.sign(C)*c-s.position.z)/s.scale.z)}}}let h=0;for(let A=0;A<i.length;A+=3){const v=f.getX(i[A]);if(!(v===68||v===73||v===74||v===75))for(let k=0;k<3;k++)i[h++]=i[A+k]}t.setIndex(new Wt(i.slice(0,h),1));function r(A,v){const k=new wt(A,v,e);return k.frustumCulled=!1,k.instanceMatrix.setUsage(It),n.add(k),k}const a=d==="Ferry"?r(Dn(),new _1({vertexColors:!0,side:J0})):null,l=r(new oe(126,45).rotateX(-Math.PI/2).translate(-39,0,0),new O0({uniforms:o,transparent:!0,depthWrite:!1,side:J0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      varying vec2 path;
      void main(){
        path=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        p.y=.096;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:Nt+`
      varying vec2 path;

      uniform sampler2D uStone;
      void main(){
        if(cameraPosition.y<0.)discard;
        float x=21.-path.x, y=abs(path.y);
        vec2 flow=vec2(x-6.6*uTime,path.y);
        vec2 v=(texture2D(uStone,flow*.077).rg-.306)*8.+.5;
        float r=(texture2D(uStone,flow*.227+v*.041).g-.306)*10.+.5;
        float turbulence=hash21(floor(flow*vec2(6.,15.)));
        float ridge=sin(1.8*flow.x+2.1*flow.y+2.7*sin(flow.y*2.4)+v.x*7.);
        r+=.31*ridge+.43*(turbulence-.5);
        float d=y-1.65-.242*x-.28*sin(.77*x)-1.6*(v.x-.55);
        float w=1.+.041*x;
        float bow=exp(-abs(d)*1.8/w)+.41*exp(-abs(d-1.86)*2.4/w);
        float wash=1.-smoothstep(2.1+.131*x+3.*(r-.5),4.1+.139*x,y);
        float a=smoothstep(0.,6.,x)*(.87*bow+smoothstep(40.,44.,x)*wash*(.64+.17*cos(y*2.)));
        a*= (1.-smoothstep(36.,122.,x))*(1.-smoothstep(18.,22.,y));
        if(a<.004)discard;
        vec3 tint=mix(vec3(.77,.898,.937),vec3(.22,.374,.485),uNight);
        gl_FragColor=vec4(tint,min(.89,a*(.12+1.06*smoothstep(.15,.91,r+.48*(v.g-.46)))));
      }`}));return(A,v)=>{l.setMatrixAt(A,v),a?.setMatrixAt(A,v),A===e-1&&(l.instanceMatrix.needsUpdate=!0,a&&(a.instanceMatrix.needsUpdate=!0))}}const Wn=`uniform sampler2D uReflection,uWaves;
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
 if(uAnime){
   // Wind-ruffled horizontal marks. Specular fragments brighten as each wave
   // tilts, while the reflections continue to track the mirrored 3D skyline.
   vec2 waves=texture2D(uWaves,p*vec2(.0018,.0036)+s*.04).xy;
   float mark=.49*rip.x+.64*rip.y+.37*waves.x;
   vec3 deep=mix(vec3(.048,.362,.576),vec3(.095,.581,.693),smoothstep(.041,.19,mark));
   deep=mix(deep,vec3(.247,.746,.857),smoothstep(.33,.413,mark));
   color=mix(deep,reflection*vec3(.922,.982,1.),.31+.39*fres);
   float glitter=smoothstep(.473,.531,mark)*smoothstep(.255,.48,waves.y);
   float sunpath=pow(max(.0,dot(normalize(d.xz),vec2(-.901,.433))),32.);
   color+=vec3(1.,.976,.853)*(glitter*(.75+.52*sunpath)+.16*sunpath);
   color+=vec3(.387,.514,.62)*smoothstep(.247,.285,rip.y);
   // Wind picks out a few four-point reflections on the tips of waves.
   vec2 facetUV=p*vec2(.14,.18)+vec2(.071,.019)*uTime;
   vec2 cell=floor(facetUV);
   float hz=hash21(cell);
   vec2 uv=abs(fract(facetUV)-.23-.53*vec2(hash21(cell+3.),hash21(cell+12.)));
   uv.y*=max(.18,abs(d.y));
   float t=max(0.,sin(1.78*uTime+hz*99.));
   float phase=t*t*t*t*step(.79,hz)*(1.-smoothstep(.046,.175,fwidth(facetUV.x)));
   float star=(1.-smoothstep(.011,.044,min(uv.x,uv.y)))*(1.-smoothstep(.0,.24*t+.001,max(uv.x,uv.y)));
   color+=vec3(1.69,1.48,1.025)*phase*(star+exp(-95.*dot(uv,uv)));
 }
 gl_FragColor=vec4(aerial(color,meters),1.);
}
`;function X1(){const o=[[[595,-2e3],[350,-1480],[30,-1060],[-240,-741],[-575,-442],[-930,11],[-1055,367],[-957,643],[-617,850],[-267,1062],[25,1090],[691,1131],[1099,1132],[1990,1148],[2800,1260]],[[2800,1410],[1640,1328],[830,1389],[312,1244],[-388,1124],[-1106,676],[-1169,374],[-1090,22],[-924,-260],[-721,-532],[-495,-735],[-155,-1072],[166,-1500],[433,-2e3]]].map(s=>{const e=new We(s.map(([t,i])=>new y0(t,0,-i)));return e.arcLengthDivisions=950,e}),d=new y0;return e1.boats.map(([s,e,t,i,f,h],r)=>{const a=[0,2,4,6,8,10,12].includes(r)?0:1,l=o[a],A=l.getLength();let v=1/0,k=0;for(let p=0;p<900;p++){const C=l.getPointAt(p/900,d),c=Math.hypot(C.x-s,C.z+e);c<v&&(v=c,k=p/900)}return{kind:h,size:f,speed:i,track:l,length:A,start:k,mean:a?5.26:6.16}})}function Y1(n,o,d,s){const e=d*o.mean+(o.speed-o.mean)*12*Math.sin(d/12),t=(o.start+e/o.length)%1;o.track.getPointAt(t,n.position),n.position.y=.087+.038*Math.sin(2.1*d+s);const i=o.track.getTangentAt(t);n.rotation.y=Math.atan2(-i.z,i.x),n.rotation.x=.003*Math.sin(1.72*d+s),n.scale.setScalar(o.size*Math.min(1,Math.min(t,1-t)*45))}const $e=n=>({value:n});function Ln(n,o){const d=new bt(new ao(15800,64,40),new O0({uniforms:o,side:co,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:Nt+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));d.frustumCulled=!1,d.renderOrder=3,n.add(d)}function Nn(){const o=new Uint8Array(262144);for(let s=0;s<256;s++)for(let e=0;e<256;e++){let t=e*2*Math.PI/256,i=s*2*Math.PI/256,f=0,h=0;for(let a=1;a<=26;a++){const l=Math.round(Math.cos(a*7.11)*a),A=Math.round(Math.sin(a*4.21)*a),v=Math.cos(l*t+A*i+a*3.2)/a;f+=l*v,h+=A*v}const r=(s*256+e)*4;o[r]=Math.max(0,Math.min(255,128+f*18)),o[r+1]=Math.max(0,Math.min(255,128+h*18)),o[r+3]=255}const d=new t1(o,256,256);return d.wrapS=d.wrapT=Ae,d.generateMipmaps=!0,d.minFilter=B1,d.magFilter=R1,d.needsUpdate=!0,d}function Un(n,o){const d=new te(2,2),s=new q1,e=new et,t=new y0,i=new O0({uniforms:{...o,uReflection:$e(d.texture),uReflect:$e(e),uWaves:$e(Nn())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:Nt+Wn}),f=new bt(new oe(48e3,48e3),i);f.rotation.x=-Math.PI/2,f.renderOrder=1,n.add(f);function h(r,a){a.updateMatrixWorld(),a.getWorldDirection(t),s.position.copy(a.position),s.position.y*=-1,t.y*=-1,t.add(s.position),s.up.set(0,1,0).applyQuaternion(a.quaternion),s.up.y*=-1,s.lookAt(t),s.projectionMatrix.copy(a.projectionMatrix),s.updateMatrixWorld(),e.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.visible=!1,o.uMirror.value=!0,r.setRenderTarget(d),r.render(n,s),r.setRenderTarget(null),o.uMirror.value=!1,f.visible=!0}return{reflect:h,resize:(r,a)=>d.setSize(r,a),plane:f}}function _n(n,o,d){const s=new Lt,e=[],t=new et;function i(h,r,a){const l=o[h];l.updateMatrix();const A=In(n,d,h,l,r.length),v=new wt(l.geometry,l.material,r.length);v.frustumCulled=!1,v.instanceMatrix.setUsage(It),n.add(v),e.push(k=>{for(let p=0;p<r.length;p++)s.rotation.set(0,0,0,"YXZ"),s.scale.setScalar(1),a(s,r[p],k,p),s.updateMatrix(),A(p,s.matrix),v.setMatrixAt(p,t.multiplyMatrices(s.matrix,l.matrix));v.instanceMatrix.needsUpdate=!0})}const f=X1();for(let h=0;h<2;h++)i(h?"Barge":"Ferry",f.filter(r=>r.kind===h),Y1);return h=>{for(const r of e)r(h)}}function Fn(n,o,d){const s=Array.from(new Float32Array(d)),e=new st,t=[];for(let h=0;h<s.length/3;h++)t.push(0);function i(h,r,a,l){s.push(h,r,a),t.push(l)}for(const[h,r,a]of[[-451.5,472,-431.5],[86.89,636.23,275.8],[314.6,496.8,127.65],[133,425,82.8]])i(h,r,a,2);e.setAttribute("position",new E0(s,3)),e.setAttribute("kind",new E0(t,1));const f=new Ke(e,new O0({uniforms:o,transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`attribute float kind;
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
   }`}));n.add(f)}function qn(n,o){const d=new st,s=[],e=[[-.32,.012],[-.132,.066],[.06,.084],[.176,.047],[.238,.053],[.277,.026],[.36,.002]];function t(r,a){const[l,A]=e[r];return[l,Math.sin(a*Math.PI/4)*A,Math.cos(a*Math.PI/4)*A]}for(let r=1;r<e.length;r++)for(let a=0;a<8;a++)s.push(...t(r-1,a),...t(r,a),...t(r,a+1),...t(r-1,a),...t(r,a+1),...t(r-1,a+1));for(const r of[-1,1]){const a=[[-.156,.09,0],[-.048,.137,.344],[-.098,.052,.52],[-.219,-.205,.707]],l=(A,v)=>[a[A][v],.023,r*a[A][2]];for(let A=1;A<4;A++)s.push(...l(A-1,0),...l(A-1,1),...l(A,0),...l(A,1),...l(A,0),...l(A-1,1))}d.setAttribute("position",new E0(s,3));const i=new O0({uniforms:o,side:J0,vertexShader:`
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
    }`}),f=new wt(d,i,5);f.frustumCulled=!1,n.add(f);const h=new Lt;return r=>{for(let a=0;a<5;a++){const l=r*.081-a*.058-.172,A=56+a*4.9;h.position.set(-1128-A*Math.cos(l),53+a*.98+1.46*Math.cos(l*3+a)+.067*Math.sin(14*r+a),48+143*Math.sin(l)),h.rotation.set(.18*Math.cos(l*3),Math.atan2(-143*Math.cos(l),A*Math.sin(l)),.04,"YXZ"),h.updateMatrix(),f.setMatrixAt(a,h.matrix)}f.instanceMatrix.needsUpdate=!0}}const{cos:H1,sin:Ze,PI:Et,hypot:Z1}=Math,Qt=2*Et,Bn=new y0(0,1,0),Se=-374.05,Ce=-238.13,K1=10.607,K0=(n,o,d)=>new y0(Se+o*H1(n),K1+d,Ce-o*Ze(n));function Rn(n){const o=n.Roads;o.updateMatrix();const d=o.geometry.attributes.position,s=o.geometry.index,e=new y0,t=new Uint8Array(d.count);for(let v=0;v<d.count;v++)e.fromBufferAttribute(d,v).applyMatrix4(o.matrix),e.y>8&&Z1(e.x-Se,e.z-Ce)<65&&(t[v]=1);let i=0;for(let v=0;v<s.count;v+=3)if(!(t[s.array[v]]+t[s.array[v+1]]+t[s.array[v+2]]>=2))for(let k=0;k<3;k++)s.array[i++]=s.array[v+k];o.geometry.setIndex(new Wt(s.array.slice(0,i),1));const f=n.Local.geometry,h=f.index.array;let r=0;for(let v=0;v<h.length;v+=3)if(f.attributes._surface.getX(h[v])!==54)for(let k=0;k<3;k++)h[r++]=h[v+k];f.setIndex(new Wt(h.slice(0,r),1));const a=new ro(53.06,63.87,432).rotateX(-Et/2),l=a.attributes.position.count;a.setAttribute("_surface",new E0(Array(l).fill([72,255,0,1]).flat(),4)),a.setAttribute("color",new E0(new Float32Array(l*3).fill(1),3));const A=new bt(a,o.material);return A.position.set(Se,K1+.006,Ce),A.name="Promenade",A}function En(n){const o=document.createElement("canvas");o.width=1024,o.height=n?384:256;const d=o.getContext("2d"),s=(t,i,f,h,r=600)=>{d.font=r+" "+h+'px "PingFang SC","Microsoft YaHei",sans-serif',d.fillText(t,i,f)};d.fillStyle=n?"#0d3547":"#0954a3",d.fillRect(0,0,o.width,o.height),d.lineWidth=8,d.strokeStyle="#f4fbff",d.fillStyle="#f4fbff",n?(d.fillStyle="#8cddd4",d.fillRect(0,0,15,384),s("陆家嘴环形天桥",50,126,96),d.fillStyle="#ffffff",s("LUJIAZUI   •   SKY WALK",54,194,43,500),d.fillRect(55,235,912,2),s("世纪大道     CENTURY AVENUE",52,323,51,500),d.beginPath(),d.arc(882,127,83,0,Qt),d.stroke(),d.beginPath(),d.moveTo(882,176),d.lineTo(882,78),d.moveTo(837,122),d.lineTo(882,77),d.lineTo(927,122),d.stroke()):(d.beginPath(),d.roundRect(11,11,1002,234,20),d.stroke(),d.textAlign="center",s("陆 家 嘴 环 路",512,142,107),s("Lujiazui Ring Rd.",512,211,54,500),s("南",89,122,60),s("北",934,122,60),s("S",89,183,44),s("N",934,183,44));const e=new Je(o);return e.colorSpace=lo,e.anisotropy=8,e}function Vn(n,o,d){const s=new ee;s.name="陆家嘴环路 · 城市家具",n.add(s);const e=new ae({roughness:.54,metalness:.21}),t=new _1,i=new ae({emissive:16766100}),f=new ae({transparent:!0,opacity:.26,depthWrite:!1,color:8770283,metalness:.29,roughness:.15,side:J0}),h=[!1,!0].map(y=>new ae({map:En(y),emissive:16777215,roughness:.68}));h.forEach(y=>y.emissiveMap=y.map);const r=new Ye,a=new F1(.5,.57,1,10),l=new io(.5,0),A=new oe,v=new Map,k=new Lt;let p=47351;const C=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296;function c(y,x,T,Z,U,z,D,I){const W=y.id+"-"+x.id;v.has(W)||v.set(W,{geo:y,mat:x,items:[]}),k.position.copy(T),k.scale.set(Z,U,z),typeof D=="number"?k.rotation.set(0,D,0):k.quaternion.copy(D),k.updateMatrix(),v.get(W).items.push([k.matrix.clone(),new Gt(I)])}function b(y,x,T,Z){const U=x.clone().sub(y),z=U.length();c(a,e,y.clone().lerp(x,.5),T,z,T,new fo().setFromUnitVectors(Bn,U.normalize()),Z)}const g=6649725,u=12766931,S=2177091;for(let y=0;y<216;y++){const x=(y+.5)*Qt/216;for(const U of[52.96,63.97]){const z=Qt*U/216;c(r,f,K0(x,U,.64),.026,1.17,z-.135,x,16777215),c(r,e,K0(x,U,1.412),.15,.068,z+.005,x,8868665),c(r,e,K0(x,U,.11),.16,.17,z+.012,x,5268852),c(r,i,K0(x,U,.217),.133,.025,z-.13,x,16772556)}if(y%3===1){const U=Qt*(y-1)/216;c(r,e,K0(U,52.39,3.32),.98,.095,.21,U,S),c(r,i,K0(U,52.61,3.258),.48,.034,.164,U,16772566)}if(y%18===3){for(const U of[-1,1]){const z=x+Et/2;c(r,e,K0(x+U*.017,63.55,1.18),.073,2.35,.075,z,S)}c(r,e,K0(x,63.55,1.98),2.53,.98,.103,x+Et/2,S);for(const U of[-1,1])c(A,h[1],K0(x,63.55+.053*U,1.98),2.48,.928,1,x+U*Et/2,16777215)}if(y%3!==1)continue;const T=y%2?53.47:63.51,Z=T*Qt/216*1.8;c(r,e,K0(x,T,.23),.545,.44,Z,x,4611681),c(r,e,K0(x,T,.45),.586,.054,Z+.042,x,u),c(r,t,K0(x,T,.482),.52,.03,Z-.015,x,3616296);for(let U=0;U<40;U++){const z=x+(C()-.5)*(Z-.13)/T,D=T+(C()-.5)*.36,I=.18+C()*.32;d.push([...K0(z,D,.49+.72*I).toArray(),.46,U%8/8]),U%2===0&&d.push([...K0(z,D,.53+.89*I).toArray(),.2,y%4===3?2:1.4]),c(l,t,K0(z,D,.46+.37*I),.28+C()*.13,I,.31,U,[6718264,5668924,9411382,3105069][U%4]),U%2===0&&c(l,t,K0(z,D,.48+.77*I),.13,.106,.113,z,[14239825,15976307,15492198,16773844][y%4])}}for(const[y,x,T,Z]of[[-364,-155,0,18],[-456,-296,.96,17]])for(let U=-Z/2;U<=Z/2;U++){const z=new y0(y+.89*U*H1(T),4.112,x-.89*U*Ze(T));c(r,t,z,.48,.007,4.2,T,15789796)}for(const y of[0,2]){const x=e1.roads[y].map(([W,Y])=>new y0(W,4.108,-Y)),T=new We(y?x.reverse():x),Z=T.getLength(),U=y?-1:1,z=W=>{const Y=T.getTangentAt(W/Z),s0=T.getPointAt(W/Z);return{p:(Q,p0,f0=0)=>s0.clone().addScaledVector(Y,f0).add(new y0(-Y.z*Q*U,p0,Y.x*Q*U)),a:Math.atan2(-Y.z,Y.x)}};for(let W=y?39:46;W<260;W+=24){const{p:Y,a:s0}=z(W);if(b(Y(5.99,-.14),Y(5.99,8.6),.14,g),b(Y(5.99,-.14),Y(5.99,1.85),.236,S),b(Y(5.99,7.92),Y(4.8,8.64),.125,g),b(Y(6.03,8.6),Y(3.43,8.83),.108,g),c(r,e,Y(3.32,8.83),.43,.14,1.39,s0,S),c(r,i,Y(3.32,8.743),.354,.048,1.18,s0,16771785),W<80){c(r,e,Y(5.955,3.86),2.58,.68,.113,s0,g);for(const Q of[1,-1])c(A,h[0],Y(5.955+Q*.06,3.86),2.56,.64,1,s0+(Q*U<0?Et:0),16777215)}}const{p:D,a:I}=z(y?36.6:43.6);for(let W=-5;W<=5;W++)c(r,t,D(W*.847,.004),4.2,.007,.47,I,15789796);for(let W=53;W<193;W+=3){const{p:Y,a:s0}=z(W);c(r,e,Y(6.56,.087),2.88,.27,1.43,s0,11315356);for(let Q=0;Q<19;Q++){const p0=.46+C()*.36,f0=Y(6.61+C()-.5,.46,(C()-.5)*2.84);d.push([f0.x,f0.y+p0*.29,f0.z,1.01,.21+.47*C()]),c(l,t,f0,.66,p0*.83,.57,Q,[5403437,4480033,7639868,3695154][Q%4])}}}for(let y=0;y<560;y++){const x=y*2.399963,T=Math.sqrt(C())*16.4,Z=K0(x,T,-6.34),U=Ze(.43*T+2*x);c(l,t,Z,1.69,.76,1.77,x,U>.25?6722365:3432248),d.push([Z.x,Z.y+.39,Z.z,2.1,U>.69?1.44:.41+C()*.52])}for(const{geo:y,mat:x,items:T}of v.values()){const Z=new wt(y,x,T.length);T.forEach(([U,z],D)=>{Z.setMatrixAt(D,U),Z.setColorAt(D,z)}),s.add(Z)}return(y,x)=>{const T=x.position;s.visible=T.y<560&&Z1(T.x-Se,T.z-Ce)<800;const Z=o.uNight.value;i.emissiveIntensity=.13+1.55*Z,h.forEach(U=>U.emissiveIntensity=.115+.45*Z)}}function Gn(n,o,d){const s=new De(n,n,Ie),e=new te(n,n,{depthTexture:s}),t=new Te(-56,56,56,-56,.1,230),i=new y0(-.6392,.7042,.3077),f=new y0,h=new et,r=new E1({side:J0});o.uLocalMatrix={value:h},o.uLocalDepth={value:s},o.uLocalStep={value:1/n},o.uLocal={value:!1};const a=new Pe;a.overrideMaterial=r;const l=[];return(A,v)=>{const k=v.position,p=k.y<91&&Math.hypot(k.x+374,k.z+238)<435;if(o.uLocal.value=p,!!p){v.getWorldDirection(f).multiplyScalar(11).add(k),f.set(Math.round(f.x/4)*4,8,Math.round(f.z/4)*4),t.position.copy(f).addScaledVector(i,106),t.lookAt(f),t.updateMatrixWorld(),h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d.traverseVisible(C=>{C.material?.transparent&&(l.push(C),C.visible=!1)}),a.add(d),A.setRenderTarget(e),A.render(a,t),A.setRenderTarget(null),a.remove(d);for(const C of l)C.visible=!0;l.length=0}}}function On(n,o){const d=new st,s=new st;for(const[v,k]of Object.entries(n.attributes))d.setAttribute(v,k),s.setAttribute(v,k);const e=[],t=[],{position:i,finish:f}=n.attributes,h=n.index.array,r=new y0,a=new y0,l=new y0,A=o?new y0(0,2,0):new y0(-.39,.83,0);for(let v=0;v<h.length;v+=3){const k=h[v],p=h[v+1],C=h[v+2];if(f.getX(k)<7){e.push(k,p,C);continue}r.fromBufferAttribute(i,k),a.fromBufferAttribute(i,p).sub(r),l.fromBufferAttribute(i,C).sub(r),a.cross(l).dot(r.sub(A))<0?t.push(k,C,p):t.push(k,p,C)}return d.setIndex(e),s.setIndex(t),{shell:d,panes:s}}function $n(n){return new O0({uniforms:n,side:J0,transparent:!0,depthWrite:!1,forceSinglePass:!1,vertexShader:`
      varying vec3 vN, vEye;
      varying float vFade, vTop;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        vN=mat3(m)*normal;
        vEye=(m*vec4(position,1.)).xyz-cameraPosition;
        bool bus=position.y>1.8||abs(position.z)>.93||abs(position.x)>2.;
        float dist=length(m[3].xyz-cameraPosition);
        vFade=smoothstep(bus?26.:20.,bus?38.:29.,dist);
        vTop=bus?(position.y-2.47)*3.:(position.y-1.36)*7.6;
        gl_Position=projectionMatrix*viewMatrix*vec4(vEye+cameraPosition,1.);
      }`,fragmentShader:Nt+`
      uniform sampler2D uEnv;
      varying vec3 vEye,vN;
      varying float vFade,vTop;
      void main() {
        vec3 n=normalize(vN), ray=normalize(vEye);
        if(!gl_FrontFacing){
          vec3 tint=mix(vec3(.08,.144,.189),vec3(.025,.05,.08),uNight);
          gl_FragColor=vec4(tint,.73);
          return;
        }
        vec3 r=reflect(ray,n);
        float rim=pow(clamp(1.-abs(dot(n,ray)),0.,1.),3.);
        vec2 uv=vec2(atan(r.z,r.x)/(2.*PI)+.5,.5-asin(clamp(r.y,-1.,1.))/PI);
        vec3 reflected=texture2D(uEnv,uv).rgb;
        reflected*=mix(vec3(.9,.95,1.),vec3(.27,.37,.58),uNight);
        reflected=mix(reflected,dome(r),smoothstep(.15,.55,r.y));
        reflected*=mix(.35,1.,smoothstep(-.3,.1,r.y));
        float shade=smoothstep(.12,1.,vTop);
        vec3 tint=mix(vec3(.04,.083,.148),vec3(.018,.04,.08),uNight);
        float gloss=.4+.31*rim;
        vec3 coat=mix(tint,reflected*vec3(.79,.94,1.),gloss);
        float glint=pow(max(dot(r,disk),0.),175.)*(1.-uNight);
        float alpha=.408+.38*rim+.179*shade-.12*uNight+.26*glint;
        if(uAnime) {
          coat=coat*vec3(.79,1.02,1.13)+vec3(.014,.048,.086);
          alpha*=.89;
        }
        gl_FragColor=vec4((coat+glint*.65)*(1.-.36*shade),mix(alpha,1.,vFade));
      }`})}function Xn(n){return new O0({uniforms:n,side:J0,vertexShader:`
      attribute vec3 tint;
      attribute float finish;
      uniform float uTime;
      varying vec3 vN,vC,vLocal,vSight;
      varying float vBus,vLight;
      void main(){
        vec3 p=position;
        vN=normal;
        vC=tint;
        vBus=step(1.5,instanceColor.g);
        vLight=step(13.5,finish);
        if(finish>8.5 && finish<12.5){
          bool rider=finish>10.5;
          vec3 anchor=rider?vec3(-.817,1.203,.436):mix(vec3(.055,1.224,-.388),vec3(4.21,1.944,-.525),vBus);
          float t=uTime+instanceColor.r*.73;
          float yaw=rider?.206*sin(t*.968)-.163:.064*sin(t*1.53)+.021*sin(t*3.38);
          float nod=rider?.09-.11*cos(t*.932):.012*cos(t*1.74);
          mat2 y=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
          mat2 z=mat2(cos(nod),-sin(nod),sin(nod),cos(nod));
          p-=anchor;
          if(finish==10.||finish==12.){
            float blink=smoothstep(.936,.986,cos((rider?2.105:1.84)*t));
            p.y=mix(p.y,.040,blink*.89);
          }
          p.xy=z*p.xy; p.xz=y*p.xz;
          vN.xy=z*vN.xy; vN.xz=y*vN.xz;
          p+=anchor;
        }
        if(finish==13.){
          float lean=.021*sin(.91*uTime+position.x);
          p.z+=lean*smoothstep(1.38,2.13,position.y)*(1.-smoothstep(.21,.42,abs(position.z)));
        }
        if(finish==8. && instanceColor.g<.5){
          vC*=mix(vec3(.41,.42,.54),vec3(.91,.74,.61),fract(instanceColor.b*.62));
        }
        mat4 m=modelMatrix*instanceMatrix;
        vec4 world=m*vec4(p,1.);
        vSight=(cameraPosition-world.xyz)*mat3(m);
        vLocal=p;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 vN,vC,vLocal,vSight;
      varying float vBus,vLight;
      uniform float uNight;
      uniform bool uAnime;
      void main(){
        vec3 n=faceforward(normalize(vN),-vSight,vN);
        float key=dot(n,vec3(.496,.575,-.651));
        float fill=dot(n,vec3(.75,-.58,.31));
        float dash=clamp(dot(n,vec3(.84,-.54,0.)),0.,1.);
        float cabin=mix(smoothstep(-1.15,.074,vLocal.x),smoothstep(2.9,4.22,vLocal.x),vBus);
        float spill=.743+.257*cabin;
        float halfLight=.434+.524*max(0.,key)+.136*max(0.,fill);
        if(uAnime) halfLight=.497+.411*smoothstep(.13,.18,key)+.147*step(.81,key);
        vec3 day=vC*vec3(.962,1.,1.04)*halfLight*spill;
        vec3 night=vC*(vec3(.274,.383,.475)*(.66+.26*n.y)+
              vec3(.55,.348,.198)*dash*spill+vec3(.32,.29,.218)*(.57+.43*n.y)*vBus);
        vec3 color=mix(day,night,uNight)+vLight*vC*(.69+.63*uNight);
        gl_FragColor=vec4(color,1.);
      }`})}const Ft=2*Math.PI,lt=[-1,1],Ht=2372676,qt=2569537,ge=6715269,ct=1186594,Zt=15248260,ye=14061933,Xe=2235423;function Yn(n,o){const{box:d,quad:s,rod:e,line:t,grid:i,finish:f}=n,h=o===2,r=o===1;function a(c,b,g,u=0,S=12,y=0){const[x,T,Z]=c,U=Math.sin(y),z=Math.cos(y);i(b.map(([D,I,W,Y])=>Array.from({length:S+1},(s0,Q)=>{const p0=Math.PI+Ft*Q/S,f0=I+W*Math.cos(p0),J=Y*Math.sin(p0);return[x+z*f0-U*J,T+D,Z+U*f0+z*J]})),g,u)}function l(c,b,g,u,S,y=0,x=8){a(c,[[-g,0,0,0],[-.58*g,0,.82*b,.82*u],[.13*g,0,b,u],[.72*g,0,.698*b,.698*u],[g,0,0,0]],S,y,x)}function A(c,b,g,u,S,y=7,x=0){const T=new y0(...c),Z=new y0(...b),U=Z.clone().sub(T).normalize(),z=new y0(0,0,1);Math.abs(U.z)>.94&&z.set(0,1,0),z.cross(U).normalize();const D=U.clone().cross(z);i([T,Z].map((I,W)=>Array.from({length:y+1},(Y,s0)=>{const Q=s0*Ft/y,p0=W?u:g;return I.clone().addScaledVector(z,Math.cos(Q)*p0).addScaledVector(D,Math.sin(Q)*p0).toArray()})),S,x)}function v(c,b,g,u=!1){const S=u?11:9,y=u?16234904:h?14194799:Zt,x=u?3679014:h?4470322:Xe,T=(U,z,D)=>[c+U,b+z,g+D];a([c,b,g],[[-.103,.055,.017,.024],[-.097,.045,.039,.042],[-.081,.021,.067,.058],[-.066,.013,.073,.064],[-.051,.004,.088,.07],[-.025,-.002,.096,.077],[.004,-.004,.103,.078],[.021,-.006,.102,.078],[.037,-.005,.106,.079],[.076,-.011,.102,.077],[.096,-.016,.069,.056],[.108,-.018,.034,.029],[.11,-.019,0,0]],y,S,24);for(const U of lt){const z=(D,I,W)=>T(D,I,W*U);l(z(-.013,-.005,.079),.017,.031,.012,ye,S,6),l(z(-.009,-.004,.09),.007,.016,.004,11955033,S,5),s(z(.095,.019,.018),z(.091,.026,.033),z(.079,.022,.048),z(.09,.014,.032),13943733,S+1),l(z(.092,.02,.032),.003,.0055,.0054,2892578,S+1,8),l(z(.095,.022,.031),.001,.0011,.0011,15855592,S+1,4),t([z(.096,.019,.017),z(.091,.025,.031),z(.078,.022,.047)],.0029,5254695,S+1),t([z(.101,.037,.015),z(.09,.042,.037),z(.071,.038,.056)],u?.0046:.0065,x,S),e(z(.104,-.019,.008),z(.101,-.017,.015),.0033,9326912,S),t([z(.095,-.048,0),z(.094,-.049,.011),z(.089,-.047,.022)],.0046,u?9778996:8667446,S),e(z(.094,-.052,.001),z(.092,-.052,.015),.0039,13202266,S),!u&&r&&(t([z(.108,.013,.015),z(.103,.033,.015),z(.083,.033,.058),z(.081,.019,.06),z(.087,.007,.053),z(.102,.006,.022),z(.108,.013,.015)],.0036,4471604,S),t([z(.083,.03,.058),z(.051,.028,.076),z(-.016,.024,.085)],.0042,3485482,S),e(z(.079,.034,.048),z(.1,.035,.024),.0019,13886944,S))}!u&&r&&e(T(.106,.026,-.015),T(.106,.026,.015),.0035,ct,S),i([[T(.098,.034,-.007),T(.105,.035,0),T(.098,.034,.007)],[T(.094,-.011,-.016),T(.118,-.012,0),T(.094,-.011,.016)],[T(.101,-.018,-.016),T(.112,-.023,0),T(.101,-.018,.016)],[T(.091,-.022,-.012),T(.093,-.026,0),T(.091,-.022,.012)]],y,S);const Z=[];for(let U=0;U<6;U++){const z=[];for(let D=0;D<=22;D++){const I=Math.PI+Ft*D/22,W=Math.cos(I),Y=Math.sin(I),s0=u?-.017*Y:.006*Y,Q=.059*Math.max(W,0)+.076*Math.min(W,0)+.017+s0+.007*Math.sin(I*5),p0=[W<0?.68:.908,.978,1.013,.908,.644,0][U],f0=[Q,Q+.004,Q+.026,.099+.01*W+s0,.129+.008*Y,.139][U];z.push(T(-.016+p0*.114*W,f0,p0*.087*Y))}Z.push(z)}i(Z,x,S);for(let U=0;U<4;U++){const z=(U-2)*.012;t([T(.096,.087+z*.15,z),T(.082,.109+z*.21,z-.022),T(.047,.124+z*.17,z-.031)],.003,3746346,S)}if(u){l(T(-.129,-.024,0),.055,.058,.061,Xe,S);for(const U of lt)l(T(-.014,-.035,U*.084),.005,.006,.006,16573371,S,5),t([T(.041,.07,U*.066),T(.014,.022,U*.084),T(.023,-.023,U*.078)],.009,x,S)}}function k(c,b,g,u,S=0,y=1){a([c,b,g],[[-.65,-.049,.124,.189*y],[-.31,-.014,.133,.221*y],[-.215,-.016,.115,.225*y],[-.176,-.017,.098,.2*y],[-.149,-.019,.091,.16*y],[-.128,-.021,.079,.089],[-.121,-.021,.055,.063]],u,S,12),a([c,b,g],[[-.173,-.018,.066,.066],[-.115,-.011,.053,.052],[-.038,-.01,.061,.061]],ye,S===13?13:0,10)}function p(c,b,g,u,S=!1){if(a([c,b,g],[[-.434,.082,.088,u*.952],[-.17,.041,.089,u],[-.049,.014,.079,u*.892],[0,0,.073,u*.728],[.018,0,.01,.014]],S?2845056:qt),S){e([c,b+.013,g-u*.64],[c,b+.013,g+u*.64],.038,15645513);return}for(const y of lt)e([c,b-.027,g+.066*y],[c-.012,b+.111,g+.066*y],.011,ge);a([c,b,g],[[.049,0,.021,.079],[.068,0,.065,.117],[.205,-.012,.065,.123],[.245,-.012,.059,.091],[.258,-.01,.006,.016]],Ht);for(const y of lt)t([[c+.057,b+.068,g+y*.07],[c+.056,b+.205,g+y*.074],[c+.04,b+.236,g+y*.061]],.004,ge)}function C(c,b,g){const u=h?9483978:12176859;k(c,b,g,u,8),v(c,b+.02,g);const S=x=>[c+.441-Math.cos(x)*.082,b-.207+Math.cos(x)*.166,g+Math.sin(x)*.181];for(let x=0;x<20;x++)A(S(Ft*x/20),S(Ft*(x+1)/20),.018,.018,ct);l([c+.446,b-.205,g],.041,.066,.086,ct);for(const x of lt){const T=(Y,s0,Q)=>[c+Y,b+s0,g+Q*x];s(T(.022,-.119,.057),T(.077,-.158,.083),T(.117,-.233,.061),T(.082,-.17,0),14478839);const Z=T(0,-.232,.191),U=T(.172,-.334,.219),z=S(x*1.16);A(Z,U,.074,.051,u),l(Z,.084,.081,.069,u,8),A(U,z,.048,.028,Zt),l(U,.048,.047,.045,ye);const[D,I,W]=z;l(z,.036,.044,.036,Zt);for(let Y=0;Y<4;Y++){const s0=[D+.013,I-.021+Y*.014,W+x*.023],Q=[D+.034,I-.022+Y*.014,W-x*.006];A(s0,Q,.009,.007,ye,6),l(Q,.007,.006,.007,Zt,0,5)}A([D-.018,I,W],[D-.009,I+.024,W-x*.04],.013,.011,Zt),A(S(x*1.61),T(.448,-.206,.055),.017,.025,ct)}i([[.091,-.169,.021],[.102,-.201,.012],[.137,-.31,.027],[.129,-.469,.031]].map(([x,T,Z])=>lt.map(U=>[c+x,b+T,g+U*Z])),2570836),i([[[.011,-.142,-.132],[.023,-.158,-.185]],[[.099,-.203,-.116],[.087,-.222,-.153]],[[.143,-.306,-.021],[.134,-.324,-.067]],[[.112,-.56,.178],[.129,-.58,.132]]].map(x=>x.map(([T,Z,U])=>[c+T,b+Z,g+U])),2438206);const y=h?.323:.227;d(c+.536,b-y,g,.16,.122,.334,ct),d(c+.493,b-y+.062,g,.111,.004,.182,2050140,14)}if(h){d(4.963,1.366,0,.63,.236,1.943,qt),d(4.891,1.483,-.638,.479,.23,.61,ct),d(4.828,1.601,-.64,.123,.008,.384,3511207,14),d(4.996,1.468,.094,.19,.233,.247,8165471),d(4.994,1.588,.094,.186,.046,.247,8895856,14),p(4.043,1.741,-.525,.241),C(4.21,1.944,-.525),d(0,2.786,0,10.428,.079,2.316,10333104),d(0,1.295,0,10.471,.088,2.25,ct);for(const u of lt){d(0,2.679,.961*u,9.81,.217,.443,4348261),d(0,2.576,.749*u,9.586,.049,.049,12377576,14),e([-4.78,2.383,.417*u],[3.72,2.383,.417*u],.036,15907906);for(let S=0;S<14;S++){const y=-4.536+S*.58;e([y,2.395,.415*u],[y,2.24,.419*u],.032,qt),t([[y,2.24,.419*u],[y-.068,2.136,.427*u],[y+.064,2.136,.427*u],[y,2.24,.419*u]],.017,15907906),S%3===1&&e([y,2.67,.418*u],[y,.509,.418*u],.04,15907906)}for(let S=0;S<10;S++){if(u===1&&(S===4||S===5))continue;const y=-4.367+S*.814,x=1.482+(S<3?.227:0);p(y-.16,x,.914*u,.224,!0),S%4!==(u>0?1:2)&&p(y-.16,x,.487*u,.202,!0)}}e([3.652,2.69,-1.079],[3.652,2.69,-.05],.06,ge),e([3.652,2.69,-.05],[3.652,1.191,-.05],.044,15907906),e([3.652,1.525,-.05],[5.081,1.525,-.05],.046,15907906);const b=[12815475,4350589,14338472,5271408,4739175,14658403,11648204,9064002],g=[[-4.353,1.881,-.94],[-4.372,1.835,.874],[-3.55,1.952,.93],[-3.47,1.875,-.513],[-2.714,1.92,-.934],[-1.87,1.731,.843],[-1.066,1.706,-.928],[.429,1.652,-.514],[.574,1.721,.895],[1.406,1.753,-.944],[2.218,1.718,.937],[2.986,1.741,-.918],[3.001,1.772,.539],[-1.502,2.083,-.073],[1.832,2.033,.139],[.192,2.129,-.108]];for(const[u,[S,y,x]]of g.entries()){const T=y>2,Z=b[u*5%b.length],U=[15842450,13865067,15117447,15773842][u%4],z=[2169628,4338488,1317414,4928297,8749445][u%5],D=T?13:0,I=Math.sin(u*1.092+.232)*.74,W=(s0,Q,p0)=>[S+s0*Math.cos(I)-p0*Math.sin(I),y+Q,x+p0*Math.cos(I)+s0*Math.sin(I)];k(S,y,x,Z,D,.868+.04*(u%3)),a([S,y,x],[[-.098,.044,.039,.039],[-.063,.009,.077,.063],[.017,0,.092,.079],[.088,-.009,.079,.068],[.12,-.01,0,0]],U,D,12,I);const Y=[.082,.062,.049,.074][u%4];if(i([0,1,2,3].map(s0=>Array.from({length:13},(Q,p0)=>{const f0=Ft*p0/12,J=[.967,1,.765,0][s0];return W(-.012+J*.107*Math.cos(f0),[Y*Math.cos(f0)+.011,.083,.117,.137][s0],J*.085*Math.sin(f0))})),z,D),l(W(.087,-.008,0),.022,.024,.016,U,D,5),u%3===1||u===11){l(W(-.076,-.059,0),.065,.142,.086,z,D,7);for(const s0 of lt)l(W(-.002,-.062,.071*s0),.041,.094,.026,z,D,5)}u%5===0&&l(W(-.088,.083,0),.061,.053,.063,z,D,6),u%4===2&&e(W(.099,.028,-.06),W(.099,.028,.06),.005,ct,D),u%2===1&&s([S+.089,y-.163,x-.052],[S+.081,y-.163,x-.098],[S+.169,y-.57,x+.096],[S+.171,y-.57,x+.141],qt,D),T&&d(S-.039,y-.703,x,.253,.25,.365,qt);for(const s0 of lt)if(e(W(.093,.021,.018*s0),W(.077,.022,.047*s0),.007,Xe,D),e(W(.096,.033,.016*s0),W(.073,.038,.052*s0),.006,z,D),e(W(.094,-.049,0),W(.085,-.048,.022*s0),.006,9391162,D),l(W(-.014,.001,s0*.078),.013,.025,.013,U,D,5),l([S,y-.232,x+s0*.174],.071,.071,.054,Z,D,5),T&&Math.sign(x)===s0){const Q=[S+.091,y-.139,x+.254*s0],p0=[-4.536+Math.round((S+4.736)/.58)*.58,2.142,.421*s0];A([S,y-.213,x+.151*s0],Q,.071,.051,Z,7,D),l(Q,.052,.048,.053,Z,D,5),A(Q,p0,.046,.026,U,7,D),l(p0,.041,.036,.033,U,0,6)}else{const Q=[S+.064,y-.438,x+.189*s0];A([S,y-.221,x+.162*s0],Q,.066,.044,Z,7,D),A(Q,[S+.217,y-.576,x+.091*s0],.044,.029,U,7,D),T&&l([S+.222,y-.591,x+.091*s0],.041,.053,.036,U,D,6)}}}else{d(-.292,.999,0,2.195,.062,1.456,ct),d(-.854,1.023,0,.689,.036,1.538,Ht),d(.009,1.465,0,.31,.019,1.286,Ht),d(-1.262,1.048,0,.725,.086,1.514,qt),d(.551,1.017,0,.469,.035,1.492,2766398),d(.633,1.042,0,.27,.024,1.324,ct),d(.469,1.089,.013,.051,.132,.212,ct),d(.439,1.089,.013,.005,.105,.187,2717063);for(let c=-5;c<=5;c++)d(.764,1.048,c*.114,.043,.018,.079,4280664);e([.392,1.439,0],[.36,1.371,0],.021,ct),d(.361,1.359,0,.046,.069,.249,ct),d(.334,1.359,0,.008,.057,.224,ge);for(const c of lt)p(-.125,1.057,c*.388,.244),p(-1.126,1.028,c*.389,.242),d(-.182,1.031,.755*c,1.76,.061,.104,Ht);if(C(.055,1.224,-.388),r){k(-.817,1.203,.436,14994097,0,.909),v(-.817,1.223,.436,!0);for(const c of lt)l([-.816,1.006,.436+c*.178],.07,.079,.062,14994097);s([-.879,1.066,.611],[-.796,1.04,.628],[-.657,.773,.356],[-.674,.79,.314],Ht)}}return f()}const[Hn,Zn,Kn,Qn,P1,Jn]=e1.roads,T1=[[-343.91,232.78],[-339.62,240.43],[-337.64,248.97],[-338.11,257.73],[-341,266.02]],t2=[[-371.27,282.92],[-380.96,280.65],[-389.45,275.48]],e2=[[-397.54,238.52],[-392,230.31],[-384.16,224.25],[-378.75,221.92],[-373.02,220.63],[-370.43,205.99],[-369.05,198.59],[-368.08,188.41]],Dt=[[...P1,...T1,...Hn],[...Kn,...t2,...Zn],[...Qn,...e2,...Jn]].map((n,o)=>{const d=new We(n.map(([t,i])=>new y0(t,4.106,-i)));d.arcLengthDivisions=1024;const s=d.getLength(),e=o===0?d.getLengths()[Math.round(1024*(P1.length+T1.length)/(n.length-1))]+46:36;return{path:d,length:s,offset:e}}),o2=dt.euclideanModulo,Q1=9.8;function n1(n,o,d,s,e){const t=o2(o,n.length)/n.length;n.path.getPointAt(t,s);const i=h=>{const r=(h.x+344.8)**2+(h.z+288.8)**2,a=(h.x+418.9)**2+(h.z+275.7)**2;return d+(d?.39:1.47)*Math.exp(-r/156)-1.27*Math.exp(-a/165)};n.path.getTangentAt(t,e);const f=i(s);return s.x-=e.z*f,s.z+=e.x*f,t}function n2(n){const o=new y0,d=new y0;n1(Dt[0],Dt[0].offset+Q1*n,0,o,d);const s=new y0(-d.z,0,d.x),e=dt.smoothstep(n,0,5),t=o.clone().addScaledVector(d,7.2-3.45*e).addScaledVector(s,-3.75-.83*e);return t.y+=1.43+1.31*e,o.addScaledVector(d,.28),o.addScaledVector(s,.577*(1-e)),o.y+=1.366-.209*e,{eye:t,target:o,mm:32-4*e}}const s2={34:12764616,37:16118763,38:11412522,56:2041649,57:960700,58:3691107,59:0,60:13017957};function a2(n){const o=n.geometry,{position:d,_surface:s}=o.attributes,e=o.index.array,t=new Uint8Array(d.count),i=[],f=[new y0,new y0,new y0],h=new Set,r=new Set,a=(g,u)=>Math.round(g*2)*2e4+Math.round(u*2);for(const g of Dt)for(const u of g===Dt[0]?[0,3.12]:[0])for(let S=0;S<g.length;S+=.43){n1(g,S,u,f[0],f[1]);const y=a(f[0].x,f[0].z);for(let x=-2;x<=2;x++)for(let T=-2;T<=2;T++)x*x+T*T<=4&&r.add(y+2e4*x+T)}const l=(g,u)=>Math.round(g/3)*1e4+Math.round(u/3);for(const{path:g,length:u}of Dt)for(let S=0;S<u;S+=1.5){const y=g.getPointAt(S/u);for(let x=-3;x<=3;x++)for(let T=-3;T<=3;T++)x*x+T*T<=10&&h.add(l(y.x,y.z)+x*1e4+T)}let A=0;const v=g=>n.position.y+d.getY(g)*n.scale.y,k=g=>h.has(l(n.position.x+d.getX(g)*n.scale.x,n.position.z+d.getZ(g)*n.scale.z)),p=new Set,C=[];for(let g=0;g<e.length;g+=3){const u=e[g],S=e[g+1],y=e[g+2];if(s.getX(u)!==55||v(u)>6||!(k(u)||k(S)||k(y)))continue;C.push(g);const x=f[0].fromBufferAttribute(d,u).multiply(n.scale).add(n.position),T=f[1].fromBufferAttribute(d,S).multiply(n.scale).add(n.position).sub(x),Z=Math.ceil(T.length()*2);if(!(Z<4)){for(let U=0;U<=Z;U++)if(r.has(a(x.x+T.x*U/Z,x.z+T.z*U/Z))){p.add(u);break}}}let c;do{c=p.size;for(const g of C){const u=e[g],S=e[g+1],y=e[g+2];(p.has(u)||p.has(S)||p.has(y))&&p.add(u).add(S).add(y)}}while(p.size!==c);for(let g=0;g<e.length;g+=3){const u=e[g],S=e[g+1],y=e[g+2],x=s.getX(u),T=s2[x];if(T===void 0){if(x===55&&(p.has(u)||p.has(S)||p.has(y))||x===54&&v(u)<5&&k(u)&&k(S)&&k(y))continue;e[A++]=u,e[A++]=S,e[A++]=y;continue}if(!T||t[u]||t[S]||t[y])continue;const Z=v(u)>8;if(Math.abs(v(u)-(Z?10.685:4.175))>.002||Math.abs(v(u)-v(S))>.002||Math.abs(v(u)-v(y))>.002)continue;t[u]=t[S]=t[y]=1;for(let J=0;J<3;J++)f[J].fromBufferAttribute(d,e[g+J]).multiply(n.scale).add(n.position);const U=f[0].distanceToSquared(f[1]),z=f[1].distanceToSquared(f[2]),D=f[2].distanceToSquared(f[0]),I=U>z&&U>D?0:z>D?1:2,W=f[I],Y=f[(I+1)%3],s0=f[(I+2)%3],Q=s0.distanceToSquared(W)>s0.distanceToSquared(Y)?W:Y,p0=(W.x+Y.x)/2,f0=(W.z+Y.z)/2;!Z&&h.has(l(p0,f0))||i.push({x:p0,z:f0,y:Z?10.616:4.106,yaw:Math.atan2(s0.z-Q.z,Q.x-s0.x),color:T,kind:x===57?1:0})}o.setIndex(new Wt(e.slice(0,A),1)),n.updateMatrix();const b=c2(n.material);return b.applyMatrix4(n.matrix.clone().invert()),n.add(b),i}function c2(n){const o=[],d=[],s=[],e=[],t=[];function i(r,a,l,A,v,k=!1){for(const[p,C]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const c=l+C*v*.5;o.push(r.x+a.x*p*A*.5-a.z*c,k?4.095:4.128,r.z+a.z*p*A*.5+a.x*c),d.push(0,1,0),k?s.push(.053,.058,.065):s.push(.819,.774,.65),e.push(k?52:54,k?255:237,0,0),t.push(0,0)}}for(const[r,a]of Dt.entries()){for(let l=1.5;l<a.length;l+=3){const A=l/a.length;i(a.path.getPointAt(A),a.path.getTangentAt(A),0,3.86,9.77,!0)}for(let l=3;l<a.length-3;l+=8.5){const A=l/a.length,v=a.path.getTangentAt(A),k=a.path.getPointAt(A);if(!(Math.hypot(k.x+368,k.z+251)<46||r===0&&Math.abs(l-a.offset+2.4)<4.3||r===1&&Math.abs(k.z+329)<4.7))for(const C of Q0)i(k,v,1.666*C,3.86,.143)}}const f=new st;f.setAttribute("position",new E0(o,3)),f.setAttribute("normal",new E0(d,3)),f.setAttribute("color",new E0(s,3)),f.setAttribute("_surface",new E0(e,4)),f.setAttribute("uv",new E0(t,2));const h=new bt(f,n);return h.name="车道标线",h}const H0=-1,ft=727853,$0=12174800,U0=1645602,Q0=[-1,1],je=Math.PI*2;function ne(){const n=[],o=[],d=[],s=[],e=[];function t(p,C,c,b=0,g=0){n.push(...p),o.push(C>>16&255,C>>8&255,C&255),s.push(C===H0?1:c??(C===ft?2:C===$0?3:0)),e.push(b,g)}function i(p,C,c){const b=n.length/3,g=p[0].length;p.forEach((u,S)=>u.forEach((y,x)=>{const T=b+S*g+x;t(y,C,c),x&&S&&d.push(T-g-1,T-g,T,T,T-1,T-g-1)}))}const f=(p,C,c,b,g,u)=>i([[p,C],[b,c]],g,u);function h(p,C,c,b){const g=n.length/3;for(const u of[0,1])for(const S of[0,1]){const y=p.map((x,T)=>x+(S-.5)*C[T]);y[1]+=(u-.5)*c,t(y,16777215,6,.004+.992*S,1-(b+1-.016-.968*u)/8)}d.push(g,g+1,g+3,g,g+3,g+2)}function r(p,C,c,b,g,u){const S=[];for(let y=0;y<8;y++)S.push(p.map((x,T)=>x+(y&1?.5:-.5)*C[T]+(y&2?.5:-.5)*c[T]+(y&4?.5:-.5)*b[T]));for(const[y,x,T,Z]of[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]])f(S[y],S[x],S[T],S[Z],g,u)}const a=(p,C,c,b,g,u,S,y)=>r([p,C,c],[b,0,0],[0,g,0],[0,0,u],S,y);function l(p,C,c,b,g){const u=new y0(...p),S=new y0(...C),y=S.clone().sub(u),x=y.clone().cross(Math.abs(y.z)<y.length()*.8?new y0(0,0,1):new y0(0,1,0)).setLength(c),T=x.clone().cross(y).setLength(c);r(u.lerp(S,.5).toArray(),y.toArray(),x.toArray(),T.toArray(),b,g)}function A(p,C,c,b){for(let g=1;g<p.length;g++)l(p[g-1],p[g],C,c,b)}function v(p,C,c,b,g,u,S,y){const x=[];for(let T=-3;T<=3;T++){const Z=T*Math.PI/6;x.push(Array.from({length:13},(U,z)=>[p+b*Math.cos(z*je/12)*Math.cos(Z),C+g*Math.sin(Z),c+u*Math.sin(z*je/12)*Math.cos(Z)]))}i(x,S,y)}function k(){const p=new st;return p.setAttribute("position",new E0(n,3)),p.setAttribute("tint",new ke(o,3,!0)),p.setAttribute("finish",new ke(s,1)),p.setAttribute("uv",new E0(e,2)),p.setIndex(d),p.computeVertexNormals(),p}return{grid:i,quad:f,block:r,box:a,rod:l,line:A,oval:v,label:h,finish:k}}function r2(){const n=document.createElement("canvas");n.width=512,n.height=1024;const o=n.getContext("2d");[["T A X I","#0d666c","#fcffef"],["沪A·D31826","#172c3c","#a2e7b3"],["81  陆家嘴","#ffb435","#0d1723"],["上 海 公 交","#eefcfb","#0e8097"],["浦 东 出 租","#fcffed","#008899"],["沪B·61826","#fcffff","#1851a5"],["沪D·08576","#172c3c","#ebbf4a"],["陆 家 嘴","#0d666c","#fcffef"]].forEach(([e,t,i],f)=>{o.fillStyle=i,o.fillRect(0,128*f,512,128),o.textAlign="center",o.textBaseline="middle",o.fillStyle=t,o.font=(f===1||f===5||f===6?"600 78px ":"bold 90px ")+' "PingFang SC","Microsoft Yahei",sans-serif',o.fillText(e,256,128*f+68,472)});const s=new Je(n);return s.anisotropy=4,s}function D1(n){const{grid:o,quad:d,box:s,rod:e,line:t,oval:i,label:f,finish:h}=ne(),r=[[-2.36,.647,.86],[-2.325,.751,.934],[-2.225,.834,.985],[-2.04,.898,1.012],[-1.68,.926,1.027],[-1.38,.933,1.022],[-1,.914,1.005],[-.31,.906,.978],[.52,.911,.953],[1,.923,.927],[1.44,.934,.891],[1.83,.917,.842],[2.08,.878,.791],[2.265,.794,.729],[2.34,.676,.692],[2.36,.563,.665]];function a(c,b){const g=r.findIndex(y=>y[0]>=c);if(g<=0)return r[g===0?0:r.length-1][b];const u=r[g-1],S=r[g];return dt.lerp(u[b],S[b],(c-u[0])/(S[0]-u[0]))}const l=1.427,A=c=>Math.abs(c)-l,v=r.map(c=>c[0]);for(const c of Q0)for(let b=0;b<=18;b++)v.push(c*(l+.394*Math.cos(b*Math.PI/18)));v.sort((c,b)=>c-b);const k=c=>Math.abs(A(c))<.39401?.338+Math.sqrt(Math.max(.394**2-A(c)**2,0)):.176;for(const c of Q0){const b=(u,S,y=0)=>[u,S,(a(u,1)+y)*c];o(v.map(u=>{const S=k(u),y=a(u,2);return[b(u,S,-.055),b(u,S+(y-S)*.078,-.024),b(u,S+(y-S)*.27,-.017),b(u,S+(y-S)*.59,-.019),b(u,S+(y-S)*.78),b(u,y-.033,-.012),b(u,y,-.044)]}),H0),o(v.map(u=>[b(u,k(u),-.055),[u,k(u),c*.64]]),U0);for(const u of Q0){const S=Array.from({length:21},(x,T)=>T*Math.PI/20),y=(x,T,Z)=>b(u*l+Math.cos(x)*T,.338+Math.sin(x)*T,Z);o(S.map(x=>[y(x,.381,-.046),y(x,.393,.006),y(x,.414,.007),y(x,.436,-.006)]),H0),o(S.map(x=>[y(x,.375,-.045),y(x,.39,.003)]),U0)}s(0,.185,.85*c,2.066,.082,.105,U0),s(0,.236,.89*c,2.045,.025,.034,$0);const g=r.slice(2,-2).map(([u,S,y])=>[u,y-.145,c*(S+.002)]);t(g,.009,5862514);for(const u of[-.989,-.174,.916])t([b(u,.221,-.018),b(u,.393,-.012),b(u,.68,-.013),b(u,.834,.003),b(u,a(u,2)-.025,-.003)],.009,1581354);for(const u of[-.82,.003]){const S=a(u,2)-.157;i(u,S,c*(a(u,1)-.013),.115,.034,.022,3360599),s(u,S,c*(a(u,1)+.009),.159,.024,.028,$0)}}o(v.map(c=>{const b=a(c,1),g=a(c,2);return[[c,g,.044-b],[c,g+.012,-b*.82],[c,g+.018,-b*.62],[c,g+.033,0],[c,g+.018,b*.62],[c,g+.012,b*.82],[c,g,b-.044]]}),H0),s(0,.29,0,4.61,.226,1.263,U0);for(const c of[-2.359,2.358]){const b=a(c,2),g=a(c,1);o([[-g,-.005],[-g*.82,.012],[-g*.62,.018],[0,.033],[g*.62,.018],[g*.82,.012],[g,-.005]].map(([u,S])=>[[c,.175,u*.89],[c,.318,u*.981],[c,.56,u],[c,b+S,u*.95]]),H0),s(c*.989,.42,0,.055,.438,g*1.945,H0),s(c*.987,.19,0,.057,.055,g*1.73,U0)}const p=[[-1.831,1.048,.766],[-1.657,1.112,.754],[-1.25,1.337,.712],[-1.018,1.446,.674],[-.767,1.495,.662],[-.414,1.518,.661],[-.083,1.508,.662],[.151,1.467,.666],[.351,1.393,.698],[.685,1.177,.754],[.983,.95,.82]],C=([c,b,g])=>[-1,-.91,-.69,0,.69,.91,1].map(u=>[c,b+.046*(1-u*u),u*g]);o(p.slice(0,4).map(C),ft,8),o(p.slice(3,8).map(C),H0),o(p.slice(7).map(C),ft,7),t(C(p[10]),.022,U0);for(const c of[-.34,.331])e([.965,.991,c-.235],[.923,1.043,c+.17],.012,U0),e([.921,1.044,c-.248],[.914,1.046,c+.246],.009,U0);for(const c of Q0){let y=function(x,T,Z,U){o(x.map(([z,D,I])=>[[z,D,c*I],[z,D+T,c*I]]),Z,U)};const b=p.map(([x])=>[x,a(x,2)+.002,c*(a(x,1)-.062)]),g=p.map(([x,T,Z])=>[x,T,c*Z]),u=p.map(([x,T,Z],U)=>[x,T*.83+b[U][1]*.17,c*(Z+.051)]);b[2]=[-1.538,1.025,c*.871],b[3]=[-1.379,1.022,c*.868],u[3]=[-1.078,1.369,c*.725];const S=p.map((x,T)=>[b[T],u[T],g[T]]);o(S.slice(0,4),H0),o(S.slice(3),ft,7),t(b,.026,$0),t(g,.043,H0),t(u.slice(3,10),.018,$0),t([b[3],u[3],g[3]],.043,U0);for(const x of[-.21,-.14])e([x,.986,c*.851],[x-.079,1.508,c*.682],.073,U0);e([.703,.999,.817*c],[.665,1.078,1.016*c],.043,U0),i(.673,1.114,c*1.013,.094,.059,.126,U0),i(.675,1.129,c*1.013,.096,.055,.128,H0),i(.601,1.116,c*1.027,.018,.044,.093,$0),s(.7,1.113,c*1.14,.075,.012,.009,16239220,4),y([[2.381,.508,.395],[2.355,.51,.676],[2.309,.532,.772],[2.267,.548,.81],[2.081,.621,.89]],.128,1780021),y([[2.387,.536,.426],[2.363,.542,.68],[2.317,.56,.775],[2.272,.574,.815],[2.088,.648,.896]],.046,13164270,4),y([[2.388,.604,.427],[2.364,.609,.68],[2.316,.625,.776],[2.272,.637,.816],[2.09,.705,.894]],.014,15465215,4),i(2.391,.565,.513*c,.012,.043,.048,$0),i(2.4,.565,.513*c,.016,.032,.037,12971007,4),i(2.389,.57,.608*c,.012,.027,.033,11523837,4),y([[2.18,.64,.86],[2.095,.678,.896]],.022,16756528);for(const x of Q0)s(x*(l-.135),.338,.912*c,.051,.155,.012,11820594);t([[1.012,.973,.631*c],[1.373,.922,.649*c],[1.789,.873,.661*c],[2.066,.818,.673*c],[2.285,.732,.664*c]],.008,1781812),t([[1.012,.972,.639*c],[1.373,.921,.657*c],[1.789,.872,.668*c],[2.066,.817,.682*c],[2.285,.731,.675*c]],.011,H0),y([[-2.371,.71,.394],[-2.367,.709,.654],[-2.291,.725,.827],[-2.08,.812,.902]],.125,8654619),y([[-2.378,.79,.392],[-2.374,.782,.654],[-2.295,.789,.834],[-2.083,.867,.907]],.026,16325926,5),s(-2.366,.321,c*.497,.024,.048,.201,13512504,5),s(2.366,.351,c*.466,.038,.116,.14,U0),s(2.387,.39,c*.462,.016,.018,.133,$0),n&&(f([.376,.62,.907*c],[.475*c,0,0],.118,4),s(0,.329,c*.898,2.04,.064,.015,16055281),s(0,.39,c*.898,2.04,.018,.015,14860147))}s(2.369,.534,0,.036,.217,.814,U0),s(2.372,.652,0,.024,.017,.837,$0),s(2.371,.311,0,.032,.139,.747,528666);for(let c=0;c<5;c++)s(2.389,.465+.035*c,0,.021,.01,.785,$0);for(let c=-10;c<=10;c++)s(2.39,.311,c*.033,.014,.123,.006,2633786);s(2.392,.218,0,.034,.025,1.094,U0),i(2.41,.553,0,.022,.057,.06,$0),i(2.418,.553,0,.018,.043,.046,1455174),s(-2.366,.806,0,.015,.024,.86,13309991,5),s(-2.368,.684,0,.018,.024,.98,$0),s(-2.363,.246,0,.029,.087,1.21,U0),s(-2.38,.264,0,.009,.012,1.18,$0),s(-2.363,.369,0,.011,.014,1.12,U0),i(-2.381,.753,0,.017,.038,.049,$0),s(-2.167,1.012,0,.085,.027,1.476,H0);for(const c of Q0){const b=c>0?2.42:-2.378,g=c>0?.403:.562;s(b,g,0,.025,.158,.511,U0),f([b+c*.014,g,0],[0,0,-c*.497],.135,n?1:5)}if(n){s(-.392,1.564,0,.304,.053,.746,U0),s(-.392,1.656,0,.207,.184,.662,16121836,4);for(const c of Q0)f([-.392+c*.106,1.661,0],[0,0,-c*.61],.159,0),s(-.392,1.642,c*.345,.202,.159,.034,500883)}return h()}function i2(){const{grid:n,box:o,quad:d,rod:s,oval:e,label:t,finish:i}=ne(),f=5.29,h=[[-f,.985],[-5.256,1.101],[-5.159,1.19],[-4.98,1.223],[4.98,1.223],[5.159,1.19],[5.256,1.101],[f,.985]];for(const r of Q0){const a=(l,A,v)=>n(h.map(([k,p])=>[[k,l,p*r],[k,A,p*r]]),v,v===ft?8:void 0);a(.35,1.165,H0),a(1.165,1.388,14477025),a(1.388,2.81,ft),a(2.81,2.953,13490907);for(const l of[-4.855,-3.67,-2.47,-1.27,-.07,1.13,2.33,3.53,4.73])o(l,2.091,1.225*r,.076,1.392,.028,U0);o(0,2.499,1.228*r,10.01,.034,.027,U0),o(0,1.045,1.231*r,10.008,.05,.022,7263680),o(0,1.404,1.227*r,10.001,.073,.025,U0);for(let l=0;l<6;l++)o(-4.496,.63+.057*l,1.236*r,.763,.031,.014,U0);for(const l of[-3.3,2.93])e(l,.542,r*1.227,.615,.615,.048,1188658);if(r===1)for(const l of[-.677,4.191]){o(l,1.537,1.248,1.194,2.487,.045,U0);for(const A of Q0)o(l+A*.284,1.576,1.278,.493,2.285,.022,ft),o(l+A*.284,1.318,1.292,.495,.035,.011,15124313)}t([1.252,.78,1.242*r],[1.826*r,0,0],.423,3),o(5.222,1.02,.948*r,.167,.26,.336,1715508),o(5.318,1.06,.948*r,.031,.108,.32,14544383,4),o(-5.315,1.17,.994*r,.057,.669,.164,10164009),o(-5.35,1.18,.994*r,.018,.471,.091,16718372,5),s([5.19,2.544,1.054*r],[5.44,2.53,1.445*r],.052,U0),o(5.444,2.296,r*1.423,.125,.494,.194,U0),o(5.371,2.296,r*1.423,.021,.434,.145,$0),t([5.304*r,2.633,0],[0,0,-r*1.46],.293,2),t([5.306*r,.667,0],[0,0,-r*.451],.164,6)}o(0,.799,0,10.575,.936,1.995,H0);for(const r of Q0){const a=(l,A)=>[r*5.291,l,A];d(a(1.233,-.9905),a(1.233,.9905),a(2.819,.9905),a(2.819,-.9905),ft,8)}o(0,1.256,0,10.57,.083,1.974,U0),o(0,2.926,0,10.471,.172,2.319,14674407),o(-.642,3.091,0,5.357,.21,1.92,10992581);for(let r=0;r<13;r++)o(-2.815+.235*r,3.199,0,.114,.032,1.5,5202280);o(5.302,1.255,0,.028,.078,1.984,11786699),o(5.298,.455,0,.047,.119,1.922,2246742),o(5.334,.485,0,.03,.017,1.906,$0),o(5.309,1.03,0,.034,.217,1.52,338490);for(let r=0;r<4;r++)o(5.331,.955+.049*r,0,.016,.013,1.489,4551553);e(5.335,1.024,0,.039,.078,.09,$0);for(const r of Q0){o(5.306,.615,r*.948,.051,.108,.163,1054752),o(5.335,.654,r*.948,.031,.034,.144,16316375,4);for(let a=0;a<4;a++)o(5.343,.992,r*(.861+.051*a),.023,.039,.029,16760167);for(let a=0;a<5;a++)o(-4.1+a*2.076,.471,r*1.25,.126,.037,.035,16758053);o(5.307,1.941,r*.923,.027,1.295,.068,U0)}for(let r=0;r<7;r++)o(-5.308,1.434-.072*r,0,.026,.044,1.423,2375497);for(const r of[-.822,.019])s([5.304,1.32,r],[5.306,1.505,r+.717],.027,U0);return i()}function l2(){const{grid:n,box:o,rod:d,finish:s}=ne();function e(t,i){const f=Array.from({length:37},(h,r)=>{const a=r*je/36;return t.map(([l,A])=>[Math.cos(a)*l,Math.sin(a)*l,A])});n(f,i)}e([[.001,-.33],[.906,-.33],[.985,-.279],[1,-.19],[1,.214],[.982,.278],[.862,.337],[.702,.345],[.662,.31],[.661,.174]],U0),e([[.89,.332],[.872,.347],[.867,.335]],3422014),e([[.721,.33],[.697,.358],[.635,.358],[.61,.336],[.61,.275]],$0),e([[.65,.251],[.001,.246]],2370359),e([[.575,.261],[.502,.27],[.222,.27]],6121842),e([[.222,.287],[.209,.389],[.109,.413],[.09,.386]],$0),e([[.118,.401],[.001,.395]],U0);for(let t=0;t<8;t++){const i=t*je/8,f=(h,r,a)=>[Math.cos(i+r)*h,Math.sin(i+r)*h,a];for(const h of Q0)d(f(.161,0,.342),f(.654,.113*h+.084,.331),.057,$0);o(...f(.161,0,.401),.042,.042,.025,U0)}return s()}function I1(n){const{grid:o,box:d,finish:s}=ne(),e=n?1.232:.915,t=n?5.26:2.335,i=n?1.32:.901;if(n)d(0,.764,0,2*t,1.091,2*e,H0),d(0,2.109,0,t*2,1.6,e*2,ft),d(0,2.94,0,t*2,.12,e*2,15199972);else{const f=[[-2.34,.856,.798],[-1.427,1.019,.928],[1.444,.88,.928],[2.341,.675,.749]];for(const h of Q0)o(f.map(([a,l,A])=>[[a,.214,A*h],[a,l,A*h]]),H0),o([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([a,l,A])=>[[a,.869,h*.801],[a,l,h*A]]),ft);o(f.map(([h,r,a])=>[[h,r,a],[h,r,-a]]),H0),o([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([h,r,a])=>[[h,r,a],[h,r,-a]]),ft),d(0,.464,0,4.652,.457,1.539,H0),d(-.379,1.493,0,1.16,.048,1.358,H0)}for(const f of Q0)d(t+.012,.74*i,e*.634*f,.042,.108,e*.48,14609919,4),d(-t-.012,.781*i,e*.635*f,.042,.155,e*.456,16720435,5);return d(0,.179,0,t*1.672,.345,e*1.924,U0),s()}function f2(n){return new O0({uniforms:{...n,uLogos:{value:r2()}},side:J0,vertexShader:`
      attribute vec3 tint;
      attribute float finish;
      varying vec3 vN,vP,vC,vCabin;
      varying float vKind;
      varying vec2 vUV;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        vP=(M*vec4(position,1.)).xyz;
        vN=normalize(mat3(M)*normal);
        vC=tint;
        vCabin=position;
        #ifdef USE_INSTANCING_COLOR
        if(finish==1.)vC=instanceColor;
        #endif
        vKind=finish;
        vUV=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:Nt+`
      varying vec3 vN,vP,vC,vCabin;
      varying float vKind;
      varying vec2 vUV;
      uniform mat4 uSunMatrix;
      uniform sampler2D uDepth,uEnv,uLogos;
      uniform float uTexel;
      void main(){
        vec3 view=cameraPosition-vP;
        float meters=length(view);
        vec3 n=normalize(vN);
        view/=meters;
        if(dot(n,view)<0.)n=-n;
        vec3 q=(uSunMatrix*vec4(vP,1.)).xyz*.5+.5;
        float light=1.;
        if(all(lessThan(abs(q.xy-.5),vec2(.5)))) {
          float z=q.z-.9*uTexel;
          vec2 h=vec2(.45*uTexel,0.);
          light=.25*(step(z,texture2D(uDepth,q.xy+h).r)+step(z,texture2D(uDepth,q.xy-h).r)
                  +step(z,texture2D(uDepth,q.xy+h.yx).r)+step(z,texture2D(uDepth,q.xy-h.yx).r));
        }
        vec3 refl=reflect(-view,n);
        float facing=max(dot(n,disk),0.);
        float shine=max(dot(refl,disk),0.);
        float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
        vec3 lit=vec3(.68,.74,.82)*(.864+.22*n.y)+light*facing*vec3(.66,.6,.5);
        vec3 result=vC*lit*mix(vec3(1.),vec3(.27,.38,.57),uNight);
        int kind=int(vKind+.5);
        if(kind==8)kind=2;
        if (kind>=1 && kind<=3 || kind==7){
          vec2 uv=vec2(atan(refl.z,refl.x)/(2.*PI)+.5,.5-asin(clamp(refl.y,-1.,1.))/PI);
          vec3 reflected=texture2D(uEnv,uv).rgb;
          reflected*=mix(vec3(.9,.95,1.),vec3(.27,.37,.58),uNight);
          reflected=mix(reflected,dome(refl),smoothstep(.15,.55,refl.y));
          reflected*=mix(.35,1.,smoothstep(-.3,.1,refl.y));
          float gloss=kind==1?.131:kind==3?.68:.39;
          vec3 metallic=kind==1?vec3(.2)+sqrt(vC):vec3(.79,.94,1.);
          result=mix(result,reflected*metallic,min(.93,gloss+.29*rim));
          if(kind==7) result*=1.-.32*smoothstep(1.368,1.5,vCabin.y);
          result+=light*(pow(shine,195.)*.54+pow(shine,1240.)*.81)*(1.-uNight);
        }else if(kind==4)result=vC*(.96+.66*uNight);
        else if(kind==5)result=vC*(.83+.85*uNight);
        else if(kind==6)result=texture2D(uLogos,vUV).rgb*(.84+.19*light-.24*uNight);
        if(uAnime && kind!=6){
          vec3 finishColor=paintSun(vC,light*facing);
          if(kind==1){
            float lightBand=smoothstep(.39,.411,refl.y)-smoothstep(.68,.693,refl.y);
            finishColor+=vec3(.34,.341,.29)*lightBand;
            finishColor+=vec3(.132,.216,.299)*step(.22,rim);
          }
          if(kind==7||kind==3){
            float glossLine=fract(vCabin.x*.58+vCabin.y*.79+vCabin.z*.45);
            vec3 reflected=dome(normalize(vec3(refl.x,max(.064,refl.y),refl.z)));
            finishColor=reflected*vec3(.337,.62,.808)*(.49+.56*smoothstep(.04,.13,refl.y));
            finishColor+=vec3(.34,.45,.51)*(smoothstep(.137,.14,glossLine)-smoothstep(.23,.237,glossLine));
          }
          result=mix(result,finishColor,kind==7?.54:.72)+vec3(.52,.46,.38)*smoothstep(.921,.945,shine)*light;
        }
        gl_FragColor=vec4(aerial(result,meters),1.);
      }`})}function d2(n){return new O0({uniforms:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      varying vec2 coords;
      void main(){
        coords=uv*2.-1.;
        gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coords;
      uniform float uNight;
      void main(){
        vec2 p=abs(coords);
        float r=length(max(p-vec2(.54,.27),0.)*vec2(2.4,1.36));
        float a=1.-smoothstep(.14,1.,r);
        gl_FragColor=vec4(.013,.027,.055,a*(.71-.23*uNight));
      }`})}const W1=[42671,16052711,3492180,15462387,12663624,3689832,2437177,12173771,1404279,16250607,8753287];function u2(){const n=[];for(const[o,d]of Dt.entries()){const s=o===0?[0,3.12]:[0];for(const e of s){const t=Math.floor(d.length/28);for(let i=0;i<t;i++){if(e&&i%3===2)continue;const f=d.offset+i*d.length/t-(e?13.5:0),h=e?i%7===0:o>0&&i%10===2,r=(i*7+o*4+(e?2:0))%W1.length,a=h?1281181:W1[r],l=o===0?Q1:o===1?10.2:9.15;n.push({road:d,lane:e,start:f,color:a,kind:h?2:r===0?1:0,speed:l})}}}return n}function h2(n,o,d=[]){const s=u2(),e=f2(o),t=[];function i(D,I,W,Y=e,s0=!1){const Q=new wt(I,Y,W);return Q.name=D,Q.frustumCulled=!1,Q.instanceMatrix.setUsage(It),s0&&(Q.setColorAt(0,new Gt),Q.instanceColor.setUsage(It)),t.push(Q),n.add(Q),Q}const f=i("街巷 · 远车",I1(!1),d.length+s.length,e,!0),h=i("环路 · 远车",I1(!0),s.length,e,!0),r=[i("通勤 · 轿车",D1(!1),124,e,!0),i("通勤 · 出租",D1(!0),62,e,!0),i("通勤 · 公交",i2(),16,e,!0)],a=Xn(o),l=$n(o),A=r.map((D,I)=>{const{shell:W,panes:Y}=On(D.geometry,I===2);return{exterior:i(D.name+" · 近景",W,12,e,!0),interior:i(D.name+" · 乘员",Yn(ne(),I),12,a,!0),panes:i(D.name+" · 玻璃",Y,12,l)}}),v=i("车轮",l2(),808),k=new oe(1,1).rotateX(-Math.PI/2),p=i("底盘遮蔽",k,1400,d2(o)),C=i("近光灯",k,s.length,new O0({uniforms:o,transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`
      varying vec2 vUv;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float uNight;
      varying vec2 vUv;
      void main(){
        float d=vUv.x, x=abs(vUv.y-.5);
        float beam=exp(-pow(abs((x-.099)/(.039+d*.168)),2.));
        float level=smoothstep(.0,.223,d)*(1.-smoothstep(.19,.94,d));
        gl_FragColor=vec4(.54,.68,.91,level*beam*uNight*.51);
      }`})),c=new y0,b=new y0,g=new et,u=new et,S=new et,y=new Gt,x=new y0,T=new U1(c,12),Z=new N1,U=new et;function z(D,I,W,Y){const s0=c.distanceToSquared(x);if(s0>108**2&&!Z.intersectsSphere(T))return;const Q=D.kind===2,p0=r[D.kind],f0=s0<(Q?74**2:50**2)&&p0.count<p0.instanceMatrix.count;let J=f0?p0:Q?h:f;if(g.makeRotationY(I).setPosition(c),Y<1&&g.scale(b.setScalar(Y)),f0&&D.speed&&s0<(Q?38**2:29**2)&&Z.intersectsSphere(T)){const e0=A[D.kind];e0.interior.count<e0.interior.instanceMatrix.count&&(J=e0.exterior,e0.panes.setMatrixAt(e0.panes.count++,g),e0.interior.setMatrixAt(e0.interior.count,g),e0.interior.setColorAt(e0.interior.count++,y.setRGB(D.start%7,D.kind,D.start%23)))}if(J.setMatrixAt(J.count,g),J.setColorAt(J.count++,y.setHex(D.color,uo)),f0){const e0=Q?.506:.338;for(const X of Q0)for(const t0 of Q0){const K=Q?t0>0?2.93:-3.3:1.427*t0;u.makeRotationZ(-W/e0),u.scale(b.set(e0,e0,e0*X)),u.setPosition(K,e0,X*(Q?1.125:.815)),v.setMatrixAt(v.count++,S.multiplyMatrices(g,u))}}D.speed&&o.uNight.value>.001&&s0<225**2&&(u.makeScale(8,1,Q?9.5:6.6),u.setPosition(Q?9.15:6.23,.025,0),C.setMatrixAt(C.count++,S.multiplyMatrices(g,u))),s0<260**2&&p.count<p.instanceMatrix.count&&(u.makeScale(Q?12.85:5.865,1,Q?3.71:2.79),u.setPosition(0,.011,0),p.setMatrixAt(p.count++,S.multiplyMatrices(g,u)))}return(D,I)=>{x.copy(I.position),I.updateMatrixWorld(),Z.setFromProjectionMatrix(U.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));for(const W of t)W.count=0;for(const W of s){const Y=W.start+D*W.speed,s0=n1(W.road,Y,W.lane,c,b),Q=Math.min(1,Math.min(s0,1-s0)*W.road.length/14);Q>.001&&z(W,Math.atan2(-b.z,b.x),Y,Q)}for(const W of d)c.set(W.x,W.y,W.z),c.distanceToSquared(x)<1200**2&&z(W,W.yaw,0,1);for(const W of t)if(W.visible=W.count>0,!!W.visible)for(const Y of[W.instanceMatrix,W.instanceColor])Y&&(Y.clearUpdateRanges(),Y.addUpdateRange(0,W.count*Y.itemSize),Y.needsUpdate=!0)}}const v2=`attribute vec4 _surface;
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
`,p2=`uniform bool uMirror;
uniform sampler2D uDepth, uPalette, uLand, uWood, uStone, uEnv;
uniform highp sampler2DArray uPanels;
uniform float uTexel;
varying vec3 vWorld, vNorm, vAlbedo;
varying vec4 vSurface;
varying vec2 vUv;
varying vec4 vShadow;
uniform bool uLocal;
uniform mat4 uLocalMatrix;
uniform sampler2D uLocalDepth;
uniform float uLocalStep;

float groundShadow(vec3 world) {
 vec3 p=(uLocalMatrix*vec4(world,1.)).xyz*.5+.5;
 float extent=max(abs(p.x-.5),abs(p.y-.5));
 if(extent>.499)return 1.;
 vec2 uv=p.xy/uLocalStep-.5;
 vec2 f=fract(uv);
 uv=(floor(uv)+.5)*uLocalStep;
 float shadow=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   vec2 q=uv+vec2(float(x),float(y))*uLocalStep;
   float z=p.z-.00031;
   float w=(2.-abs(float(x)-f.x))*(2.-abs(float(y)-f.y));
   shadow+=w*step(texture2D(uLocalDepth,q).r,z);
 }
 return 1.-min(shadow/14.,1.)*(1.-smoothstep(.425,.491,extent));
}
float line(float x,float width){
 float delta=max(fwidth(x),.0001);
 return (1.-smoothstep(width-.5*delta,width+.5*delta,abs(x)))*min(1.,2.*width/delta);
}
vec3 deckFinish(vec3 world){
 vec2 p=world.xz+vec2(374.05,238.13);
 float r=length(p)-58.46;
 float a=atan(p.y,p.x)/(2.*PI);
 float stripe=(r+.07)*6.;
 float along=a*144.+floor(stripe)*.25;
 float grain=texture2D(uWood,vec2(a*128.,r*1.25)).g;
 vec3 tint=mix(vec3(.57,.406,.284),vec3(.886,.70,.50),.43*hash21(floor(vec2(along,stripe)))+.57*grain);
 float joint=max(line((fract(along+.5)-.5)*2.55,.005),line((fract(stripe+.5)-.5)/6.,.0039));
 tint*=1.-.51*joint;
 // Paired stainless inlays and anti-slip grooves at the edges.
 float edge=abs(r);
 if(edge>4.55)tint=vec3(.62,.64,.61)*(.93+.07*grain);
 tint=mix(tint,vec3(.31,.345,.34),line(edge-4.57,.036));
 tint=mix(tint,vec3(.89,.812,.61),line(edge-4.48,.016));
 tint*=1.-.26*smoothstep(4.55,5.4,edge);
 return tint;
}

float occlusion(float incidence) {
 vec3 p=vShadow.xyz*.5+.5;
 if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
 float bias=(1.48-.93*incidence)*uTexel;
 vec2 uv=p.xy/uTexel-.5;
 vec2 f=fract(uv);uv=(floor(uv)+.5)*uTexel;
 float z=p.z-bias;
 if(uAnime && distance(vWorld,cameraPosition)<154.){
   float shadow=0.;
   for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){
     vec2 d=vec2(float(i),float(j));
     vec2 w=max(vec2(0.),2.-abs(d-f));
     shadow+=w.x*w.y*step(z-.15*uTexel,texture2D(uDepth,uv+uTexel*d).r);
   }
   return shadow*.0625;
 }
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
 if(uAnime)lit=mix(paintSun(vec3(1.),0.),paintSun(vec3(1.),incidence),smoothstep(.32,.68,sun));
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
   // A second layer behind the glazing. Slats and recessed ceiling
   // lights shift with the view angle and fade below a pixel per bay.
   float nearGlass=(1.-smoothstep(65.,420.,meters))*mask;
   if(nearGlass>.01 && id!=9 && id!=11) {
     vec2 uv=fract(unitUV);
     vec2 back=uv+vec2(dot(d,vec3(n.z,0.,-n.x)),d.y)*(.22/max(.35,ndv));
     float frame=max(line(uv.x-.029,.026),line(uv.y-.968,.025));
     float inset=smoothstep(.0,.11,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     float louvre=1.-smoothstep(.03,.13,fwidth(unitUV.y));
     float venetian=cos(back.y*134.)*louvre*smoothstep(.54,.82,isLit);
     float led=line(back.y-.79,.012)*smoothstep(.10,.22,back.x)*(1.-smoothstep(.78,.90,back.x));
     vec3 deep=c*(.83+.17*inset+.054*venetian);
     deep+=led*vec3(.32,.31,.26)*step(.44,hash21(cell+2.7));
     c=mix(c,mix(deep,trim*(.63+.42*sun),frame),nearGlass*.74);
   }
   float occupancy=mix(.16,smoothstep(.61,.91,isLit),nearLod);
   vec3 lamps=mix(vec3(.51,.83,1.),vec3(1.,.739,.383),step(.25,hash21(.81*cell)));
   night=(base*vec3(.162,.232,.394)+env*.235)*tone;
   night+=lamps*occupancy*mask*mask*(.61+.49*pane.r);
   if(id==9)c+=vec3(.31,.106,.188)*pow(shine,31.)*sun;
   if(id==9)night=vec3(1.,.116,.495)*(.65+tone*.45+.31*edge);
   if(id==1||id==2||id==3) night+=vec3(.05,.26,.46)*smoothstep(490.,600.,vWorld.y);
   if(id==6 || id==7){
     night+=vec3(.014,.081,.19)+vec3(.01,.2,.38)*smoothstep(403.,500.,vWorld.y);
     if(vWorld.y>437.)night+=vec3(.03,.24,.49)*max(0.,1.-abs(n.y-.64));
   }
   if(id==11)night+=vec3(.4,.19,.04)*tone;
   if((id>=1&&id<=7)&&vWorld.y>350.)night+=vec3(.07,.18,.23)*pow(max(n.y,0.)+.18,2.)+edge*vec3(.08,.12,.18);
   if(id>=10 && vSurface.w>5.)districtWall(id,vSurface.w,vWorld,unitUV,env,lit,edge,meters,occ,c,night);
   if(uAnime){
     // A painted diagonal sky reflection travels across a connected bank
     // of windows, with dimmer panes under each concrete spandrel.
     vec3 pos=vWorld;
     vec3 skyRay=normalize(vec3(r.x,.8*r.y+.24+.00066*pos.y,r.z));
     vec3 skyGlass=dome(skyRay);
     float stripe=fract((pos.x*.71+pos.z*.55+pos.y)*.0081);
     float wash=(smoothstep(.31,.32,stripe)-smoothstep(.455,.465,stripe))+
           .8*(smoothstep(.48,.49,stripe)-smoothstep(.502,.508,stripe));
     float toneCel=.66+.21*smoothstep(.44,.49,tone)+.17*smoothstep(.80,.88,tone);
     float h=smoothstep(8.,210.,pos.y);
     vec3 tintGlass=mix(vec3(.38,.59,.78),vec3(.58,.96,1.),cel(incidence*sun));
     vec3 reflected=skyGlass*tintGlass*(.72+h*.21)+vec3(.044,.106,.154);
     reflected+=vec3(.17,.17,.158)*wash*(.45+.55*sun);
     float glazed=(id==11||id==9||id>=21)?.07:(.27+.27*h)*mask;
     c=mix(c*(.98+.17*h)*vec3(.93,1.039,1.109),reflected*toneCel,glazed);
     if(id==11)c=c*vec3(1.24,1.014,.70)+vec3(.108,.064,.015)*wash;
     c+=vec3(.33,.27,.145)*smoothstep(.92,.94,shine)*sun;
   }
   if(id==0){c*=vec3(.55,.84,1.11);night+=vec3(.004,.135,.274);}
 }else if(vSurface.z>76.){
   c=vec3(.75,.055,.035)*lit;
   night=vec3(1.,.086,.063);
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
   if(id==84 || id==86 || id==83){
      float grain=texture2D(uStone,map*6.).g;
      c*=.922+grain*.16;
      c+=vec3(.079,.062,.049)*edge;
   }
   if(id==81)c=vec3(1.5,1.27,.89);
   night=c*vec3(.94,.82,.72);
 }else{
   if(id==48){
     albedo=texture2D(uLand,.5+vWorld.xz/12000.).rgb;
     vec2 plaza=vWorld.xz-vec2(-374.05,-238.13);
     float influence=1.-smoothstep(102.,180.,length(plaza));
     vec2 p=vWorld.xz*.8;
     vec2 q=fract(p+.5)-.5;
     vec3 tile=vec3(.72,.699,.636)*(.78+.09*hash21(floor(p))+.31*texture2D(uStone,p*.31).r);
     tile*=1.-.28*max(line(q.x,.005),line(q.y,.005));
     albedo=mix(albedo,tile,influence*.85);
   }
   if(vSurface.w>.5){
     albedo=deckFinish(vWorld);
     lit=mix(vec3(.713,.76,.806),vec3(1.18,1.118,1.038),smoothstep(.2,.8,sun));
   }
   if(id==52 && meters<160.){
     vec2 coord=vWorld.xz;
     float aggregate=texture2D(uStone,coord*.31).g;
     float flecks=hash21(floor(coord*86.));
     float wear=texture2D(uStone,coord*.042).r;
     albedo=vec3(.295,.305,.319)*(.66+.44*aggregate+.37*wear);
     albedo+=.087*(flecks-.5)*(1.-smoothstep(4.,23.,meters));
   }
   if(id==53){
     vec2 p=vWorld.xz*vec2(.94,1.88);
     p.x+=.5*floor(p.y);
     vec2 q=fract(p+.5)-.5;
     albedo*=.87+.16*texture2D(uStone,p*.24).r+.08*hash21(floor(p));
     albedo*=1.-.29*max(line(q.x,.004),line(q.y,.008));
   }
   bool leaf=id>=62&&id<=66;
   if(leaf && vWorld.y>8.7) {
     float ring=length(vWorld.xz+vec2(374.05,238.13));
     if(ring>51.9 && ring<65.2)discard;
   }
   if(leaf||id==48||id==44||id==52||id==40){
     float grain=hash21(floor((vWorld.xz+vWorld.y*.86)*(leaf?1.6:.56)));
     albedo*=mix(.93,1.08,grain);
     if(leaf)albedo*=vec3(1.,1.10,.98)*(.93+.13*n.y);
   }
   if(uAnime){
     if(leaf||id==51){
       float t=dot(albedo,vec3(.19,.72,.09))+.12*n.y;
       albedo=mix(vec3(.051,.348,.321),vec3(.211,.676,.446),smoothstep(.27,.32,t));
       albedo=mix(albedo,vec3(.728,.897,.277),smoothstep(.53,.58,t));
     }
     if(id==52)albedo=vec3(.294,.331,.44)*(.94+.084*sun);
     if(id==48)albedo=mix(albedo,albedo*vec3(.74,1.28,1.18)+vec3(.053,.062,.12),.68);
     if(vSurface.w>.5)lit=mix(vec3(.66,.735,.916),vec3(1.31,1.216,1.158),smoothstep(.44,.55,sun));
   }
   c=albedo*lit;
   if(uLocal && vWorld.y<12. && n.y>.5) c*=mix(vec3(.55,.607,.688),vec3(1.),groundShadow(vWorld));
   c+=gloss*(edge*.15+sun*(pow(shine,48.)*.47+pow(shine,275.)*.73));
   night=c*vec3(.185,.28,.432)+vec3(.012,.024,.04);
   if(id==29||id==32||id==28||id==31)night+=albedo*vec3(.11,.21,.32);
   if(id==37||id==54||id==70)night+=albedo*vec3(.87,.63,.32);
   if(abs(vWorld.x+452.)<31.&&abs(vWorld.z+431.)<31.&&vWorld.y>65.){
      if(id==30||id==41)night+=vec3(.42,.04,.22);
      if(id==44||id==33||id==45)night+=vec3(.25,.27,.45);
   }
   if(id==38&&vWorld.y>70.)night+=vec3(.81,.023,.056);
   if(vSurface.w>.5) {
     vec2 pos=vWorld.xz+vec2(374.05,238.13);
     float a=atan(pos.y,-pos.x)*36./PI;
     vec2 lamp=vec2((fract(a+.5)-.5)*4.92,length(pos)-54.);
     night+=vec3(.34,.222,.079)*exp(-.21*dot(lamp,lamp));
     night+=vec3(.24,.17,.072)*smoothstep(3.8,5.35,abs(length(pos)-58.46));
   }
   if(id==52)night+=vec3(.106,.06,.021);
   if((id==32 || id==28 || id==31) && vWorld.y>432. && distance(vWorld.xz,vec2(289.4,157.45))<59.)night+=vec3(.09,.55,.89);
   if(id==58 || id==59){
     vec3 sky=cityReflection(r,vWorld.y)*vec3(.75,.892,1.);
     c=mix(c,sky,.43+.28*edge);
     night=mix(night,sky,.39)+vec3(.35,.21,.08);
   }
   if(id==68||id==74||id==75)c*=.83+.23*hash21(floor(vWorld.xz*3.+uTime*.96));
 }
 c=mix(c,night,uNight)*ao;
 gl_FragColor=vec4(aerial(c,meters),1.);
}
`,be=[["ballglass",6,"247285","43586a",.707,.15],["ST",8,"628695","627987",.72,.123],["STbelt",9,"344b57","5a6d78",.63,.245],["STcap",2,"648795","5f7e8d",.75,.108],["JM",1,"365669","7d898d",.62,.146],["JMside",3,"334f5e","888e91",.51,.18],["SWfront",2,"47738c","607788",.77,.104],["SWside",0,"336180","446780",.71,.11],["opglass",8,"142b42","38454c",.79,.115],["ruby",6,"cc2657","7a5362",.56,.151],["IFC",2,"618ca0","638594",.68,.123],["aurora",0,"c7994a","b08536",.81,.117],["blue",1,"2b5471","436780",.63,.13],["hotel",3,"426077","ddd4bd",.67,.183],["ice",8,"77a0a8","7394a1",.58,.14],["podium",3,"293e4b","a29c94",.55,.21],["office",0,"36526b","576771",.62,.16],["silica",2,"738694","88979a",.65,.14],["smoke",1,"424946","817b72",.52,.181],["grid",3,"405265","9d9f9b",.6,.172],["steelglass",1,"3a5e64","7a8481",.53,.188],["sand",4,"354e5b","c7b69a",.37,.213],["masonry",4,"314452","a79886",.38,.202],["res",5,"445563","c9c8bd",.32,.24],["apartment",5,"2c4858","a1998f",.37,.25],["brick",4,"304953","8f5440",.3,.215],["whitewall",4,"3e5055","deded5",.34,.234],["store",1,"2a4750","8f8b89",.55,.21],["silk",-1,"c6c7c6","c6c7c6",.34,.27],["trim",-1,"bfc5c9","bfc5c9",.56,.25],["rib",-1,"637784","637784",.51,.31],["alloy",-1,"a4b0b5","a4b0b5",.62,.31],["lip",-1,"e2e4e0","e2e4e0",.44,.246],["stainless",-1,"838d91","838d91",.68,.29],["silver",-1,"bfbdb2","bfbdb2",.52,.336],["alum",-1,"d4d0c8","d4d0c8",.47,.39],["seam",-1,"203f50","203f50",.42,.24],["white",-1,"f3f2e9","f3f2e9",.05,.32],["red",-1,"b8202c","b8202c",.22,.317],["brass",-1,"c9954a","c9954a",.71,.28],["roof",-1,"807d7a","807d7a",.024,.65],["steel",-1,"595f63","595f63",.55,.43],["charcoal",-1,"192638","192638",.26,.31],["lite",-1,"c7c4bd","c7c4bd",.13,.59],["concrete",-1,"a5a196","a5a196",.08,.65],["dust",-1,"938b83","938b83",.02,.75],["cap",-1,"827e78","827e78",.18,.59],["clay",-1,"a25e43","a25e43",.03,.72],["land",-1,"615f54","615f54",.005,.76],["wall",-1,"787368","787368",.02,.72],["river",-1,"42534e","42534e",0,.081],["grass",-1,"597a36","597a36",.014,.84],["road",-1,"414448","414448",.04,.57],["walk",-1,"afa597","afa597",.026,.57],["paint",-1,"ded5bd","ded5bd",.07,.52],["kerb",-1,"a8a193","a8a193",.02,.74],["black",-1,"181d22","181d22",.36,.29],["cab",-1,"4aaab8","4aaab8",.36,.246],["smokeCar",-1,"476876","476876",.53,.24],["auto",-1,"153345","153345",.71,.146],["fleet",-1,"d1bb73","d1bb73",.23,.26],["treebark",-1,"4b4032","4b4032",0,.79],["pine",-1,"264521","264521",.02,.72],["leaf",-1,"4d7227","4d7227",.025,.57],["plant",-1,"315b28","315b28",.01,.62],["summer",-1,"668234","668234",.025,.56],["willow",-1,"577836","577836",.015,.63],["stone",-1,"dbdcd6","dbdcd6",.15,.45],["foam",-1,"c5d7d5","c5d7d5",0,.5],["navy",-1,"152f47","152f47",.28,.27],["signal",-1,"ef5420","ef5420",.17,.32],["wood",-1,"926840","926840",.06,.58],["deck",-1,"bc9872","bc9872",.08,.51],["shade",-1,"496068","496068",0,.5],["spray",-1,"aabdbe","aabdbe",0,.5],["swell",-1,"899b9d","899b9d",0,.5],["sole",-1,"303743","303743",0,.5],["胡桃木",-1,"824427","824427",.05,.238],["暖白石",-1,"e8dfce","e8dfce",.039,.205],["黑钛",-1,"27272a","27272a",.711,.275],["拉丝黄铜",-1,"cf9758","cf9758",.8,.22],["香槟色",-1,"f1d59d","f1d59d",.13,.35],["窗纱",-1,"ded3c1","ded3c1",0,.69],["绒毯",-1,"b4aa9d","b4aa9d",0,.85],["蜜蜡皮革",-1,"ae5930","ae5930",0,.32],["滚边",-1,"e3b382","e3b382",0,.42],["软包",-1,"e2d5b8","e2d5b8",0,.84],["茶杯",-1,"f4f3e7","f4f3e7",0,.106],["美式",-1,"442113","442113",0,.084],["湖蓝",-1,"216272","216272",.18,.215],["宣纸",-1,"ece9df","ece9df",0,.47],["书封",-1,"c24d29","c24d29",0,.49]],tt=n=>({value:n}),yt=matchMedia("(pointer:coarse)").matches||innerWidth<780;function x2(){const n=new Uint8Array(be.length*8);be.forEach(([,d,,s,e,t],i)=>{n.set([Math.max(0,d),e*255,t*255,255],4*i),n.set([0,2,4].map(f=>parseInt(s.slice(f,f+2),16)),4*(i+be.length))});const o=new t1(n,be.length,2);return o.needsUpdate=!0,o}function J1(n){const o=document.createElement("canvas");o.width=n.width,o.height=n.height;const d=o.getContext("2d",{willReadFrequently:!0});return d.drawImage(n,0,0),n.close(),{cv:o,ctx:d}}function m2(n){const{cv:o,ctx:d}=J1(n),s=o.width,e=new Uint16Array(s*s);for(let t=0;t<s;t+=128){const i=d.getImageData(0,t,s,128).data;for(let f=0;f<i.length;f+=4)e[t*s+f/4]=i[f]*256+i[f+1]}return o.width=o.height=1,(t,i)=>e[Math.floor(i+s/2)*s+Math.floor(t+s/2)]*.1}function g2(n){const{cv:o,ctx:d}=J1(n),s=o.width/5,e=o.height/2,t=new Uint8Array(s*e*4*10);for(let f=0;f<10;f++)t.set(d.getImageData(f%5*s,Math.floor(f/5)*e,s,e).data,f*s*e*4);o.width=o.height=1;const i=new go(t,s,e,10);return i.wrapS=i.wrapT=Ae,i.generateMipmaps=!0,i.magFilter=R1,i.minFilter=B1,i.anisotropy=4,i.needsUpdate=!0,i}async function M2(n,o,d=!1){const s=new ho({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=new Pe,t=new q1(45,1,1.25,24e3);s.setClearColor(12440806);const i=new bo().setMeshoptDecoder(wo);let f=0;async function h(l0){const x0=l0==="towers.glb"||l0==="env.webp"?"?v=north21":"",u0=await fetch("./world/"+l0+x0);if(!u0.ok)throw Error(l0+" "+u0.status);const h0=await u0.arrayBuffer();return f+=h0.byteLength,o(Math.min(.91,f/202e5)),h0}async function r(l0){const x0={colorSpaceConversion:"none"};if(l0==="summer.webp"&&(yt||s.capabilities.maxTextureSize<7680)){const u0=Math.min(3840,s.capabilities.maxTextureSize);Object.assign(x0,{resizeWidth:u0,resizeHeight:Math.round(u0*1200/7680),resizeQuality:"high"})}return createImageBitmap(new Blob([await h(l0)],{type:l0.endsWith("png")?"image/png":"image/webp"}),x0)}async function a(l0){const x0=new xo(await r(l0+".webp"));return x0.flipY=!1,x0.wrapS=Ae,x0.wrapT=l0==="sky"||l0==="env"||l0==="summer"?mo:Ae,x0.needsUpdate=!0,x0}const[l,A,v,k,p,C,c,b,g,u,S,...y]=await Promise.all([...["sky","summer","land","wood","stone","env"].map(a),r("panels.webp").then(g2),r("height.png").then(m2),h("leaves.bin"),h("lamps.bin"),h("portraits.bin"),...["towers","downtown","horizon","embankment","lounge","river"].map(async l0=>(await i.parseAsync(await h(l0+".glb"),"")).scene)]),x=Math.min(s.capabilities.maxTextureSize,yt?2048:4096),T=new De(x,x,Ie),Z=new te(x,x,{depthTexture:T}),U=new Te(-1300,1300,1300,-1300,1,4400),z=new y0(-80,134,-70);U.position.copy(z).addScaledVector(new y0(-.6392,.7042,.3077),2200),U.lookAt(z),U.updateMatrixWorld();const D=new et().multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),I={uHeight:tt(900),uSky:tt(l),uAnime:tt(!1),uSummerSky:tt(A),uLand:tt(v),uWood:tt(k),uStone:tt(p),uEnv:tt(C),uPalette:tt(x2()),uPanels:tt(c),uNight:tt(0),uTime:tt(0),uMirror:tt(!1),uDepth:tt(T),uSunMatrix:tt(D),uTexel:tt(1/x)},W=new O0({uniforms:I,vertexShader:v2,fragmentShader:Nt+Lo+p2,side:J0,vertexColors:!0}),Y={};y.forEach((l0,x0)=>{l0.traverse(u0=>{if(u0.isMesh){if(!u0.geometry.getAttribute("_surface"))throw Error("Material table missing");u0.material.dispose(),u0.material=W,Y[u0.name]=u0}}),x0!==y.length-1&&e.add(l0)}),Wo(Y),Y.Lounge.visible=!1,e.add(Rn(Y));const s0=a2(Y.Roads),Q=an(e,I,Y),p0=new E1({side:J0});e.overrideMaterial=p0,s.setRenderTarget(Z),s.render(e,U),s.setRenderTarget(null),e.overrideMaterial=null,p0.dispose();const f0=new vo(15070207,14271920,1.97),J=new po(16773599,2.05);J.position.set(-.6392,.7042,.3077);const e0=new ee;e.add(f0,J,e0);const X=h2(e0,I,s0),t0=Tn(e,I,S,d?3072:yt?1024:2048),K=[],_=Vn(e0,I,K),R=Gn(d?3072:yt?1024:2048,I,e0),P=_n(e,Y,I),m=qn(e,I);Ln(e,I),rn(e,I,g,Y,K),Fn(e,I,u);const M=Uo(e,I),L=Un(e,I),N=Io(e),B=Co(s,yt,d,e,I),q=matchMedia("(prefers-reduced-motion: reduce)");let w=1,j=!0,F=!1;function V(){const l0=n.clientWidth||innerWidth,x0=n.clientHeight||innerHeight,h0=d?1:Math.min(devicePixelRatio,Math.sqrt((yt?112e4:285e4)/(l0*x0)),yt?2:1.65)*w,C0=Math.max(2,Math.round(l0*h0)),W0=Math.max(2,Math.round(x0*h0));s.setSize(C0,W0,!1),I.uHeight.value=W0,t.aspect=l0/x0,t.updateProjectionMatrix(),L.resize(Math.ceil(C0*.52),Math.ceil(W0*.52)),j=!0}V();const c0=new et;let o0=-100,G=0,H=0;const E=X1()[0],r0=new Lt;function m0(l0,x0){const u0=q.matches?0:x0;if(l0==="people")return ko(u0);if(l0==="ferry")return Y1(r0,E,u0,0),{target:r0.position.clone().setY(5.31)};if(l0==="taxi"){const h0=dt.clamp(u0-4,0,2);return n2(Math.min(u0,4)+h0-.25*h0*h0)}return null}let d0;function v0(l0,x0=!1,u0=l0){const h0=q.matches&&!d?0:u0;I.uTime.value=h0;const C0=I.uAnime.value,W0=F&&!C0?1:0,L0=I.uNight.value;I.uNight.value=q.matches||d||C0?W0:dt.clamp(W0,L0-1.45*(l0-H),L0+1.45*(l0-H)),H=l0,f0.intensity=1.97-1.47*I.uNight.value,J.intensity=2.05-1.73*I.uNight.value,Q(h0,t),t0(h0,t,s),X(h0,t),_(h0,t),R(s,t),e0.parent!==e&&e.add(e0),P(h0),m(h0),N(C0,h0,t),M();const _0=t.userData.inside;Y.Lounge.visible=!!_0,t.updateMatrixWorld();const M0=!t.matrixWorld.equals(c0)||G!==t.fov;if(x0||j||M0||l0-o0>(yt?.38:.18)||L0!==W0){const F0=["Lounge","Trunks","Groves","Green","Outer","Outline","Roads"];for(const G0 of F0)Y[G0].visible=!1;e0.visible=!1,L.reflect(s,t),e0.visible=!0;for(const G0 of F0)Y[G0].visible=!0;Y.Lounge.visible=!!_0,o0=l0,j=!1}C0||t.userData.focus?d0=B.draw(t):(B.release(),s.render(e,t)),c0.copy(t.matrixWorld),G=t.fov}if(o(.955),await s.compileAsync(e,t),s.getContext().isContextLost())throw Error("WebGL context lost");return{camera:t,resize:V,heightAt:b,draw:v0,track:m0,setAnime(l0){I.uAnime.value!==l0&&(I.uAnime.value=l0,j=!0,l0||B.release())},setNight(l0){F=l0},setScale(l0){l0!==w&&(w=l0,V())},stats:()=>({...I.uAnime.value||t.userData.focus?d0:s.info.render,width:n.width,height:n.height,scale:w})}}export{M2 as createView};
