import{ac as He,B as G0,ad as y0,V as rt,ae as C0,E as K0,Y as $e,af as qe,ag as Ke,ah as Qe,U as we,x as q0,I as Q0,ai as ie,O as fe,h as u0,C as ve,X as le,g as N0,K as Je,aj as et,ak as Vt,al as Pe,am as tt,an as ot,ao as Ot,ap as Yt,aq as St,ar as be,i as Xt,c as ye,as as At,at as Xe,au as Ct,av as it,aw as nt,ax as Zt,ay as Ht,W as jt,R as We,m as Dt,p as Tt,az as $t,w as ke,aA as Kt,S as Qt,Q as Jt,aB as Pt,ab as e1,aC as t1,e as o1,aD as n1,aE as s1,D as a1,a3 as c1,s as r1,aF as i1}from"./three-yyoCr1f8.js";import{m as l1,G as f1,M as d1}from"./gltf-Cf85zPBL.js";import"./index-iKijiJd9.js";const u1=[[-930,11,111,6.97,1.021,0],[-751,-238,-58,4.35,1.17,1],[-1055,367,86,5.01,1.01,1],[-944,675,-127,6.1,1.1,0],[-617,850,33,5.14,1.33,1],[-342,1048,-157,5.07,1.04,0],[25,1177,18,5.59,1.485,1],[312,1244,-167,8.24,1.18,0],[691,1131,1,4.47,1.34,1],[830,1389,-173,5.15,1.248,1],[1099,1132,3,6.03,1.15,0],[-376,-643,-47,6.31,1.16,0],[-648,-442,129,5.427,1.568,1],[-74,-1039,-45,5.47,1.33,1]],v1=[[[-344.27,271.07],[-344.75,280.16],[-342.38,291.07],[-326.33,327.32],[-315.97,348.35],[-303.5,368.74],[-283.37,396.27],[-273.92,407.02],[-269.74,411.78],[-255.28,427.28],[-235.43,446.42],[-218.46,461.44],[-214.73,464.74],[-184.18,489.67],[-146.56,515.82],[-132.04,525.88],[-118.46,536.88],[-87.6,560.57],[-76.76,568.89],[-44.51,593.41],[44.91,662.28],[58.37,672.51]],[[-395.74,268.2],[-400.35,267.57],[-412.63,269.26],[-424.46,276.89],[-465.62,305.44],[-499.01,328.61],[-507.99,334.75],[-518.24,343.73],[-590.58,404.35],[-597.63,409.7]],[[-138.72,535.08],[-152.71,524.91],[-189.93,497.9],[-229.2,465.89],[-256.08,441.42],[-272.47,424.66],[-288.01,408.33],[-303.22,387.43],[-315.56,368.91],[-329,344.02],[-351.04,296.9],[-361.35,282.07]],[[-604.34,400.16],[-598.25,394.86],[-543.46,350.86],[-524.61,335.71],[-513.85,326.85],[-504.98,321.34],[-494.59,314.62],[-452.32,287.34],[-428.29,271.73],[-420.12,266.53],[-410.57,259.11],[-400.41,249.81]],[[-358.74,49.02],[-358.43,105.01],[-359.96,172.74],[-360.03,175.67],[-360.44,194.21],[-359.38,204.73],[-356,213.28],[-351.27,223.03],[-350.17,226.59]],[[-369.02,169.34],[-368.96,153.91],[-369.02,78.26],[-368.58,48.69]]],st={boats:u1,roads:v1},h1=`varying vec2 vUv;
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
`;function x1(o,n,l,a,t){const e=new He,c=new G0;c.setAttribute("position",new y0([-1,-1,0,3,-1,0,-1,3,0],3));let u;const s={src:{value:null},zBuffer:{value:null},stepUV:{value:new rt},stroke:{value:1},range:{value:new rt}},f=new C0({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5; gl_Position=vec4(position,1.);}",fragmentShader:h1}),r=new K0(c,f);r.frustumCulled=!1,e.add(r);const d=new $e(-1,1,1,-1,0,1),p=new Set;a.traverse(x=>{const i=x.material;if(!i||!(i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isMeshLambertMaterial)||p.has(i))return;p.add(i);const m=i.onBeforeCompile;i.onBeforeCompile=function(M,v){m.call(this,M,v),M.uniforms.uAnime=t.uAnime,M.uniforms.uMirror=t.uMirror,M.fragmentShader=`uniform bool uAnime,uMirror;
`+M.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
if(uAnime&&!uMirror)gl_FragColor=sRGBTransferOETF(gl_FragColor);`)}});function h(){u?.dispose(),u=null,s.src.value=s.zBuffer.value=null}function g(x){const i=o.domElement.width,m=o.domElement.height;u||(u=new qe(i,m,{samples:l||n?0:4,depthTexture:new Ke(i,m,Qe)}),s.src.value=u.texture,s.zBuffer.value=u.depthTexture),u.setSize(i,m),s.range.value.set(x.near,x.far),s.stepUV.value.set(1/i,1/m),s.stroke.value=Math.max(.83,Math.min(i,m)/870),o.setRenderTarget(u),o.render(a,x);const M={...o.info.render};return o.setRenderTarget(null),o.render(e,d),M}return{draw:g,release:h}}const{sin:S0,cos:B0,PI:ae,hypot:lt}=Math,ft=2*ae,Be=-374.05,Ee=-238.13,Se=10.607,Y0=(o,n,l)=>le.smoothstep(o,n,l);function p1(){const o=[],n=[],l=[];for(let t=0;t<=8;t++){const e=t/8,c=.373*Math.pow(S0(ae*e**1.52),.61);for(let u=0;u<=4;u++){const s=u*.5-1,f=Math.abs(s),r=.093*(1-f)*e**8;o.push(c*s,.138*f*f+.089*(e-.39)**2+.13*s*(e-.49),e-.52-r),n.push(s,e);const d=t*5+u;t*u&&l.push(d-6,d-1,d,d-6,d,d-5)}}const a=new G0;return a.setAttribute("position",new y0(o,3)),a.setAttribute("uv",new y0(n,2)),a.setIndex(l),a.computeVertexNormals(),a}function m1(o){const n=p1(),l=new C0({side:q0,vertexShader:`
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
      }`}),a=new Q0(n,l,1200);a.instanceMatrix.setUsage(ie),a.name="环廊 · 落英",a.frustumCulled=!1,a.count=0,o.add(a);let t=74747;function e(){return t=1664525*t+1013904223>>>0,t/4294967296}const c=[[1,.34,.53],[1,.51,.645],[1,.664,.644],[1,.192,.417],[1,.68,.778]],u=[];function s(h,g,x,i,m,M,v){u.push({a:h,r:g,base:x,length:i,birth:m,period:M,spin:v,phase:ft*e(),speed:.48+.65*e(),c:new ve(...c[Math.floor(c.length*e())])})}for(let h=0;h<760;h++){const g=ft*e();s(g,58.45+9.5*(e()-.5),Se,.042+.053*e(),-12*e(),6+5*e(),e())}for(let h=0;h<190;h++)s(.43+.87*e(),88+11*e(),4.12,.055+.046*e(),-11*e(),6+5*e(),e());for(const h of[.66,-2.34])for(let g=0;g<35;g++)s(h+.02+.22*e(),58.45+6*(e()-.5),Se,.061+.029*e(),-8*e(),7+4*e(),e());const f=new fe,r=new u0,d=new u0,p=(h,g,x,i,m,M,v,b,k)=>{const y=lt(h-r.x,g-r.y,x-r.z);if(y>42||y<.75)return;const w=(h-r.x)*d.x+(g-r.y)*d.y+(x-r.z)*d.z;if(w<.5)return;const D=1-Y0(Math.abs(g-i-1.57),.15,.39);m*=Y0(w,.52,1.75)*(1-Y0(y,24,42))*(1-.84*D*(1-Y0(y,2,8))),!(m<.009)&&(f.position.set(h,g,x),f.scale.setScalar(m),f.rotation.set(v,b,k,"YXZ"),f.updateMatrix(),a.setMatrixAt(a.count,f.matrix),a.setColorAt(a.count++,M))};return(h,g)=>{r.copy(g.position),d.set(0,0,-1).applyQuaternion(g.quaternion);const x=lt(r.x-Be,r.z-Ee);if(a.visible=x<140&&x>16&&r.y<58,!!a.visible){a.count=0;for(const i of u){const m=h-i.birth,M=m/i.period-Math.floor(m/i.period),v=M*i.period,b=i.phase+v*(1.52+.74*i.spin),k=i.a+(.79*v+.68*S0(b*.7)+.335*B0(b*1.36))/i.r,y=i.r+1.09*S0(b*.78)+.37*B0(b*1.53)+.77*S0(h*1.19+i.a*6),w=Be+y*B0(k),D=Ee-y*S0(k);if(Math.abs(w-r.x)>42||Math.abs(D-r.z)>42)continue;const W=.118+(1-M)*(3.61+i.spin+.31*S0(b)+.29*B0(b*.62))+S0(ae*M)*.37*B0(h*1.19+i.a*6),L=i.length*1.15*Y0(M,0,.087)*(1-Y0(M,.958,1));p(w,i.base+W,D,i.base,L,i.c,.7+1.09*B0(b),b*.84+i.phase,i.phase+v*(2.38+i.speed)+.39*S0(b*1.97))}for(const i of[.66,-2.34])for(let m=0;m<4;m++){const M=(h+14.1-m*1.21)%12-2;if(Math.abs(M)>=1.93)continue;const v=m%2===0?1:-1,b=i+(2.04+.86*m+.54*M+.15*S0(3*M+m))/58.45,k=58.45+v*(.89-1.02*M+.19*S0(3.4*M+m)),y=(v>0?2.08:.98)-.173*M+.123*S0(3.81*M+m);p(Be+k*B0(b),Se+y,Ee-k*S0(b),Se,.109*(1-Y0(Math.abs(M),1.35,1.93)),u[m*7].c,1.16+.54*B0(3.63*M+m),-i+.56*S0(1.86*M),M*3.27+m)}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}}}function g1(){const o=[],n=[],l=[1,.985,.926],a=[1,1,1],t=[.785,.862,.929],e=[.616,.715,.82],c=[.12,.174,.265],u=[1,.592,.118];function s(p,...h){for(let g=2;g<h.length;g++)for(const x of[h[0],h[g-1],h[g]])o.push(...x),n.push(...p)}const f=[[-.258,.018,.021],[-.158,.047,.009],[-.032,.082,0],[.084,.074,.005],[.148,.047,.028],[.217,.055,.048],[.26,.036,.045],[.278,.018,.041],[.345,.004,.027]];function r(p,h){const[g,x,i]=f[p];return[g,i+x*S0(ae*h/4),x*B0(ae*h/4)]}for(let p=1;p<f.length;p++)for(let h=0;h<8;h++){const g=p>6?u:h>=4||p<4?t:l;s(g,r(p-1,h),r(p,h),r(p,h+1),r(p-1,h+1))}for(const p of[-1,1]){let g=function(x,i){const[m,M,v,b]=h[x];return[M+(v-M)*i,b+.024*S0(ae*i)*(1-x/6),p*m]};s(c,[.218,.064,.054*p],[.234,.052,.055*p],[.218,.046,.055*p],[.211,.054,.054*p]),s(t,[-.123,.013,0],[-.257,.024,.096*p],[-.344,.033,.09*p],[-.313,.03,0]),s(l,[-.135,.014,0],[-.287,.035,.071*p],[-.326,.032,0]);const h=[[.046,.098,-.15,.023],[.235,.145,-.102,.046],[.354,.136,-.061,.061],[.473,.079,-.113,.053],[.593,-.013,-.166,.04],[.689,-.133,-.205,.018],[.757,-.243,-.252,.018]];for(let x=1;x<h.length;x++){s(x>5?c:a,g(x-1,0),g(x,0),g(x,.39),g(x-1,.39)),s(x>4?c:x>3?e:t,g(x-1,.39),g(x,.39),g(x,1),g(x-1,1));const i=g(x-1,.83),m=g(x,.9);s(x>3?c:l,i,m,[m[0]-.075,m[1]-.007,m[2]-.016*p])}s(l,g(4,.2),g(5,.25),g(4,.38))}const d=new G0;return d.setAttribute("position",new y0(o,3)),d.setAttribute("color",new y0(n,3)),d}function y1(o){const n={value:0},l=new C0({side:q0,uniforms:{clock:n},vertexColors:!0,vertexShader:`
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
      void main(){gl_FragColor=vec4(shade,1.);}`}),a=[[-1307,46,75,108,120,-.083,3],[-1076,12.7,-54,112,107,.102,4],[-771,195,-1491,125,133,-.084,4]],t=new Q0(g1(),l,a.reduce((c,u)=>c+u[6],0));t.name="江风 · 白鸥",t.frustumCulled=!1,t.instanceMatrix.setUsage(ie),o.add(t);const e=new fe;return(c,u)=>{n.value=c;let s=0,f=!1;for(const[r,d,p,h,g,x,i]of a)for(let m=0;m<i;m++){const M=x*(c-m*.386)+(d>100?ae/2:0),v=m%2===1?m*2.02:-m*1.16,b=(h+v)*B0(M),k=(g+v)*S0(M);e.position.set(r+b,d+1.31*S0(M*3.4+s)+.61*m+.79*B0(c*.91+m)+.056*S0(c*14+s),p+k);const y=e.position.distanceTo(u.position);f||=y<550,e.rotation.set(-1.14*x+.106*S0(M*5+m),Math.atan2(-x*b,-x*k),.041*B0(c+m),"YXZ"),e.scale.setScalar((1.115+.15*S0(m*2.72))*Y0(y,1.5,6)*(1-Y0(y,320,550))),e.updateMatrix(),t.setMatrixAt(s++,e.matrix)}t.visible=f,t.instanceMatrix.needsUpdate=!0}}function w1(o){const n=new we;n.name="盛夏 · 风与花",n.visible=!1,o.add(n);const l=m1(n),a=y1(n);return(t,e,c)=>{n.visible=!!t&&!c.userData.inside,n.visible&&(l(e,c),a(e,c))}}function b1(o){const n=new u0;for(const[l,a]of Object.entries(o)){const t=/^Sign(1[4-9])$/.test(l);if(!t&&!["CBD","City","Outer","Outline"].includes(l))continue;const{position:e,_surface:c}=a.geometry.attributes;if(t){for(let f=0;f<e.count;f++)c.setZ(f,77);continue}a.updateWorldMatrix(!0,!1);const u=a.geometry.index.array,s=new Float32Array(e.count);for(let f=0;f<e.count;f++){const r=c.getX(f);r<10||r>27||(s[f]=n.fromBufferAttribute(e,f).applyMatrix4(a.matrixWorld).y)}for(let f=0;f<u.length;f+=3){const r=u[f],d=u[f+1],p=u[f+2],h=Math.max(s[r],s[d],s[p]);if(h<6)continue;const g=Math.min(255,Math.round(h));for(let x=f;x<f+3;x++){const i=u[x];c.setW(i,Math.max(g,c.getW(i)))}}c.needsUpdate=!0}}const M1=`float joint(float x, float size) {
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
`,Ae=[1,.555,.225],Ce=[1,.828,.597],dt=[.53,.78,1];function z1(o,n){const l=[],a=[];for(const[s,f]of[[.153,0],[.104,1],[.35,2]])for(const[r,d]of[[-1,0],[0,1],[1,0],[0,-1]])l.push(r*s,f,d*s);for(let s=0;s<4;s++){const f=(s+1)%4;for(const r of[0,4])a.push(s+r,f+r,s+r+4,s+r+4,f+r,f+r+4)}a.push(8,9,10,8,10,11);const t=new G0;t.setAttribute("position",new y0(l,3)),t.setIndex(a);const e=new C0({uniforms:n,vertexShader:`uniform float uNight;
      varying vec3 tint;
      void main(){
        vec3 base=instanceMatrix[3].xyz;
        vec3 p=base+position;
        float rise=instanceMatrix[1].y;
        if(position.y>0.)p.y=base.y+rise+(position.y>1.? .14:-.12);
        tint=position.y>1.?instanceColor*(.32+.68*uNight):vec3(.17,.197,.235);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.);}`}),c=new Q0(t,e,o.length),u=new N0;return o.forEach(([s,f,r,d,p],h)=>{c.setMatrixAt(h,u.makeScale(1,f-d,1).setPosition(s,d,r)),c.setColorAt(h,new ve(...p))}),c.frustumCulled=!1,c}function ut(o,n,l){if(!o)return;o.updateWorldMatrix(!0,!1);const{position:a,normal:t,_surface:e}=o.geometry.attributes,c=o.geometry.index.array,u=Array.from({length:3},()=>new u0);for(let s=0;s<c.length;s+=3){if(e.getX(c[s])!==n)continue;let f=0;for(let x=0;x<3;x++){const i=u[f].fromBufferAttribute(a,c[s+x]).applyMatrix4(o.matrixWorld);Math.abs(i.y-(n===49?4.09:4.288))<.03&&f++}if(f!==2)continue;const[r,d]=u,p=r.distanceTo(d);if(p<2||p>290||Math.abs(r.x)>2200||Math.abs(r.z)>1900)continue;let h=(d.z-r.z)/p,g=(r.x-d.x)/p;h*t.getX(c[s])+g*t.getZ(c[s])<0&&(h=-h,g=-g),l(r,d,p,h,g)}}function k1(o,n){const l=new we;l.name="浦江 · 岸灯与街灯",o.add(l);for(const b of o.children){if(!b.isPoints)continue;const k=b.geometry.attributes.kind;k?.count>4&&k.getX(k.count-1)===2&&k.getX(0)===0&&b.geometry.setDrawRange(k.count-4,4)}const a=[],t=[],e=[],c=[],u=[],s=[],f=[];function r(b,k,y,w,D,W){a.push(b,k,y),t.push(w[0]*W,w[1]*W,w[2]*W,D)}function d(b,k,y,w,D,W,L,C,j,N,U=!1){const Y=e.length/3;for(const c0 of[-1,1])for(const o0 of[-1,1])e.push(b+c0*w+o0*W,k+o0*L,y+c0*D+o0*C),c.push(j[0]*N,j[1]*N,j[2]*N),u.push(c0+(U?4:0),o0);s.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}function p(b,k,y,w,D,W,L){f.push([b,k,y,w,D]),r(b,k,y,D,L,W)}const h=new Map;ut(o.getObjectByName("Roads"),55,(b,k,y)=>{const w=Math.max(1,Math.round(y/32));for(let D=0;D<w;D++){const W=(D+.5)/w,L=b.x+(k.x-b.x)*W,C=b.z+(k.z-b.z)*W,j=Math.round(L/12)+512*Math.round(C/12);if(Math.hypot(L+374.05,C+238.13)<113)continue;let N=!1;for(let Y=-512;Y<=512;Y+=512)for(let c0=-1;c0<=1;c0++){const o0=h.get(j+Y+c0);o0&&(L-o0[0])**2+(C-o0[1])**2<144&&(N=!0)}if(N||h.has(j))continue;h.set(j,[L,C]);const U=j%7===0?dt:j%3===0?Ae:Ce;p(L,11.82,C,4.23,U,.75+.18*Math.sin(j),10),d(L,4.118,C,10,0,0,0,10,U,.148)}}),ut(o.getObjectByName("Terrain"),49,(b,k,y,w,D)=>{const W=Math.max(1,Math.round(y/21)),L=k.x-b.x,C=k.z-b.z,j=b.x<-930||b.z<-930,N=j?Ae:Ce;d((b.x+k.x)/2-.73*w,3.94,(b.z+k.z)/2-.73*D,L*.5,C*.5,0,.86,0,N,.88,!0);for(let U=0;U<W;U++){const Y=(U+.5)/W,c0=b.x+L*Y,o0=b.z+C*Y,i0=Math.sin(c0*.019+o0*.027)>.62&&!j?dt:Ae,d0=.95+.13*Math.sin(1.618*c0+o0);p(c0+3.5*w,9.45,o0+3.5*D,3.97,N,d0,12),d(c0+5*w,4.018,o0+5*D,6.4*D,-6.4*w,5*w,0,5*D,N,.24*d0);for(const v0 of[-1,1]){const J=c0+L*v0*.25/W-.72*w,K=o0+C*v0*.25/W-.72*D;d(J,2.68,K,5*D,-5*w,0,2.06,0,i0,.51*d0),r(J,3.72,K,i0,5.1,.69*d0)}}});const g=new N0;o.getObjectByName("陆家嘴环路 · 城市家具")?.traverse(b=>{if(!(!b.isInstancedMesh||b.material.emissive?.getHex()!==16766100))for(let k=0;k<b.count;k++){b.getMatrixAt(k,g);const[y,w,D]=g.elements.slice(12,15);if(w<12)continue;const W=w>13;if(r(y,w-.045,D,Ce,W?3.8:12,W?.56:1.14),W){const L=(y+374.05)/52.61,C=(D+238.13)/52.61;d(y+3.6*L,10.614,D+3.6*C,4*C,-4*L,3.25*L,0,3.25*C,Ae,.126)}else d(y,4.118,D,11,0,0,0,11,Ce,.205)}});const x={uniforms:n,transparent:!0,blending:et,depthWrite:!1},i=new G0;i.setAttribute("position",new y0(a,3)),i.setAttribute("light",new y0(t,4));const m=new Je(i,new C0({...x,vertexShader:`attribute vec4 light;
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
      }`})),M=new G0;M.setAttribute("position",new y0(e,3)),M.setAttribute("color",new y0(c,3)),M.setAttribute("uv",new y0(u,2)),M.setIndex(s);const v=new K0(M,new C0({...x,side:q0,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`uniform float uNight;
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
      }`}));return l.add(z1(f,n),v,m),(b,k)=>{l.visible=n.uNight.value>.001}}const S1=[[-620.98,59.19],[-619.96,53.6],[-618.68,50.28],[-614.21,50.14],[-611.95,40.61],[-608.61,34.18],[-605.13,29.18],[-607.44,27.65],[-582.91,-21.68],[-431.24,54.5],[-384.96,59.06],[-386.59,146.93],[-406.16,160.61],[-423.4,172.64],[-472.9,147.84],[-563.6,102.45],[-554.38,85.51],[-557.53,80.47],[-563.51,84.32],[-576.19,87.97],[-591.45,85.97],[-602.07,83.6],[-614.59,75.97],[-619.96,68.09]],A1=[[-131.08,264.83],[-122.65,258.73],[-110.42,255.12],[-97.31,256.04],[-86.43,260.28],[-78.27,266.99],[-71.84,276.41],[-69.44,288.26],[-82.05,293.17],[-95.26,294.2],[-107.27,291.14],[-117.26,284.32],[-124.69,275.77]],C1=[[-325.65,79.74],[-324.38,46.68],[-302.75,39.89],[-286.3,40.88],[-279.92,57.37],[-280.5,75.96],[-298.57,89.93],[-317.99,89.41]],j1=[[-437.94,-71.78],[-437.5,-78.88],[-436.22,-85.65],[-435.09,-89.82],[-433.34,-95.64],[-430.79,-101.79],[-426.95,-106.11],[-421.84,-107.38],[-411.62,-105.09],[-401.22,-102.02],[-392.45,-97.97],[-389.39,-93.14],[-389.64,-88.3],[-391.18,-79.92],[-392.97,-71.53],[-395.52,-64.66],[-399.36,-59.06],[-405.06,-56.49],[-413.49,-58.02],[-417.36,-59.1],[-424.47,-61.07],[-432.4,-64.38],[-436.23,-66.93]],D1=[[-239.32,113.07],[-227.75,103.19],[-206.13,92.35],[-191.26,97.66],[-179.24,126.56],[-198.52,144.34],[-214.99,151.34],[-226,144.78],[-235.48,126.89]],T1=[[-427.23,-239.99],[-394.78,-275.85],[-360.83,-245.42],[-393.27,-209.56]],P1=[[-298.57,89.93],[-280.5,75.96],[-279.92,57.37],[-286.3,40.88],[-276.46,41.48],[-273.73,-14.49],[-263.06,-21.65],[-202.18,-20.16],[-181.14,-32],[-135.77,-60.08],[-104.16,-28.54],[-111.6,-21.74],[-108.03,-14.03],[-120.98,3.79],[-106.7,46.97],[-105.14,51.67],[-103.16,57.38],[-97.67,73.19],[-102.01,79.8],[-119.52,85.86],[-124.06,87.58],[-128.66,89.09],[-136.29,92.07],[-134.13,96.52],[-157.03,107.4],[-165.81,86.67],[-191.26,97.66],[-206.13,92.35],[-227.75,103.19],[-239.32,113.07],[-242.94,107.66],[-248.35,103.15],[-256.54,97.69],[-264.59,93.95],[-273.96,91.75]];function W1({beam:o,band:n,face:l,point:a,rise:t,finish:e}){const c=q=>e(q,0,"window"),u=e(10794172),s=e(1649977),f=e(1320235,200727,!0),r=e(13952234,8628923),d=e(15333375,10936062),p=e(15919051,16758878),h=e(15000796),g=e(16579315,16773595),x=e(15082276,15800340),i=e(13156520),m=e(12090711,5579793),M=e(7438987),v=340.1/87,b=(q,_,T)=>a(0,q,T,_),k=(q,_,T)=>q.clone().lerp(_,T),y=(q,_,T,V)=>o(q,_,T,V,V),w=(q,_,T,V,r0)=>l(q,t(_,V),t(T,V),t(T,r0),t(_,r0)),D=(q,_)=>Math.hypot(q[0]-_[0],q[1]-_[1]);function W(q,_){const T=q.length,V=q.map(([n0,G],s0)=>{const[f0,t0]=q[(s0+1)%T],a0=D([n0,G],[f0,t0]);return[(t0-G)/a0,(n0-f0)/a0]}),r0=q.map(([n0,G],s0)=>{const[f0,t0]=V[(s0+T-1)%T],[a0,p0]=V[s0],w0=Math.max(.4,1+f0*a0+t0*p0);return(m0,b0)=>b(n0+b0*(f0+a0)/w0,G+b0*(t0+p0)/w0,m0)});for(let n0=0;n0<T;n0++){const G=(n0+1)%T,s0=D(q[n0],q[G]),f0=(w0,m0,b0=0)=>k(r0[n0](m0,b0),r0[G](m0,b0),w0);_({P:f0,panel:(w0,m0,b0,h0,g0=0,W0=1)=>w(w0,f0(g0,0,h0),f0(W0,0,h0),m0,b0),strip:(w0,m0,b0,h0,g0=0,W0=1)=>o(w0,f0(g0,m0,h0),f0(W0,m0,h0),.34,b0),teeth:(w0,m0,b0,h0,g0,W0)=>{const _0=Math.max(1,Math.round(s0/g0));for(let O0=0;O0<_0;O0++)y(w0,f0(O0/_0,m0,h0),f0(O0/_0,b0,h0),W0)},w:s0,i:n0})}}const L={A:"006CC0|3494",B:"000C9CCAC89606|96C4C29000",C:"CAAC2C0A0220A0C2",D:"000C8CC8C48000",E:"CC0C00C0|0696",F:"CC0C00|0696",H:"000C|C0CC|06C6",I:"606C",L:"0C00C0",M:"000C65CCC0",N:"000CC0CC",P:"000CACCA C8 A606",R:"000CACCA C8 A606|66C0",S:"CAAC2C0A0826A6C4C2A02002",T:"0CCC|6C60",U:"0C0220A0C2CC",正:"0BCC|6B61|66B6|2621|01C1",大:"08C8|6C663200|66A2C0",广:"7C8A|CA2A2500",场:"0949|2C22|0143|5BCB67C7B180|8763|A78360"};function C(q,_,T,V,r0,n0,G,s0,f0){const t0=(r0-V)/T.length;for(let a0=0;a0<T.length;a0++){const p0=L[T[a0]];if(p0)for(const w0 of p0.replaceAll(" ","").split("|")){let m0;for(let b0=0;b0<w0.length;b0+=2){const h0=_(V+t0*(a0+.1+.8*parseInt(w0[b0],16)/12),n0+parseInt(w0[b0+1],16)*G/12,s0);m0&&m0.distanceToSquared(h0)>1e-4&&y(q,m0,h0,f0),m0=h0}}}}function j(q,_,T){const V=(n0,G)=>q(.5+n0/_,T+G,1.91),r0=[[0,-2.02],[2.06,0],[0,2.02],[-2.06,0]];for(let n0=0;n0<4;n0++){const[G,s0]=r0[n0],[f0,t0]=r0[(n0+1)%4],a0=V(-6.1+G,s0),p0=V(-6.1+f0,t0);l(x,a0,p0,V(-6.1+G+f0,s0+t0),V(-6.1+G+f0,s0+t0))}C(s,q,"HSBC",.5-3.26/_,.5+8.29/_,T-1.44,2.88,1.98,.426)}const N=[c(8957382),c(10534604),c(6523561),c(7971260)],U=e(12244959,1846326,!0),Y=e(11258066,793896);for(const[q,_,T]of[[C1,254,!0],[D1,263.9,!1]])W(q,({i:V,w:r0,P:n0,panel:G,strip:s0,teeth:f0})=>{const t0=h0=>{const g0=n0(h0,0);return _+5.84+(g0.x+(T?303:210))*(T?-.138:.125)+.044*(g0.z+(T?64:122))},a0=_-15.9,p0=N[(V+(T?0:2))%4];G(p0,4,a0,1.064);for(let h0=2;h0<66;h0++){const g0=4+h0*v;if(g0>a0)break;const W0=h0===23||h0===24||h0===43||h0===44;if(G(W0?f:Y,g0-.122,g0+(W0?3.33:1.18),1.148),W0)for(let _0=0;_0<6;_0++)G(M,g0+.146+_0*.553,g0+.268+_0*.553,1.203);G(h0%4?u:h,g0-.08,g0+.128,1.22)}if(r0>20){const h0=4+44*v+3.4,g0=V%2,W0=n0(g0,h0,1.28),_0=n0(1-g0,h0,1.28),O0=n0(g0?.41:.59,a0,1.38),Re=n0(g0,a0,1.28);l(N[(V+2)%4],W0,_0,O0,Re);const Me=n0(0,0,1.31).sub(n0(0,0,1.23));for(let Fe=1;Fe<21;Fe++){const ze=(Fe*v-3.4)/(a0-h0);if(ze>=1)break;const ct=Math.min(1,ze+1.016/(a0-h0));l(U,k(W0,Re,ze).add(Me),k(_0,O0,ze).add(Me),k(_0,O0,ct).add(Me),k(W0,Re,ct).add(Me))}y(u,_0,O0,.28)}f0(u,4,a0,1.43,2.07,.112),y(r,n0(0,4,1.412),n0(0,t0(0),1.412),.425);const w0=t0(0),m0=t0(1);l(U,n0(0,a0,1.41),n0(1,a0,1.41),n0(1,m0,1.41),n0(0,w0,1.41));for(let h0=0;h0<19;h0++){const g0=W0=>a0+(t0(W0)-a0)*(h0+.11)/19;l(h0%4===0?s:u,n0(0,g0(0),1.51),n0(1,g0(1),1.51),n0(1,g0(1)+.462,1.51),n0(0,g0(0)+.462,1.51))}const b0=Math.round(r0/1.82);for(let h0=0;h0<b0;h0++)y(u,n0(h0/b0,a0,1.53),n0(h0/b0,t0(h0/b0),1.53),.188);y(d,n0(0,w0,1.49),n0(1,m0,1.49),.556),l(u,n0(0,w0,1.51),n0(1,m0,1.51),n0(1,m0,-.44),n0(0,w0,-.44)),s0(r,a0,.525,1.52),T&&(V===0||V===5)&&(G(e(16250093,11445914),a0-6,a0-.23,1.76,.5-9/r0,.5+9/r0),j(n0,r0,a0-3.123))});const c0=[e(6860470,1262936),e(12903386,4818820),e(8635589,2254453),h];W(P1,({i:q,P:_,panel:T,strip:V,w:r0,teeth:n0})=>{if(q<3||q>=26&&q<=28)return;T(f,4,31.63,.525),n0(u,4,31.68,.688,2.76,.181);const G=Math.max(1,Math.round(r0/4.66));for(let s0=0;s0<G;s0++){const f0=_(s0/G,15.21,.74),t0=_((s0+1)/G,15.21,.74),a0=t(t0,12.18),p0=t(f0,12.18),w0=_((s0+.57)/G,21.4,1.42);for(let m0=0;m0<4;m0++){const b0=[f0,t0,a0,p0];l(c0[(m0+s0)%4],b0[m0],b0[(m0+1)%4],w0,w0)}}for(const s0 of[8.66,14.78,27.86,31.67])V(s0===27.86?p:u,s0,.45,.895);q>=29&&(T(i,9.08,14.6,.81),q===34&&C(s,_,"IFC",.24,.69,10.1,3.7,1.045,.498))});const o0=c(2575240),l0=c(1653867),i0=e(11976656,1319739);W(A1,({i:q,w:_,P:T,panel:V,strip:r0,teeth:n0})=>{V(q<7?o0:l0,29,230.84,.61),n0(u,30,231,.698,1.64,.078);for(let a0=8;a0<=57;a0++){const p0=4+v*a0;V(a0%4?M:u,p0,p0+.182,.718)}const G=a0=>106-(T(a0,0).x+100)*.92,s0=G(0),f0=G(1);l(o0,T(0,27,3.3),T(1,27,3.3),T(1,f0,3.3),T(0,s0,3.3)),l(u,T(0,s0,.667),T(1,f0,.667),T(1,f0,3.3),T(0,s0,3.3)),y(d,T(0,s0,3.43),T(1,f0,3.43),.416);const t0=Math.round(_/2.22);for(let a0=0;a0<t0;a0++){const p0=a0/t0;y(i0,T(p0,27,3.534),T(p0,G(p0),3.534),.778),y(h,T(p0,27,3.922),T(p0,G(p0),3.922),.21)}if(q===0||q===7){y(u,T(0,26,3.14),T(0,s0+2,3.14),1.26),y(d,T(0,27,3.75),T(0,s0+1,3.75),.354),y(h,T(0,218,1.68),T(0,256,1.68),.278);for(let a0=0;a0<4;a0++)y(u,T(0,219+a0*3,.71),T(0,221+a0*3,1.68),.235)}V(f,227.14,232,.82);for(const a0 of[227.24,229.86,232.16,239.13,240.5])r0(a0===240.5?d:u,a0,.435,1.26);V(M,239.21,240.38,1.21),n0(u,231.28,240.4,1.23,2.22,.376),n0(r,232,239.74,1.35,4.58,.273)});const d0=c(1267276),v0=e(4753787,135695),J=e(4621693,1057822,!0),K=e(10206382,1255976),E=[];W(j1,({i:q,w:_,P:T,panel:V,strip:r0,teeth:n0})=>{E.push({P:T,w:_}),V(d0,9,174.51,.688),n0(v0,9,189,.74,1.6,.109);for(let G=3;G<=43;G++){const s0=4+G*v;V(G%10===0?f:v0,s0-.23,s0+(G%10===0?2.81:1.11),.799),V(K,s0-.16,s0+.143,.883)}V(J,174.51,190,.753),n0(K,174.51,189.27,.958,1.674,.137);for(const G of[174.52,175.6,188.52,190])r0(G===190?p:K,G,G===190?.614:.297,.896);l(u,T(0,190,1),T(1,190,1),T(1,190,-1.27),T(0,190,-1.27))});const e0=(q,_)=>{const T=Array.from({length:_},(r0,n0)=>E[(q+n0)%E.length]),V=T.reduce((r0,n0)=>r0+n0.w,0);return(r0,n0,G)=>{let s0=r0*V;for(const{P:f0,w:t0}of T){if(s0<=t0)return f0(s0/t0,n0,G);s0-=t0}return T.at(-1).P(1,n0,G)}};for(const q of[21,6,11,16]){const _=e0(q,q===6?4:6);C(g,_,"MIRAE ASSET",.12,.88,180.87,2.62,1.273,.451),y(m,_(.868,183.789,1.3),_(.956,184.97,1.29),.491)}const H=c(3632497),P=c(2313813),S=e(9546409,2505537,!0),z=e(11763294,3610899);W(T1,({i:q,P:_,panel:T,strip:V,teeth:r0})=>{const n0=q%2===0;T(n0?H:P,4,171,.746),r0(M,4,170,.818,2.92,.143);for(let G=3;G<=42;G++){const s0=4+G*v;T(n0?u:f,s0-.327,s0+.514,.857),n0?(V(z,s0-.26,.278,1.117),V(z,s0+.589,.218,1.117)):V(M,s0,.287,.986)}if(!n0)for(const G of[0,1])y(u,_(G,4,1.413),_(G,184,1.413),2.022),y(p,_(G,4,2.223),_(G,171,2.223),.312);T(S,169,191.49,1.557),r0(u,169,191.49,1.776,1.81,.19);for(const G of[169.135,171.24,174.91,178.56,182.28,186.054,190.83])V(G>189?r:u,G,.28,1.765);if(n0){const G=(t0,a0)=>_(.65+.022*t0,180.84+a0,2.178),s0=[[[3.5,3.43],[2.58,4],[1.24,4],[.28,3.36],[0,2],[.28,.64],[1.24,0],[2.58,0],[3.5,.57]],[[4.74,0],[4.74,4]],[[6,4],[9.22,4]],[[7.34,5.37],[7.34,.75],[7.94,0],[9.22,.29]],[[10.46,0],[10.46,4]]];for(const t0 of s0)for(let a0=1;a0<t0.length;a0++)y(g,G(...t0[a0-1]),G(...t0[a0]),.831);const f0=t0=>G(7.45-4.18*Math.cos(t0),3.28+3.62*Math.sin(t0));for(let t0=0;t0<14;t0++)y(x,f0(.52+t0*.15),f0(.52+(t0+1)*.15),.579)}});const R=e(12087893),F=e(9917507),$=e(14859656,3350544),X=e(15915161,8671530),A=c(1594988),I=[];W(S1,({i:q,w:_,P:T,panel:V,strip:r0,teeth:n0})=>{const G=q<7||q>=17,s0=q===13||q===14,f0=q>=10&&q<=12;G&&I.push({P:T,w:_,i:q}),V(G||q===8?A:R,4,48.886,1.45);for(let t0=0;t0<8;t0++){const a0=4.4+t0*5.39;G?(V(t0>5?X:$,a0,a0+2.335,1.707),r0(t0%2?p:m,a0+2.27,.21,1.863)):(V(s0?F:f,a0,a0+2.43,1.569),r0(s0?R:u,a0+2.94,.343,1.79))}if(s0){n0(F,4,44.97,1.818,11.54,1);for(let t0=0;t0<13;t0++)V($,17+t0*2.14,17.32+t0*2.14,1.829)}if(f0&&(V(f,4,44,1.933),n0(R,4,44,2.14,6.81,.875),q===10))for(const t0 of[.018,.504]){V(i,13,40,2.36,t0,t0+.448),V(s,13.56,39.44,2.49,t0+.008,t0+.441),V(t0<.1?m:A,14.13,38.509,2.575,t0+.021,t0+.428);for(let a0=0;a0<7;a0++)V(t0<.1?R:M,16.43+a0*2.245,17.1+a0*2.245,2.829,t0+.062,t0+.391)}if(G&&(n0(u,6,44,1.588,2.4,.143),n0(m,4,27.46,1.952,8.66,1.24)),V(G?X:$,44.03,49.741,2.09),r0(p,49.66,.416,2.198),r0(m,44.05,.329,2.194),q===8){V(A,17,44,2.22,.27,.89),n0(u,17,44,2.42,3.42,.197);for(let t0=18;t0<44;t0+=2.28)r0(r,t0,.236,2.59,.27,.89)}q===10&&(C(F,T,"正大广场",.59,.893,44.91,3.99,2.39,.519),C(p,T,"SUPER BRAND MALL",.103,.519,45.91,2.07,2.39,.331))}),E.length=0,E.push(...I.filter(q=>q.i>=17),...I.filter(q=>q.i<7));const O=e0(0,E.length);C(F,O,"正大广场",.36,.623,45.03,3.89,2.71,.564),C(p,O,"SUPER BRAND MALL",.292,.695,39.86,2.189,2.311,.343);const B=e(5670326,1123131),Q=e(9022920,1582909,!0),Z=(q,_)=>b(-499,65,52.23+7.34*(1-_*_)).add(a(.464,q,0,_*30.86));for(const q of[-1,1]){const _=(T,V,r0)=>b(-499,65,48.621).add(a(.464,T,r0,V));for(let T=0;T<5;T++){const V=q*(46+T*4.36);for(const r0 of[-15,9]){o(M,_(V,r0,1),_(V,r0+9,1),3.82,1.77),o(u,_(V,r0,1.98),_(V,r0+9,1.98),3.94,.246);for(const n0 of[2.42,6.58]){const G=_(V,r0+n0,2.13);n(s,16,s0=>[a(s0,1.58,.03).add(G),a(s0,.071,.03).add(G)]);for(let s0=0;s0<6;s0++)y(M,a(s0*Math.PI/3,.12,.103).add(G),a(s0*Math.PI/3+.18,1.44,.103).add(G),.243)}}}}for(let q=0;q<22;q++){const _=q/11-1,T=(q+1)/11-1;for(let V=-5;V<5;V++){const r0=V*8.52,n0=r0+8.52;l(q%4?B:Q,Z(r0,_),Z(n0,_),Z(n0,T),Z(r0,T)),y(u,Z(r0,_),Z(r0,T),.19)}y(u,Z(-42.6,_),Z(42.6,_),.197);for(const V of[-42.6,42.6])y(r,Z(V,_),Z(V,T),.482),l(B,Z(V,_),Z(V,T),Z(V,T).setY(48),Z(V,_).setY(48))}for(const q of[-1,1]){const _=Z(-42.6,q),T=Z(42.6,q);l(B,_,T,T.clone().setY(48),_.clone().setY(48)),y(h,_,T,.611)}{const q=b(-578,58,48.44);n(i,32,_=>[a(_,16,0).add(q),a(_,14,2.23).add(q)]),n(Q,32,_=>[a(_,14,2.23).add(q),a(_,0,4.22).add(q)])}}function I1({beam:o,band:n,face:l,point:a,rise:t,finish:e}){const{cos:c,sin:u,PI:s}=Math,f=2*s,r=(A,I,O)=>a(0,A,O,I),d=(A,I,O=0)=>(B,Q,Z)=>a(O,B,Z,Q).add(r(A,I,0)),p=e(15197662),h=e(14010297),g=e(15455931),x=e(12884352,1839115),i=e(10647655),m=e(7553585),M=e(6438968),v=e(12240073),b=e(5727857),k=e(3167849,528933,!0),y=e(9618645,1061711,!0),w=e(1993835,1191988,!0),D=e(2375756),W=e(14989151,5517065),L=e(9592875),C=e(15978368,7882265),j=e(16047277,15838037),N=e(15723747,11064049),U=e(12289626,5515281),Y=e(12948579,6698785),c0=e(11631702,5253136),o0=e(9545126),l0=e(22935,467788,!0),i0=e(1137816,268344,"window"),d0=[e(3557461,660254,!0),e(5862010,989992,!0),e(6453377,14191428,!0),e(3623256,6897445,!0)];function v0(A,I,O,B,Q,Z,q=0){l(A,I(O,q,Q),I(B,q,Q),I(B,q,Z),I(O,q,Z),!1)}function J(A,I,O,B=O,Q=!1){for(let Z=0;Z<I.length-(Q?0:1);Z++)o(A,I[Z],I[(Z+1)%I.length],O,B)}function K(A,I,O,B,Q,Z,q=64){n(A,q,_=>[a(_,B-Q,O).add(I),a(_,B,O).add(I),a(_,B,O+Z).add(I),a(_,B-Q,O+Z).add(I)])}const E=(A,I,O=41.98)=>a(2.317+A*(3.71-2.317)/36,O,I).add(r(-433.79,-164.81,0));for(let A=0;A<36;A++){for(const[I,O,B]of[[L,158.7,160],[D,160,168.2],[W,168.2,170],[C,170,188.97]])l(I,E(A,O),E(A+1,O),E(A+1,B),E(A,B),!1);for(const I of[160.8,164.6])o(W,E(A,I,42.07),E(A+1,I,42.07),.21,.31);o(L,E(A,160,42.05),E(A,168.22,42.05),.13),o(W,E(A,170,42.04),E(A,188.91,42.04),.085),A%2===0&&o(L,E(A,13,41.79),E(A,158.82,41.79),.24),l(W,E(A,189.11,42.1),E(A+1,189.11,42.1),E(A+1,189.11,38.1),E(A,189.11,38.1))}for(const[A,I]of[[11,W],[13,j],[159.1,W],[168.63,W],[188.59,j]])J(I,Array.from({length:37},(O,B)=>E(B,A,42.06)),.53,.59);for(const A of[0,36])o(D,E(A,8),E(A,188.98),1.54),o(W,E(A,8,42.61),E(A,188.98,42.61),.52);const e0=d(-542.965,-39.798,.462);for(let A=0;A<4;A++){const I=A%2?25.97:18.66,O=A%2?18.92:26.23,B=(q,_,T)=>a(.462+A*s/2,O+_,T,q).add(r(-542.965,-39.798,0)),Q=A%2?12:8,Z=(I-2.14)*2/Q;v0(x,B,-I,I,8,178.1);for(let q=0;q<Q;q++){const _=-I+2.14+(q+.5)*Z;for(let V=0;V<32;V++){const r0=16.2+V*4.39,n0=(q*433+V*73+q*V*97+A*29)%89,G=d0[n0<17?2:n0<28?3:n0%2];v0(i,B,_-1.42,_+1.42,r0-.25,r0+2.81,.11),v0(G,B,_-1.21,_+1.21,r0,r0+2.57,.22),v0(g,B,_-1.33,_+1.33,r0-.13,r0+.07,.29)}v0(k,B,_-Z*.44,_+Z*.44,158.6,175.98,.23);const T=_-Z*.5;o(i,B(T,.34,14.6),B(T,.34,158.43),.56),o(h,B(T,.75,158),B(T,.75,176.54),1.32),o(j,B(T,1.5,158.9),B(T,1.5,173.4),.31)}for(const q of[-1,1]){const _=q*(I-1.16);o(i,B(_,.23,13.3),B(_,.23,177.3),1.33),o(x,B(_,.67,13.3),B(_,.67,177.3),.97)}for(const[q,_]of[[i,13.9],[g,15],[i,157.3],[m,158.5],[m,176.79],[j,177.69]])o(q,B(-I-.48,.45,_),B(I+.48,.45,_),1.72,.75)}for(const A of[-1,1]){l(M,e0(-26.8,A*19.6,178),e0(26.8,A*19.6,178),e0(13.3,A*7.3,187),e0(-13.3,A*7.3,187)),l(m,e0(A*26.8,-19.6,178),e0(A*26.8,19.6,178),e0(A*13.3,7.3,187),e0(A*13.3,-7.3,187));for(const I of[-1,1])o(m,e0(A*26.8,I*19.6,178),e0(A*13.3,I*7.3,187),.83)}o(M,e0(-13.4,0,187),e0(13.4,0,187),14.72,.55);for(const[A,I,O,B]of[[[-429,29.47],[-411.32,3.57],179.7,167.6],[[-403.66,3.23],[-404,-23.33],167.8,177.5]]){const Q=r(...A,0),Z=r(...I,0),q=t(Q,O),_=t(Z,B);l(w,t(Q,153),t(Z,153),_,q),o(C,q,_,.64,.73);for(let T=0;T<=14;T++){const V=Q.clone().lerp(Z,T/14);o(T===0||T===14?y:v,t(V,T===0||T===14?12:153),q.clone().lerp(_,T/14),T===0||T===14?.97:.155)}o(N,t(Q,155),t(Z,155),.26,.38)}const H=d(-751.9,404.7,.944),P=10,S=8.53;for(let A=0;A<P;A++){const I=(A-P/2)*S;v0(h,H,I,I+S,4.7,39.51,5),v0(k,H,I+.91,I+S-.91,6.6,31.18,5.28),o(p,H(I,5.4,4.18),H(I,5.4,38.36),1.43),o(N,H(I,6.15,6.9),H(I,6.15,36),.27);const O=(B,Q)=>H(I+S/2+Q*c(s*B/12),5.49,31.17+Q*u(s*B/12));for(let B=0;B<12;B++)l(k,H(I+S/2,5.38,30.84),O(B,3.41),O(B+.5,3.41),O(B+1,3.41)),o(p,O(B,3.45),O(B+1,3.45),.63);for(const B of[15.16,24.75,31.26])o(v,H(I+.48,5.59,B),H(I+S-.48,5.59,B),.51,.52);for(const B of[-1.66,0,1.66])o(v,H(I+S/2+B,5.51,6.74),H(I+S/2+B,5.51,33.9),.16)}o(h,H(-43,-5,39.3),H(43,-5,39.3),21.55,.72),o(C,H(-43,6,37.94),H(43,6,37.94),1.3,.71);for(const A of[-42.6,42.6])o(h,H(A,-15,21.86),H(A,5.2,21.86),1,34.94);const z=[[[-18,35],[8,37],[31,30],[42,11],[53,11],[36,-11],[33,-26],[18,-35],[11,-13],[9,3],[-9,7],[-17,18]],[[-10,36],[-3,47],[17,57],[7,63],[25,70],[40,60],[90,78],[173,65],[154,56],[135,44],[119,24],[105,17],[105,1],[88,24],[77,9],[64,25],[48,15],[36,33],[20,39]],[[111,-21],[135,-10],[154,-24],[147,-40],[128,-32],[116,-36]],[[-168,68],[-135,70],[-105,79],[-82,67],[-57,49],[-79,39],[-81,24],[-97,27],[-80,8],[-103,16],[-118,31],[-125,54]],[[-81,9],[-69,12],[-48,0],[-36,-6],[-48,-26],[-65,-53],[-73,-39],[-71,-19]],[[-56,81],[-20,81],[-41,60],[-56,66]]];function R(A,I){return z.some(O=>{let B=!1;for(let Q=0,Z=O.length-1;Q<O.length;Z=Q++){const[q,_]=O[Q],[T,V]=O[Z];_>I!=V>I&&A<(T-q)*(I-_)/(V-_)+q&&(B=!B)}return B})}for(const[A,I,O,B,Q]of[[-780,335,30.2,21.13,-78],[-707.6,435,34,25.56,79]]){const Z=r(A,I,0),q=(T,V)=>{const r0=V*s/180;return a(3.74+(T-Q)*s/180,(B+.25)*c(r0),O+(B+.25)*u(r0)).add(Z)};for(let T=-180;T<180;T+=5)for(let V=-30;V<80;V+=5)R(T+2.5,V+2.5)&&l([U,Y,c0,Y][Math.abs((T+3*V)/5)%4],q(T,V),q(T+4.76,V),q(T+4.76,V+4.76),q(T,V+4.76));const _=O-B*.53;for(const T of[5.1,_-4.15,_])K(p,Z,T,B*.99,3.52,.87,64),K(N,Z,T+.81,B*.98,.41,.18,64);n(w,64,T=>[a(T,B*.943,5.36).add(Z),a(T,B*.943,_).add(Z)]);for(let T=0;T<32;T++){const V=T*f/32;o(v,a(V,B*.95,5.41).add(Z),a(V,B*.95,_).add(Z),.35)}}const F=d(-810.12,248.67,-s/2);for(const[A,I]of[[10.6,16.97],[18.24,31.92]]){v0(y,F,-25.98,25.98,A,I,-.25);for(let O=-7;O<=7;O++)o(b,F(O*3.7,-.37,A),F(O*3.7,-.37,I),.112)}for(const A of[10.08,17.55,32.65,34.19])o(p,F(-27.63,0,A),F(27.63,0,A),3.82,1.43);for(const A of[-26.71,26.71])o(p,F(A,-.24,4),F(A,-.24,34.65),1.75);for(let A=-43;A<=43;A++)o(p,F(A*.594,-.4,4),F(A*.594,-.4,10),.23);o(p,r(-790,226,37.75),r(-790,237,37.75),10.4,8.7),o(p,r(-801,279,19),r(-759,301,19),3.6,31.1);for(let A=0;A<8;A++)o(j,r(-795+4.3*A,282.1+A*2.26,14+A%3*4.3),r(-793.2+4.3*A,283.1+A*2.26,14+A%3*4.3),.68,.47);const $=r(-544.82,212.94,0);for(const A of[132.21,151.99,165.67,169.22,174.68])K(A===174.68?j:v,$,A,11.18,1.6,.7,36);for(let A=0;A<18;A++){const I=A*f/18;o(v,a(I,11,150.1).add($),a(I,11,174.7).add($),.34),A%2===0&&o(C,a(I,10.75,174.79).add($),r(-545,212,181.57),.42)}for(const[A,I]of[[[-562.5,214.61],[-554.1,198.45]],[[-535.75,227.82],[-527.72,211.53]]]){const O=r(...A,0),B=r(...I,0),Q=O.x<-550?-1:1;for(let Z=0;Z<=6;Z++){const q=O.clone().lerp(B,Z/6).add(a(.46,Q*.6,0));o(Z%3?h:g,t(q,130.4),t(q,152.6),Z%3?.51:1.66)}}const X=[[-302.5,646.07],[-300.95,637.61],[-294.38,627.71],[-288,632.43],[-268.29,608],[-241.65,629.95],[-263.8,656.96],[-270,662.65],[-281,667.1],[-291,664.04],[-298.97,657.72]];for(let A=0;A<X.length;A++){const I=r(...X[A],0),O=r(...X[(A+1)%X.length],0),B=r(-283,647,0),Q=(_,T)=>t(B.clone().lerp(_,1.058),T),Z=(_,T)=>t(B.clone().lerp(_,T),84),q=A<2||A>=6;if(l(b,Z(I,.64),Z(O,.64),Z(O,.005),Z(I,.005)),l(q?l0:b,Q(I,77.8),Q(O,77.8),Z(O,.64),Z(I,.64)),q){l(i0,Q(I,10),Q(O,10),Q(O,77.8),Q(I,77.8)),o(D,Q(I,10),Q(I,78),.29),o(y,Q(I,77.8),Z(I,.64),.53);for(const _ of[10,77.8])o(N,Q(I,_),Q(O,_),.48,.33)}else for(let _=0;_<16;_++)o(o0,Q(I,12.4+_*4.13),Q(O,12.4+_*4.13),1.35,1.52)}}function U1({face:o,beam:n,point:l,rim:a,band:t,rise:e,finish:c}){const u=2*Math.PI,{cos:s,exp:f}=Math,r=144,d=c(6784924,0,"spiral"),p=c(12371662,3814445),h=c(9940924,1388356),g=c(8890299,5358847),x=c(15000801,16768417),i=c(5466482,1127506),m=c(2109244),M=c(3494503,1117707,!0),v=c(4676453),b=c(7901341),k=c(4479334,2498580),y=C=>632-19.6*C-2.1*Math.sin(u*C);function w(C,j,N=0){const U=C*u,c0=51.2*f(-962e-6*j)*(1+.087*s(3*U)+.011*s(6*U)+.005*s(9*U))+N+2.1*f(-C*12)-2.23*f((C-1)*16);return l(1.253+U+Math.min(j,605)*u/(3*605),c0,j)}function D(C,j,N=r,U=!1){let Y=j(0);for(let c0=1;c0<=N;c0++){const o0=j(c0/N);for(let l0=1;l0<Y.length;l0++)o(C,Y[l0-1],o0[l0-1],o0[l0],Y[l0],U?!1:void 0);Y=o0}}const W=[0,...Array.from({length:72},(C,j)=>(j+1)*8),580,586,592,598],L=(C,j)=>j<W.length?W[j]:y(C);for(let C=0;C<W.length;C++){const j=o0=>L(o0,C),N=o0=>L(o0,C+1);D(d,o0=>[w(o0,j(o0)),w(o0,N(o0))],r,!0);const U=j(0),Y=N(0),c0=N(1);o(m,w(0,U),w(1,U),w(1,c0),w(0,Y),!1);for(const o0 of[0,.0038,.994,1])n(o0===0?p:o0===1?m:h,w(o0,U,.12),w(o0,N(o0),.12),o0===0?.66:.4,.48)}for(const C of[7,82,152,226,302,378,454,522,574]){for(const[j,N,U,Y]of[[k,0,.63,.14],[i,.63,2.46,.08],[h,3.09,.37,.2],[p,4.8,.28,.21]])D(j,c0=>[w(c0,C+N,Y),w(c0,C+N+U,Y)],r,!0);for(const j of[1.2,2.05,2.89])D(b,N=>[w(N,C+j,.17),w(N,C+j+.1,.17)])}for(const[C,j,N,U]of[[p,0,.52,.38],[x,-.54,.43,.21],[i,-1.1,.4,.2],[h,-2,.53,.16],[g,-3.3,.45,.15],[k,-6.9,.42,.14]])D(C,Y=>{const c0=y(Y)+j;return[w(Y,c0-U,-.9),w(Y,c0-U,N),w(Y,c0,N),w(Y,j===0?c0-.48:c0,j===0?-2.86:-.55)]});for(let C=0;C<r;C++){const j=C/r,N=(C+1)/r,U=y(j);for(const l0 of[-.22,-2.4]){const i0=w(j,U-.49,l0),d0=w(N,y(N)-.49,l0);n(m,i0,d0,.2,.13),n(h,e(i0,.49),e(d0,.49),.086),n(k,e(i0,.32),e(d0,.32),.094),C%2===0&&n(h,i0,e(i0,.49),.072)}const Y=w(j,U,-2.81);n(m,Y,w(j,U,-.03),.061,.045),C%3===0&&(n(b,w(j,U,-2.92),w(j,U-1.75,-3.19),.2),n(i,w(j,U-1.75,-3.19),w(j,U-2.6,-1.74),.21));const c0=w(j,580,-1.95),o0=w(j,U-.36,-1.95);if(n(h,w(j,U-2.3,.14),w(j,U,.14),.11),C%2===0&&(n(C%6===0?p:i,c0,o0,C%6===0?.42:.22,.37),n(h,w(j,U-1.2,-2.16),w(j,U-.37,-.31),.17),n(k,c0,l(1.253+j*u+2.094,14.48,580),.46)),C%6===0)for(let l0=0;l0<3;l0++){const i0=(d0,v0)=>w(d0,580+(y(d0)-580)*v0/3,-1.84);n(i,i0(j,l0),i0(j+6/r,l0+1),.21),n(i,i0(j,l0+1),i0(j+6/r,l0),.21)}for(let l0=0;l0<10;l0++){const i0=580+l0*5.2;if(i0>U-1)break;const d0=l0%2?-2.02:-2.22;o(l0%2?i:h,w(j,i0,d0),w(N,i0,d0),w(N,i0+.24,d0),w(j,i0+.24,d0),!1)}for(let l0=0;l0<6;l0++){const i0=580+(U-580)*l0/6,d0=580+(U-580)*(l0+1)/6;n(b,w(j,i0,.09),w(j,d0,.09),.092,.105)}}D(m,C=>[w(C,579.12,-.22),l(1.253+C*u+2.094,13,579.12)]),D(k,C=>[w(C,y(C)-.12,-2.81),w(C,y(C)-1.9,-2.81)]);for(const C of[2.72,2.48,.49])D(h,j=>[w(j,y(j)-.23,-C),w(j,y(j)-.23,-C-.088)]);for(const[C,j,N,U]of[[579,14.79,5,k],[584,14.95,.39,p],[584.39,14.68,.91,i],[585.3,14.98,.32,b],[585.62,14.97,.16,v],[585.78,4.07,.25,m]])t(U,96,Y=>[l(Y,j,C),l(Y,j,C+N),l(Y,.016,C+N)]);a(h,586.44,14.31,.11,.13);for(let C=0;C<64;C++){const j=u*C/64;if(n(h,l(j,14.25,585.7),l(j,14.25,586.48),.061),C%4===0){const N=l(j,11.3,585.85);n(b,N,e(N,.84),1.33,1.33),n(v,e(N,.83),e(N,.93),1.05,1.05)}}for(const[C,j,N]of[[0,58,17],[17,56,8],[25,53,6]]){t(M,128,U=>[l(U,j,C),l(U,j,C+N)]),a(h,C+N-.34,j+.18,.36,j-38,128);for(let U=0;U<128;U++)n(p,l(U*u/128,j,C),l(U*u/128,j,C+N),.21)}}const L1=`// Vertical glazing outside the circular concrete core. Work in cylindrical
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
`;function N1({beam:o,rim:n,band:l,face:a,point:t,rise:e,finish:c}){const{PI:u,sin:s,cos:f,sqrt:r}=Math,d=u*2,p=c(15065820,1711668),h=c(13221294,2236734),g=c(10129284),x=c(11911114,1317942),i=c(13949663,2040377),m=c(15328991,2431788),M=c(5529708),v=c(9016220),b=c(3618884),k=c(15127472,15842170),y=c(14279663,9679871),w=c(13266316,16732035),D=c(9451865,10099529),W=c(15527150,16772832),L=c(1979460,1384518,!0),C=c(4744052,2235434,!0),j=c(5599354,11365426,!0),N=c(7902547),U=c(4417081),Y=[12342134,11882610,13662608,12081267,11421801,12407668,12868738,11157864,13134979].map((P,S)=>c(P,[11607392,10755675,13382514,10034504][S%4],"ruby")),c0=t(0,0,0);function o0(P,S,z=64,R=c0){l(P,z,F=>S.map(([$,X])=>t(F,X,$).add(R)))}function l0(P,S,z,R,F=R,$=24){const X=z.clone().sub(S).normalize(),A=t(0,0,1).cross(X);A.lengthSq()<1e-8&&A.set(1,0,0),A.normalize();const I=X.clone().cross(A);l(P,$,O=>{const B=A.clone().multiplyScalar(f(O)).addScaledVector(I,s(O));return[S.clone().addScaledVector(B,R),z.clone().addScaledVector(B,F)]})}const i0=(P,S)=>r(Math.max(.002,P*P-S*S));function d0(P,S,z,R,F,$,X=56){const A=Math.asin(R/z),I=Math.asin(F/z),O=Array.from({length:$+1},(B,Q)=>{const Z=A+(I-A)*Q/$;return[s(Z)*z,Math.max(.018,f(Z)*z)]});o0(P,O,X,S)}function v0(P,S,z,R,F,$=.032){const X=z.clone().sub(S),A=z.clone().add(S).multiplyScalar(.5).sub(R).normalize(),I=A.clone().cross(X).setLength(F/2);A.multiplyScalar($);const O=S.clone().add(A),B=z.clone().add(A);a(P,O.clone().add(I),B.clone().add(I),B.sub(I),O.sub(I),!0)}function J(P,S,z,R,F,$){const X=t(0,0,P),A=(O,B,Q,Z)=>{a(Y[Z%Y.length],O,B,B.clone().lerp(Q,.5),Q,!1)},I=(O,B)=>{const Q=z+(R-z)*B/F;return t((O+.5*(B&1))*d/$,i0(S,Q-P),Q)};for(let O=0;O<F;O++)for(let B=0;B<$;B++){const Q=I(B,O),Z=I(B+1,O),q=I(B+1,O+1),_=I(B,O+1),T=(B*31+O*337+B*O*29)%83;O&1?(A(Q,Z,q,T),A(Q,q,_,T+5),v0(m,Q,q,X,.088)):(A(Z,_,Q,T),A(Z,q,_,T+4),v0(m,Z,_,X,.088)),v0(m,Q,_,X,.092),v0(x,Q,Z,X,.079)}}function K(P,S,z,R,F,$,X){const A=t(0,0,P),I=(O,B)=>{const Q=z+(R-z)*B/F;return t(O*d/$,i0(S,Q-P),Q)};for(let O=0;O<F;O++)for(let B=0;B<$;B++){const Q=I(B,O),Z=I(B+1,O),q=I(B,O+1);a(X,Q,Z,I(B+1,O+1),q,!1),v0(v,Q,Z,A,.046),v0(v,Q,q,A,.045)}}function E(P,S,z,R,F,$=.115){for(let X=0;X<F;X++){const A=X*d/F,I=(X+1)*d/F,O=t(A,z,P),B=t(A,R,S);a(X*29%17<3?j:X%5===3?C:L,O,t(I,z,P),t(I,R,S),B,!1),o(x,O,B,$)}}o0(v,[[0,79.2],[1.2,79.2],[1.2,67],[3.05,65],[3.05,29]],96),o0(U,[[1.26,76],[1.26,69]],96),o0(N,[[3.08,62],[3.08,36]],96);for(const P of[36,48,61.9,66.7])n(i,P>65?1.29:3.08,P,.23,.38,96);for(let P=0;P<24;P++){const S=P*d/24;o(p,t(S,35,3.19),t(S,63,3.19),P%4===0?2.6:.51,.16),P%4!==0&&o(U,t(S,51,3.54),t(S+d/28,51,3.54),1.65,.81)}const e0=-49.2*u/180;for(const P of[e0,e0+1.75,e0+3.64]){const S=(z,R,F)=>t(P+(z/28-.5)*.97,R,F);for(let z=0;z<28;z++){const R=P+(z/28-.5)*.97;o(v,t(R,70,8.58),t(R,70,10.74),.154),o(x,S(z,70,8.57),S(z+1,70,8.57),.23,.25),o(v,S(z,70,8.62),S(z+1,70,10.53),.116),o(k,S(z,70.07,10.3),S(z+1,70.07,10.3),.16,.12),z%4===0&&o(x,S(z,66,7.13),S(z,70,8.61),.28),a(C,S(z,34,8),S(z+1,34,8),S(z+1,70,10.84),S(z,70,10.84),!1),o(m,S(z,34,8.12),S(z,70,10.96),.19),o(x,S(z,70,10.74),S(z+1,70,10.74),.36,.65),z%4===0&&o(x,S(z,66,1),S(z,66,10.63),.61);for(const F of[44,55,65])o(p,S(z,F,8.2+(F-34)*.079),S(z+1,F,8.2+(F-34)*.079),.17)}}E(2.6,13,32,31.8,80),o0(x,[[12.7,33],[13.4,33],[15.1,27],[15.1,.01]],96);for(const P of[17.86,24,26.6])n(v,15.12,P,.15,.34,72);for(let P=0;P<24;P++){const S=P*d/24;o(i,t(S,17.56,15.16),t(S,26.71,15.16),.16,.15)}for(let P=0;P<28;P++){const S=P*d/28;o(p,t(S,32.45,3),t(S,32.45,12.86),1.21);for(let z=0;z<6;z++){const R=F=>t(S+d/28*(F/6),32.55,9.2+3.08*s(F*u/6));o(p,R(z),R(z+1),.67,1.21)}}const H=P=>e0+P*d/3;for(let P=0;P<3;P++){const S=H(P),z=S+u/3,R=t(z,10.2,0);l0(h,R,e(R,278),4.5,4.5,40);for(let I=18;I<254;I+=4.6)I>74&&I<111||o0(g,[[I,4.538],[I+.048,4.538]],32,R);const F=I=>t(S,58.2-I/r(3),I);l0(h,F(0),F(94),3.5,3.5,36),l0(h,t(S,12.3,13.8),F(39),2.25,2.17);const $=F(39);d0(i,$,5.76,-5.76,5.76,14,36);for(const I of[-3,0,3])o0(v,[[I,i0(5.8,I)],[I+.068,i0(5.8,I+.068)]],36,$);o0(x,[[1,4.31],[3.2,4.31],[3.65,3.81]],32,t(S,57.21,0));const X=t(z,10.2,39),A=t(z+d/3,10.2,39);o(h,X,A,5.1,5.64)}l0(L,t(0,0,14),t(0,0,71),3.85);for(let P=0;P<12;P++)o(i,t(P*d/12,3.85,15),t(P*d/12,3.85,69),.21);for(let P=0;P<5;P++){const S=141.5+P*22.5;d0(x,t(0,0,S),6,-6,6,16,36);for(let z=0;z<3;z++){const R=H(z);for(const[F,$,X]of[[-2.87,-1.1,h],[-1.1,.91,D],[.91,2.86,h]]){const A=I=>t(R,6.82,S+(F+$)/2,I);o(X,A(-8.47),A(8.47),4.51,$-F);for(const I of[-1,1])o(X,t(R,8.82,S+(F+$)/2,2.73*I),t(R,10.14,S+(F+$)/2,6.82*I),.57,$-F)}for(let F=-2;F<=2;F++)o(i,t(R,9.16,S-1.11,F*1.26),t(R,9.16,S+.94,F*1.26),.12);o(b,t(R,9.17,S+2.88,-5.4),t(R,9.17,S+2.88,5.4),.39,.19);for(const F of[-1.1,.94])o(x,t(R,9.16,S+F,-4.86),t(R,9.16,S+F,4.86),.26,.138);for(const F of[-.38,0,.38]){const $=X=>t(R+F,6.04*f(X),S+6.04*s(X));for(let X=0;X<4;X++)o(v,$(.49+X*.21),$(.7+X*.21),.12)}}}d0(i,t(0,0,93),25,-25,-21,5),K(93,25,72,87,8,72,i),J(93,25,87,95.46,4,48),E(95.46,98.42,24.69,24.28,96,.105),n(D,95.4,25.1,.37,.6),n(w,95.74,25.08,.11,.56),n(M,98.1,24.72,.34,.63),J(93,25,98.42,105.4,3,48),K(93,25,105.4,114,6,72,i),d0(i,t(0,0,93),25,21,25,5);for(const[P,S,z]of[[82.5,36,.68],[108.65,36,.6]])for(let R=0;R<S;R++){const F=R*d/S,$=i0(25,P-93),X=t(F,$+.09,P),A=(I,O)=>X.clone().add(t(F,-(P-93)/25*s(I)*O,$/25*s(I)*O,f(I)*O));l(b,12,I=>[A(I,z),A(I,.01)]),l(g,12,I=>[A(I,z+.107),A(I,z)])}d0(x,t(0,0,272.5),22.5,-22.5,-19.8,4),K(272.5,22.5,252.7,258.6,5,72,x),n(b,258.48,18.61,.48,1.45),E(258.94,262.47,18.28,20.22,96,.092),n(p,262.42,20.51,1.34,1.43),n(y,263.64,20.57,.21,.46),E(263.8,266.08,20.49,21.56,96,.11),J(272.5,22.5,266.08,292.25,15,48),K(272.5,22.5,292.25,294.66,4,48,x);for(let P=0;P<48;P++){const S=P*d/48;o(i,t(S,18.25,258.97),t(S+d/96,20.19,262.5),.158),o(m,t(S,10.77,292.25),t(S+d/96,4.7,294.84),.145)}for(let P=0;P<4;P++){const S=290.48+P*.53;n(v,S,i0(22.5,S-272.5)+.23,.152,.59,64)}n(b,294.08,6.53,.59,2.24,48),n(m,294.65,6.12,.19,1.72,48),o0(x,[[292.22,6.31],[295,5.3],[307,4.26],[336,3.98]],48);for(let P=0;P<10;P++){const S=306+P*3.1;n(P%3===0?x:M,S,5.01,.21,1.19,40);for(let z=0;z<20;z++){const R=z*d/20;o(v,t(R,4.78,S),t(R,4.78,S+3.1),.11),o(b,t(R,4.68,S+3.1),t(R+d/20,4.68,S),.077),o(x,t(R,4.78,S),t(R+d/20,4.78,S+3.1),.096)}}for(let P=0;P<28;P++){const S=P*d/28;o(x,t(S,5.47,348.51),t(S,7.14,350.04),.087),o(M,t(S,5.16,306.02),t(S,5.16,307),.11)}n(m,307,5.22,.1,.17,40),d0(i,t(0,0,342),8,-8,-3.7,7,40);for(let P=0;P<6;P++){const S=338.3+P*1.29;o0(P===2||P===4?C:Y[P*5%9],[[S,i0(8,S-342)],[S+1.29,i0(8,S+1.29-342)]],40),n(v,S,i0(8,S-342)+.04,.096,.16,40);for(let z=0;z<24;z++){const R=z*d/24;o(x,t(R,i0(8,S-342),S),t(R,i0(8,S+1.29-342),S+1.29),.08)}}d0(i,t(0,0,342),8,4.04,8,6,40),n(b,348.08,5.81,.84,2.38,36);for(const[P,S,z,R]of[[348.5,375,3.02,2.49],[375,399,1.69,1.53],[399,436,1.36,1.11],[436,464,.91,.57],[464,467.95,.52,.39]]){l0(M,t(0,0,P),t(0,0,S),z*.85,R*.85,16);const F=Math.ceil((S-P)/3.44),$=(X,A)=>t(d*(X+.5)/8,z+(R-z)*A/F,P+(S-P)*A/F);for(let X=0;X<F;X++)for(let A=0;A<8;A++)o(b,$(A,X),$(A+1,X),.132),o(A%2?m:v,$(A,X),$(A,X+1),.202),o(M,$(A,X),$(A+1,X+1),.099)}n(M,374.6,3.81,.68,2.53,8),n(x,398.9,3.47,.55,2.43,24),n(W,467.3,.55,.7,.54,12)}function q1({beam:o,rim:n,band:l,face:a,point:t,rise:e,finish:c}){const u=3.9091954022988507,s=Math.PI*2,f=c(15001312,9593141),r=c(15328989,16037980),d=c(11451587),p=c(8952483),h=c(3754839),g=c(1582901),x=c(16183008,16037224),i=c(16774876,16767872),m=c(12828338,15972448),M=c(4808048,7685145),v=c(4873319),b=c(12040892,8999202),k=c(1783628,264977,!0),y=[4812929,5600649,4351872,5140872,6521235,4021619].map(J=>c(J,0,"window")),w=[2442592,2637907,4349302,3231593].map(J=>c(J,0,"window")),D=[0,s/4,s/2,3*s/4],W=[-1,1],L=(J,K,E)=>t(0,J,E,K),C=[[16,30.6,32.48,4.16,10.52,8.02],[14,29.73,31.5,3.89,10.41,7.92],[12,28.84,30.52,3.63,10.3,7.82],[10,27.9,29.54,3.36,10.19,7.72],[8,26.97,28.45,3.05,10.08,7.62],[7,26.02,27.21,2.72,9.97,7.52],[6,25.15,25.68,2.32,9.86,7.42],[5,24.24,24.15,1.86,9.75,7.32],[4,23.32,22.63,1.37,9.64,7.22],[3,22.41,21.1,.92,9.53,7.12],[2,21.5,19.58,.48,9.42,7.02],[2,20.6,18.04,.16,9.31,6.92]],j=(J,K,E)=>J.clone().lerp(K,E),N=(J,K)=>J.clone().multiplyScalar(1+K/Math.hypot(J.x,J.z)).setY(J.y),U=(J,K,E,e0,H=!1)=>a(J,K,E,e(E,e0),e(K,e0),H),Y=(J,K,E,e0)=>o(J,K,e(K,E),e0);function c0(J,K,E){const[,e0,H,P,S,z]=C[J],R=Math.min(H-1.82,e0-2.85),F=[[e0,e0-P],[e0,S+2.38],[e0-2.38,S],[R,S],[R,z+.68],[H-.34,z+.68],[H+.06,z],[H+.06,z*.74]],$=F.map(([X,A])=>[X,-A]);for(let X=-5;X<=5;X++)$.push([H-(Math.abs(X)%2?.78:.01),z*.74*X/6]);return $.push(...F.reverse(),[e0-P,e0]),$.map(([X,A])=>t(K,X,E,A))}function o0(J,K,E,e0,H,P){const S=N(K,H),z=N(E,H);U(h,K,S,e0,P),U(J,S,z,e0,P),U(p,z,E,e0,P),a(d,e(K,e0),e(S,e0),e(z,e0),e(E,e0),P)}function l0(J,K,E,e0,H){const S=N(J,.32),z=N(K,.32);if(U(g,e(S,-.91),e(z,-.91),.48,!1),U(H>=5?i:r,e(S,-.43),e(z,-.43),.46,!1),a(b,e(S,.03),e(z,.03),e(e0,.03),e(E,.03),!1),H<5)return;const R=N(S,-.23),F=N(z,-.23);U(d,e(R,.032),e(F,.032),.206,!0),a(f,e(S,.24),e(z,.24),e(F,.24),e(R,.24),!0),U(p,S,z,.24,!0)}let i0=0;for(const[J,[K]]of C.entries()){const E=K*u,e0=i0+E;for(const H of D){const P=c0(J,H,i0),S=J<C.length-1?c0(J+1,H,e0):P.map(z=>N(e(z,E),-2.6));for(let z=0;z<P.length-1;z++){const R=P[z],F=P[z+1],$=R.distanceTo(F),X=z>=7&&z<=18,A=z===0||z===25,O=X?w[(z+J*2)%4]:z===2||z===23||z===3||z===22?k:y[(J+z*3)%y.length];U(O,R,F,E);for(let Q=1;Q<=K;Q++){const Z=Q*u,q=N(e(R,Z-.176),.069),_=N(e(F,Z-.176),.069);if(U(Q===K||A?d:p,q,_,.146,!0),!X&&$>=1.4){const T=N(e(R,Z-.67),.036),V=N(e(F,Z-.67),.036);U(h,T,V,.489,!0)}}const B=Math.max(1,Math.round($/1.47));for(let Q=1;Q<B;Q++){const Z=Q/B,q=A&&Q%3===0,_=(q?.164:.066)/$;o0(q?f:d,j(R,F,Z-_),j(R,F,Z+_),E,q?.35:.154,!q)}if(X)z%2===1?Y(J>=7?r:f,N(R,.113),E,.295):Y(h,N(R,.048),E,.125);else{const Q=[0,1,5,6,19,20,24,25].includes(z),Z=Q?.524:.192;if(Y(Q?J>=6?i:r:d,N(R,.161),E,Z),Q&&$>.89){const q=Math.min(.14,.235/$),_=Math.min(.68,.714/$);o0(J>=6?m:f,j(R,F,q),j(R,F,_),E,.396,!1)}}if(l0(e(R,E),e(F,E),S[z],S[z+1],J),J>=8&&(A||z===1||z===24)){const Q=N(e(R,E+.598),-.142),Z=N(e(F,E+.598),-.142);o(d,Q,Z,.079);for(let q=0;q<B;q+=2)Y(p,e(j(Q,Z,q/B),-.582),.586,.095)}}for(const z of[6,20]){const R=P[z],F=z===6?-1:1,$=e(N(R,.176),.07),X=$.clone().add(t(H,0,0,F*.395));Y(f,X,E-.07,.312),Y(J>5?x:r,N($,.087),E-.07,.162)}if(J===11)for(let z=0;z<P.length-1;z++){const R=S[z],F=S[z+1];a(v,R,F,t(H,0,e0),t(H,0,e0),!1)}}i0=e0}const d0=i0;for(const J of D.slice(0,3)){const E=c0(10,J,340.1),e0=[E[0],E[1],t(J,21.5,340.1,-8.6),t(J,21.5,340.1,8.6),E[25],E[26]];for(let H=0;H<e0.length-1;H++){const P=e0[H],S=e0[H+1],z=N(P,1.395),R=N(S,1.395);a(k,P,S,R,z,!1),o(f,z,R,.127,.185),o(d,e(z,1.164),e(R,1.164),.085);const F=Math.ceil(z.distanceTo(R)/2.4);for(let $=0;$<F;$++)Y(d,j(z,R,$/F),1.17,.081)}}let v0=d0;for(const[J,[K,E,e0]]of[[16.13,6.92,4],[12.51,6.54,3],[8.86,5.64,2]].entries()){for(const H of D){const P=[[-K,0],[-e0-1.27,0],[-e0-.16,-1.09]];for(let z=-e0;z<=e0;z++)P.push([z,-1.09-(Math.abs(z)%2?.897:0)]);P.push([e0+.16,-1.09],[e0+1.27,0],[K,0]);const S=v0+E;for(let z=0;z<P.length-1;z++){const[R,F]=P[z],[$,X]=P[z+1],A=t(H,K+F,v0,R),I=t(H,K+X,v0,$);U(z%2?k:w[0],A,I,E);const O=e(A,E),B=e(I,E);a(v,O,B,t(H,0,S),t(H,0,S),!1);const Q=Math.max(1,Math.round(A.distanceTo(I)/1.26));for(let T=0;T<Q;T++){const V=j(A,I,T/Q);if(Y(T%2?d:r,N(V,.135),E,T%2?.187:.297),T%2===0){const r0=N(e(V,E),-.114);Y(p,r0,1.024,.094),o(i,e(r0,.912),e(r0,1.085),.252,.186)}}for(let T=1;T<11;T++)U(T%3?p:f,N(e(A,E*T/12),.118),N(e(I,E*T/12),.118),T%3?.115:.182,!0);U(g,N(e(O,-.68),.179),N(e(B,-.68),.179),.47),U(i,N(e(O,-.269),.257),N(e(B,-.269),.257),.361);const Z=N(O,-.114),q=N(B,-.114);a(f,e(Z,.092),e(q,.092),N(e(B,.092),.257),N(e(O,.092),.257)),o(f,e(Z,1.024),e(q,1.024),.099),o(d,e(Z,.6),e(q,.6),.074),o(p,e(Z,.21),e(q,.21),.151);const _=Math.max(1,Math.floor(A.distanceTo(I)/1.3));for(let T=0;T<_;T++){const V=j(A,I,T/_),r0=j(A,I,(T+1)/_);a(T%2?v:h,N(e(V,.044),-.24),N(e(r0,.044),-.24),N(e(r0,.044),-.98),N(e(V,.044),-.98),!0),o(p,N(e(V,.066),-.24),N(e(V,.066),-.98),.063)}}if(J<2){const z=(F,$,X)=>t(H,K-F,S+X,$),R=K-1.97;o(g,z(1.97,R-.94,.125),z(1.97,R+.94,.125),1.96,.247);for(let F=-1;F<=1;F+=2){const $=R+F*.478;o(d,z(1.97,$-.445,.586),z(1.97,$+.445,.586),1.72,.85),o(h,z(1.97,$-.371,1.022),z(1.97,$+.371,1.022),1.55,.072);for(let X=-4;X<=4;X++)o(p,z(1.97+X*.16,$-.371,1.068),z(1.97+X*.16,$+.371,1.068),.064)}for(const F of W){o(p,z(2.62,F*(R-1),.204),z(2.62,F*(e0+1),.204),.46,.326);for(let $=e0+2;$<R-1.79;$+=1.07)o(h,z(2.57,F*$,.381),z(2.57,F*($+.857),.381),1.2,.182),o(d,z(2.57,F*$,.611),z(2.57,F*($+.857),.611),1.04,.318),o(g,z(2.57,F*($+.157),.781),z(2.57,F*($+.7),.781),.729,.054)}}if(J===0){for(const R of[-.36,.36])o(p,t(H,17.473+R,v0+.154,-12),t(H,17.473+R,v0+.154,12),.129);for(let R=-5;R<=5;R++)o(h,t(H,17.473-.56,v0+.092,R*2.3),t(H,17.473+.56,v0+.092,R*2.3),.114);o(d,t(H,17.473,v0+.417,6.13),t(H,17.473,v0+.417,9.45),1.08,.697),Y(h,t(H,17.473,v0+.578,8.31),1.65,.814),o(f,t(H,17.473,v0+2.23,8.31),t(H,20.66,v0+3.65,15.68),.505,.445)}}v0+=E}for(const J of D){const K=v0,E=381,e0=P=>7.556-3.554*(P-K)/(E-K),H=(P,S)=>t(J,e0(S)*(1-.155*(1-Math.min(1,Math.abs(P)*4))),S,e0(S)*P);for(let P=-6;P<6;P++){const S=P/6,z=(P+1)/6;a(M,H(S,K),H(z,K),H(z,E),H(S,E),!1),o(P%3===0?x:f,H(S,K),H(S,E),P%3===0?.29:.163);for(let R=0;R<14;R++){const F=K+(E-K)*R/14;a(R%3===0?r:d,N(H(S,F),.105),N(H(z,F),.105),N(H(z,F+.198),.105),N(H(S,F+.198),.105),!0)}}for(const P of W){const S=(z,R,F=0)=>t(J,2.42+z*(.69+1.19*R)+F,378.8+14.04*R+z*(.22+1.92*R),P*(.94+z*(2.17+1.19*R)));P===1&&(a(h,S(0,1),S(1,1),t(J,.94,392.84,2.42),t(J,.94,392.84,.94)),Y(i,S(1,1),1.104,.149)),a(M,S(0,0),S(1,0),S(1,1),S(0,1),!1);for(let z=0;z<=(P===1?3:2);z++)o(z===3?x:d,S(z/3,0),S(z/3,1),.255);for(let z=0;z<11;z++){const R=z/11;o(z%3?d:r,S(0,R,.137),S(1,R,.137),.15)}o(f,S(0,1),S(1,1),.234)}}for(const[J,K,E,e0,H]of[[375.43,3.45,383.56,2.92,12],[383.56,2.92,391.57,2.13,11],[391.57,2.13,400.51,1.475,10],[400.51,1.475,413.86,.782,12],[413.86,.782,420.493,.217,6]]){l(h,12,P=>[t(P,K*.782,J),t(P,e0*.782,E)]);for(let P=0;P<8;P++){const S=s*P/8;o(P%2?m:i,t(S,K,J),t(S,e0,E),J<399?.213:.143);for(let z=0;z<H;z+=2){const R=z/H,F=Math.min(1,(z+2)/H);o(d,t(S,K+(e0-K)*R,J+(E-J)*R),t(S+s/8,K+(e0-K)*F,J+(E-J)*F),.087)}}for(let P=0;P<H;P++){const S=P/H;n(P%4?f:i,J+(E-J)*S,K+(e0-K)*S+.061,.134,.445,12)}}o(i,L(0,0,419),L(0,0,420.5),.44);for(const[J,K,E,e0,H]of[[0,5.78,-86.47,-25,61.7],[5.78,21.84,-85.67,-25,60.48],[21.84,26.46,-82,-27,57.4]]){const P=[L(E,-H,J),L(e0,-H,J),L(e0,H,J),L(E,H,J)];for(let S=0;S<4;S++){const z=P[S],R=P[(S+1)%4],F=K-J;U(k,z,R,F);const $=Math.ceil(z.distanceTo(R)/2.32);for(let X=0;X<$;X++)Y(d,j(z,R,X/$),F,.19);for(let X=F;X>0;X-=4.014)o(X===F?r:d,e(z,X),e(R,X),.713,.396);for(let X=1;X<4;X++)U(p,N(e(z,F-X*.425),.092),N(e(R,F-X*.425),.092),.133,!0)}a(v,...P.map(S=>e(S,K-J)),!1)}for(const J of W)for(let K=0;K<5;K++){const E=L(-72.8,J*(13.66+8.9*K),26.44);o(d,E,e(E,1.3),6.1,6.54),l(h,16,e0=>[t(e0,2.54,1.4).add(E),t(e0,.12,1.4).add(E)]);for(let e0=0;e0<8;e0++)o(d,t(e0*s/8,.32,1.45).add(E),t(e0*s/8+.15,2.26,1.45).add(E),.379,.156)}for(const J of W){for(let K=0;K<16;K++){const E=(e0,H)=>t(J*s/4,H,5.289+3.102*Math.sin(Math.PI*e0/16),8.32*Math.cos(Math.PI*e0/16));a(k,E(K,32),E(K+1,32),E(K+1,46.9),E(K,46.9),!1),o(d,E(K,32),E(K,46.9),.151),o(r,E(K,46.9),E(K+1,46.9),.298)}for(const K of W)Y(f,t(J*s/4,45.663,0,K*8.3),5.652,.697)}}const _1=`uniform float uTime, uNight;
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
`,R1=`uniform sampler2D uSummerSky;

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
`,he=_1.replace("/* SKY */",R1),Wt=2*Math.PI,de=(o,n,l,a=0)=>new u0(n*Math.cos(o)-a*Math.sin(o),l,-n*Math.sin(o)-a*Math.cos(o)),F1=(o,n)=>new u0(o.x,o.y+n,o.z),vt=o=>[o>>16,o>>8&255,o&255],J0=(o,n=0,l=!1)=>[...vt(o),...vt(n),l==="spiral"?96:l==="ruby"?128:l==="window"?192:l?255:0],ee=J0(10925247),B1=J0(14935522),X0=J0(6584454),je=J0(2571596),E1=J0(8360348),Ge=J0(12047071,4904191),G1=J0(16315363,16770237);function V1(){const o=[],n=[],l=[],a=[],t=[],e=[],c=new u0,u=new u0,s=new u0;function f(g,x,i,m,M,v=x.distanceToSquared(M)<.14){const b=o.length/3;s.crossVectors(c.subVectors(i,x),u.subVectors(M,x)).normalize().multiplyScalar(127);for(const w of[x,i,m,M])o.push(w.x,w.y,w.z),n.push(Math.round(s.x),Math.round(s.y),Math.round(s.z)),l.push(g[0],g[1],g[2],g[6]),a.push(g[3],g[4],g[5]);const k=g[3]!==0&&g[6]===0;(v&&!k?e:t).push(b,b+1,b+2,b,b+2,b+3)}function r(g,x,i,m,M=m){const v=i.clone().sub(x),b=Math.abs(v.x)+Math.abs(v.z)<1e-6?new u0(1,0,0):new u0(v.z,0,-v.x),k=new u0().crossVectors(b,v).setLength(M*.5);b.setLength(m*.5);const y=x.clone().sub(b).sub(k);b.multiplyScalar(2),k.multiplyScalar(2);const w=[y,y.clone().add(b),y.clone().add(b).add(k),y.clone().add(k)],D=w.map(L=>L.clone().add(v)),W=Math.max(m,M)<.37;f(g,...w,W),f(g,...D,W);for(let L=0;L<4;L++){const C=(L+1)%4;f(g,w[L],w[C],D[C],D[L],W)}}function d(g,x,i){let m=i(0);const M=m.every((v,b)=>b===0||v.distanceToSquared(m[b-1])<.14);for(let v=1;v<=x;v++){const b=i(v%x*Wt/x);for(let k=1;k<m.length;k++)f(g,m[k-1],b[k-1],b[k],m[k],M);m=b}}function p(g,x,i,m,M,v=96){d(g,v,b=>[de(b,i-M,x),de(b,i,x),de(b,i,x+m),de(b,i-M,x+m)])}function h(g){const x=new G0;return x.setIndex(t.concat(e)),x.userData.broadCount=t.length,x.setAttribute("position",new y0(o,3)),x.setAttribute("normal",new Vt(n,3,!0)),x.setAttribute("paint",new Pe(l,4,!0)),x.setAttribute("lamp",new Pe(a,3,!0)),x.computeBoundingBox(),x.computeBoundingSphere(),new K0(x,g)}return{beam:r,face:f,band:d,rim:p,mesh:h}}function O1({beam:o,face:n}){const l=.1385*Wt,a=(c,u,s)=>de(l,c,s,u),t=c=>42.2-35.08*(c/492)**1.754,e=c=>18.12+(c-436)*.214;for(const c of[-1,1]){const u=(s,f,r)=>a(c*(e(s)-r),f*t(s),s);for(let s=0;s<12;s++){const f=436+s*4;n(s%2?X0:ee,u(f,-.95,.09),u(f,.95,.09),u(f+4,.95,.09),u(f+4,-.95,.09));for(let r=-3;r<=3;r++){const d=r/3.28;o(ee,u(f,d,.2),u(f+4,d,.2),.16)}for(const r of[-1,1]){o(je,u(f,r*.8,.17),u(f+4,r*.8,.17),.48,.32),o(Ge,u(f,r*.8,.36),u(f+4,r*.8,.36),.15);const d=(p,h)=>a(c*le.lerp(e(p),42.2-t(p),h),r*(t(p)+.17),p);for(let p=1;p<4;p++)o(X0,d(f,p/4),d(f+4,p/4),.14);o(ee,d(f,.03),d(f,.97),.28,.26)}if(o(X0,u(f+.12,-.98,.24),u(f+.12,.98,.24),.43,.22),s%3===0)for(let r=0;r<3;r++)o(je,u(f+.56+.32*r,-.66,.19),u(f+.56+.32*r,.66,.19),.29,.15)}for(let s=1;s<=3;s++){const f=c*(t(484)*s/3.3);o(s===3?Ge:ee,a(-28.6,f,483.83),a(28.6,f,483.83),.21,.36)}for(const s of[432.24,434.91,485.28,490.34]){const f=c*(t(s)+.26),r=42.2-t(s);o(je,a(-r,f,s),a(r,f,s),.34,.39),o(s>485?G1:Ge,a(-r,f+c*.22,s),a(r,f+c*.22,s),.17,.18)}for(let s=0;s<16;s++){const f=175+s*16,r=(d,p)=>a(p*(42.2-t(d)),c*(t(d)+.17),d);for(let d=-5;d<=5;d++)o(d%2?X0:ee,r(f,d/6),r(f+16,d/6),.14,.23)}}for(const c of[436,492]){const u=c===436?17.94:34.24,s=t(c)-.48,f=c===436?12:22;for(let r=0;r<f;r++){const d=((r+.5)*2/f-1)*u,p=u*2/f-.086;o(r%3===1?X0:E1,a(d,-s,c+.11),a(d,s,c+.11),p,.13);for(const h of[-1,1]){o(ee,a(d,h*s,c+1.17),a(d,h*s,c+.14),.11),o(je,a(d,h*(s-1.73),c+.29),a(d,h*(s-.49),c+.29),p*.78,.2);for(let g=1;g<5;g++){const x=d+p*(g-2.5)*.155;o(X0,a(x,h*(s-1.74),c+.41),a(x,h*(s-.44),c+.41),.16,.1)}}}for(let r=-3;r<=3;r++){const d=r*(s-1.98)/3;o(X0,a(-u,d,c+.195),a(u,d,c+.195),.11,.055)}for(const r of[-1,1]){for(const d of[.67,1.19])o(B1,a(-u,r*s,c+d),a(u,r*s,c+d),.11);o(X0,a(-u,r*1.94,c+.32),a(u,r*1.94,c+.32),.29,.31),o(ee,a(-u,r*1.94,c+.5),a(u,r*1.94,c+.5),.42,.1)}}}function Y1(o){const n=o?.geometry;if(!n?.index)return;o.updateWorldMatrix(!0,!1);const l=n.index.array,a=n.getAttribute("position"),t=new u0,e=new Uint8Array(a.count);for(let u=0;u<a.count;u++)t.fromBufferAttribute(a,u).applyMatrix4(o.matrixWorld),e[u]=t.y>120&&(t.x+451.5)**2+(t.z+431.5)**2<256;let c=0;for(let u=0;u<l.length;u+=3)e[l[u]]&&e[l[u+1]]&&e[l[u+2]]||(l[c++]=l[u],l[c++]=l[u+1],l[c++]=l[u+2]);n.setDrawRange(0,c),n.index.needsUpdate=!0}function X1(o,n,l){Y1(l.Local);const a=new C0({side:q0,uniforms:n,vertexShader:`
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
      }`,fragmentShader:he+`
      uniform sampler2D uDepth, uEnv;
      uniform float uTexel;
      ${L1}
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
      }`}),t=[["Business",0,0,W1],["Waterfront",0,0,I1],["Pearl",-451.5,431.5,N1],["JinMao",133,-82.8,q1],["SWFC",289.4,-157.45,O1],["Shanghai",120.6,-269,U1]].map(([e,c,u,s])=>{const f=V1();s({...f,point:de,rise:F1,finish:J0});const r=f.mesh(a);r.name=e+"Details",r.position.set(c,c===0?0:4,-u),r.updateMatrix(),r.matrixAutoUpdate=!1,o.add(r);const d=e!=="SWFC";return d&&l[e]&&(l[e].visible=!1),{mesh:r,name:e,complete:d,level:2}});return(e,c)=>{const u=405*c.projectionMatrix.elements[5];for(const s of t){const{mesh:f,name:r,level:d}=s,{x:p,z:h}=f.position,g=f.geometry.boundingBox,x=c.position.y-f.position.y,i=Math.max(0,x-g.max.y,g.min.y-x),m=u/Math.max(1,Math.hypot(c.position.x-p,c.position.z-h,i)),M=c.userData.filming||p===0?2:m<(d===0?1.34:1.18)?0:m<(d===2?1.82:2.04)?1:2;M!==d&&(s.level=M,f.geometry.setDrawRange(0,M===2?1/0:f.geometry.userData.broadCount)),f.visible=(s.complete||M>0)&&!(c.userData.inside&&r==="Shanghai")}}}function Z1(){const o=document.createElement("canvas");o.width=512,o.height=512;const n=o.getContext("2d");let l=37;const a=()=>(l=Math.imul(48271,l)>>>0)/4294967296;for(let e=0;e<4;e++){n.save(),n.translate(128+e%2*256,128+Math.floor(e/2)*256);for(let c=0;c<34;c++){const u=a()*Math.PI*2,s=26+75*a(),f=s*Math.cos(u),r=s*Math.sin(u);n.strokeStyle="#767676",n.lineWidth=2.5,n.beginPath(),n.moveTo(0,27),n.quadraticCurveTo(f*.7,r*.34,f,r),n.stroke();for(let d=0;d<12;d++){const p=a()*.62+.36,h=Math.round(132+114*a());n.fillStyle="rgb("+[h,h,h]+")",n.beginPath(),n.ellipse(f*p+a()*22-11,27*(1-p)+r*p+a()*22-11,7+a()*8,3+a()*4,u+(a()-.5)*1.97,0,Math.PI*2),n.fill()}}n.restore()}const t=new tt(o);return t.flipY=!1,t}function H1(o,n,l,a,t){const e=new DataView(l),c=[],u=[];function s(d,p,h,g,x){const i=Math.hypot(d+374.05,h+238.13);p>8&&i>50&&i<66.5||(c.push(d,p,h),u.push(g,x))}for(let d=0;d<e.byteLength;d+=6){const p=e.getUint8(d+5);s(e.getUint16(d,!0)/32-1e3,e.getUint8(d+4)/10,1e3-e.getUint16(d+2,!0)/32,(p&31)*.135,(p>>5)/4)}const f=new u0;for(const d of[a.Groves,a.Green]){d.updateMatrix();const p=d.geometry.attributes.position;for(let h=0;h<p.count;h++)f.fromBufferAttribute(p,h).applyMatrix4(d.matrix),f.x>-563&&f.x<-146&&f.z>-520&&f.z<-64&&s(f.x,f.y,f.z,2.17+h%11*.163,h*13%43/46)}for(const[d,p,h,g,x]of t)c.push(d,p,h),u.push(g,x);const r=new G0;r.setAttribute("position",new y0(c,3)),r.setAttribute("leafSize",new y0(u,2)),o.add(new Je(r,new C0({uniforms:{...n,uLeaf:{value:Z1()}},vertexShader:`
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
      }`})))}const ne=10.613,ht=-374.05,xt=-238.13,se=Math.PI*2,{sin:j0,cos:E0,acos:$1,atan2:K1,min:pt,max:De}=Math,ce=o=>o-Math.floor(o),z0=0,M0=1,It=2,Ut=8,me=12,te=0,Ve=1,Z0=2,H0=3,xe=4,$0=5,Q1=6,F0=7,mt=8,pe=9,gt=10,Lt=39,Ie=50,Nt=[["28384f 32435d 414654","223149 29384e 383d4d","513531 352f31"],["e5b798 6a8e93 c75346","f3e9d7 3b4859 5b504c","86482e 453132"],["b44635 f1b84e 427282","465774 38465b 55514c","213949 3b3743"],["fcf3e4 99babe e2bd61","6b91ad 3b5568 945d51","b27440 9f573a"],["eff5f8 b8cedf c7ddec","263549 49494e 31333e","46322d 2c3540"],["a53837 1d7172 f3e9df","e9dfd1 323f55 366084","d7b487 754636"]];function yt(o,n){const l=o%2===1,a=o<2,t=o===2,e=o===3,c=o===0||o===4,u=o===5||t,s=[],f=[],r=[];function d(M,v,b,k=12,y=0,w=0){n||(k=5);let D=s.length/3;for(let W=0;W<b.length;W++){const[L,C,j,N,U=0,Y=1]=b[W];for(let c0=0;c0<k;c0++){const o0=se*c0/k;if(s.push(C+j*E0(o0),L,y+U+N*j0(o0)),r.push(M,v,Y,w),W){const l0=D+(W-1)*k+c0,i0=D+(W-1)*k+(c0+1)%k;f.push(l0,l0+k,i0,i0,l0+k,i0+k)}}}for(let W=1,L=D+k*(b.length-1);W<k-1;W++)f.push(D,D+W,D+W+1,L,L+W+1,L+W)}function p(M,v,b,k,y,w,D,W,L=8,C=0){const j=[];for(let N=0;N<=L/2;N++){const U=Math.PI*(2*N/L-.5);j.push([k+D*j0(U),b,w*E0(U),W*E0(U)])}d(M,v,j,L,y,C)}function h(M,v,b,k,y,w=y,D=0){const W=new u0().subVectors(k,b).normalize(),L=new u0(0,0,1);Math.abs(W.z)>.93&&L.set(1,0,0),L.cross(W).normalize();const C=new u0().crossVectors(L,W),j=s.length/3;for(let N=0;N<6;N++){const U=N*se/6,Y=L.clone().multiplyScalar(E0(U)).addScaledVector(C,j0(U));s.push(b.x+Y.x*y,b.y+Y.y*y,b.z+Y.z*y,k.x+Y.x*w,k.y+Y.y*w,k.z+Y.z*w),r.push(M,v,1,D,M,v,1,D);const c0=j+2*N,o0=j+2*((N+1)%6);f.push(c0,c0+1,o0,o0,c0+1,o0+1)}}function g(M,v,b,...k){for(let y=1;y<k.length;y++)h(M,v,new u0(...k[y-1]),new u0(...k[y]),b)}function x(M,v,...b){const k=s.length/3;b.forEach((y,w)=>{s.push(...y),r.push(M,v,1,.08),w>1&&f.push(k,k+w-1,k+w)})}const i=l?.179:.202;if(d(z0,Ve,[[-.086,-.004,.078,.123],[-.014,-.008,.112,.155],[.084,0,.096,.129]]),d(z0,te,n?[[a?-.028:.042,-.004,.138,.196,0,.88],[.074,-.001,.135,.176],[.111,.004,.115,.148,0,.9],[.132,0,.121,.152],[.205,.006,.114,l?.136:.154],[.317,.008,.129,i*.9],[.369,.002,.123,i*.944],[.445,-.007,.106,i],[.486,-.013,.086,i*.93],[.526,-.016,.072,.096,0,.84],[.534,-.017,.061,.068,0,.69]]:[[a?-.028:.042,0,.134,.184],[.455,0,.112,.199],[.52,0,.073,.093]],16),d(z0,Z0,[[.495,0,.059,.066],[.609,.016,.052,.058,0,.79]],10),d(M0,Z0,n?[[.004,.052,.035,.038,0,.77],[.021,.029,.068,.055],[.04,.021,.077,.069],[.055,.016,.084,.073],[.092,.013,.092,.08],[.108,.009,.09,.079,0,.91],[.129,.008,.093,.082],[.163,.003,.091,.079],[.196,-.012,.07,.069],[.22,-.01,.04,.041]]:[[0,.035,.048,.051],[.114,0,.098,.085],[.175,0,.09,.081]],16),d(M0,H0,n?[[l?-.011:.038,-.056,.038,.062],[.1,-.035,.078,.085],[.144,-.011,.111,.092],[.177,-.005,.114,.091],[.204,-.005,.099,.081],[.228,-.011,.068,.059],[.236,-.016,.025,.025]]:[[.088,-.026,.074,.09],[.151,0,.102,.095],[.234,-.013,.066,.06]],16,0,.17),n){d(M0,Z0,[[.065,.096,.007,.013],[.078,.106,.012,.013],[.121,.093,.006,.009]],8),p(M0,mt,.097,.045,0,.003,.0028,.017),g(M0,mt,.0012,[.095,.046,-.018],[.099,.044,0],[.095,.046,.018]);const M=[1,2,3].includes(o);for(const v of[-1,1])p(M0,Z0,-.006,.085,v*.081,.018,.03,.011),l&&p(M0,pe,-.005,.056,v*.086,.006,.008,.006,8,.9),p(M0,H0,.042,.121,v*.069,.034,.05,.013),M?(p(M0,F0,.102,.101,v*.039,.011,.025,.032,12,.81),g(M0,pe,.003,[.105,.104,0],[.105,.104,v*.014]),g(M0,F0,.004,[.103,.11,v*.063],[.087,.112,v*.08],[-.018,.108,v*.085])):(p(M0,H0,.095,.099,v*.033,.005,.0039,.008),g(M0,H0,.003,[.099,.117,v*.016],[.093,.119,v*.038],[.082,.116,v*.053])),(o===1||e)&&d(M0,H0,[[-.074,-.042,.029,.014,v*.075],[-.021,-.043,.073,.035,v*.067],[.069,-.02,.081,.026,v*.068],[.146,-.017,.091,.029,v*.064],[.188,0,.073,.028,v*.048]],10,0,.2);if(o===5)p(M0,H0,-.11,.162,0,.06,.055,.058),d(M0,H0,[[-.073,-.156,.018,.016],[-.015,-.164,.051,.052],[.098,-.139,.039,.041],[.169,-.109,.042,.049]],10),d(M0,te,[[.115,-.14,.043,.049],[.134,-.134,.044,.049]]);else if(t||e){const v=e?xe:te;d(M0,v,[[.14,0,.117,.103],[.194,0,.112,.095],[.231,-.01,.096,.081],[.248,-.017,.045,.046]],18),e?(d(M0,v,[[.123,-.004,.186,.169],[.132,-.004,.186,.169],[.158,0,.108,.101]],24),d(M0,F0,[[.153,0,.119,.105],[.18,0,.116,.101]],18)):p(M0,te,.104,.139,0,.093,.008,.089,14)}else p(M0,H0,.047,.174,-.028,.072,.046,.057,12,.2);if(u)d(z0,$0,[[.504,0,.097,.098],[.524,0,.072,.078]],12);else{d(z0,$0,[[.481,.004,.102,.118],[.538,.003,.078,.081]],14);for(const v of[-1,1])x(z0,$0,[.056,.538,v*.061],[.094,.514,v*.011],[.117,.429,v*.054]),a&&(x(z0,te,[.058,.512,v*.096],[.089,.431,v*.124],[.087,.428,v*.099],[.099,.4,v*.125],[.133,.194,0]),g(z0,F0,.002,[.077,.497,v*.1],[.108,.393,v*.121],[.13,.226,0]),g(z0,F0,.004,[.109,.085,v*.067],[.059,.104,v*.142]));a&&(x(z0,$0,[.105,.486,-.067],[.153,.325,0],[.105,.486,.067]),x(z0,$0,[.105,.486,-.067],[.13,.369,-.039],[.153,.325,0]),x(z0,$0,[.105,.486,.067],[.13,.369,.039],[.153,.325,0])),c&&(x(z0,F0,[.112,.492,-.018],[.154,.338,-.019],[.154,.338,.019],[.112,.492,.018]),a||x(z0,F0,[.154,.338,-.019],[.154,.338,.019],[.139,.142,.027],[.139,.114,0],[.139,.142,-.027]));for(const v of[.209,.148,.077])p(z0,F0,.13,v,0,.006,.007,.007,6,.62)}if(t||o===5){d(z0,xe,[[.064,-.162,.065,.104],[.103,-.176,.082,.138],[.365,-.17,.087,.14],[.433,-.148,.073,.104],[.457,-.149,.047,.084]],14),d(z0,F0,[[.12,-.228,.055,.092],[.221,-.236,.05,.105],[.243,-.233,.039,.094]],12),p(z0,pe,-.285,.203,0,.003,.012,.021);for(const v of[-1,1])g(z0,xe,.016,[-.144,.371,v*.103],[-.067,.487,v*.125],[0,.509,v*.126],[.072,.462,v*.127],[.116,.328,v*.124],[.081,.246,v*.135],[-.107,.156,v*.142]),g(z0,F0,.005,[-.255,.233,v*.068],[-.225,.374,v*.086],[-.155,.448,v*.089])}}for(let M=0;M<2;M++){const v=It+M*3,b=v+1,k=v+2,y=Ut+M*2,w=y+1,D=M?1:-1;if(d(v,Ve,n?[[-.493,0,.053,.055],[-.445,0,.068,.067],[-.404,.002,.07,.066],[-.217,.001,.081,.074],[-.095,.003,.091,.082],[0,-.004,.087,.077],[.043,-.004,.061,.059]]:[[-.49,0,.067,.065],[.032,0,.074,.067]]),d(b,Ve,n?[[-.424,0,.054,.058],[-.401,.004,.063,.06],[-.37,0,.054,.056,0,.9],[-.335,0,.059,.055],[-.16,-.016,.066,.062],[-.094,-.009,.062,.063],[-.06,-.008,.069,.068,0,.89],[0,0,.068,.066],[.038,0,.058,.059]]:[[-.426,0,.055,.055],[.027,0,.068,.067]]),d(k,Q1,n?[[-.069,.051,.134,.055],[-.042,.052,.136,.059],[-.025,.039,.125,.054],[.006,.006,.081,.052],[.04,-.006,.063,.054],[.066,0,.046,.048]]:[[-.086,.044,.14,.059],[.041,.01,.085,.057]],14,0,.18),n){d(k,gt,[[-.087,.05,.133,.059],[-.082,.05,.143,.061],[-.058,.05,.141,.061],[-.054,.05,.131,.056]],16);for(let L=0;L<3;L++){const C=.068+L*.014,j=.015-L*.009;g(k,gt,.0025,[C,j-.01,-.035],[C+.009,j,0],[C,j-.01,.035])}}d(y,te,n?[[u||e?-.267:-.34,0,.052,.052],[u||e?-.262:-.3,0,.057,.055],[-.26,.003,.064,.061,0,.93],[-.235,-.002,.062,.059],[-.12,0,.069,.068],[-.024,0,.074,.071],[.026,0,.062,.058],[.055,0,.039,.029,-.015*D]]:[[-.352,0,.053,.053],[.035,0,.069,.068]]);const W=u||e;if(d(w,W?Z0:te,n?[[-.257,0,.036,.036],[-.198,0,.044,.04],[-.084,0,.055,.049],[-.037,0,.054,.052],[.025,0,.049,.045],[.061,0,.037,.029]]:[[-.27,0,.036,.035],[.04,0,.058,.053]]),d(w,Z0,[[-.381,.007,.029,.017],[-.355,.01,.042,.025],[-.311,.005,.044,.026],[-.269,0,.033,.028],[-.245,0,.031,.029]],8),n){p(w,Z0,.036,-.318,-.021*D,.019,.041,.015);for(let L=0;L<4;L++)p(w,Z0,.03-L*.015,-.365,-.008*D,.01,.022-.003*Math.abs(1-L),.016,6);W?d(y,$0,[[-.276,0,.066,.063],[-.246,0,.068,.067]]):d(w,$0,[[-.271,0,.038,.037],[-.25,0,.041,.04]]),M===0&&(d(w,F0,[[-.276,0,.039,.036],[-.249,0,.04,.037]]),p(w,pe,0,-.264,-.039,.018,.018,.005,8,.9))}}if(a||e){const M=o===0?.224:.169;if(d(me,xe,[[-.393,0,M*.84,.046],[-.376,0,M,.063],[-.145,0,M,.062],[-.126,0,M*.9,.041]],16),n)for(const v of[-1,1])g(me,xe,.011,[-M*.46,-.14,.023*v],[-.073,-.036,.023*v],[-.051,-.014,.023*v],[.051,-.014,.023*v],[.073,-.036,.023*v],[M*.46,-.14,.023*v]),p(me,pe,0,-.207,.065*v,.015,.019,.006,8,.9),g(me,F0,.003,[-M*.86,-.198,.036*v],[0,-.202,.065*v],[M*.86,-.198,.036*v])}const m=new St;return m.setAttribute("position",new y0(s,3)),m.setAttribute("joint",new y0(r,4)),m.setIndex(f),m.computeVertexNormals(),m}function J1(o,n,l){const a=l*17.41,t=(d,p)=>{const h=d.split(" ");return h[Math.floor(ce(a*p+.257)*h.length)]},[e,c,u]=Nt[o.type],s=(l*Ie+Lt)*4,f=o.type>1&&o.type!==4,r=[t(e,1.13),t(c,3.08),t("e1a07b f3bf97 d99d78 f4c19e eab18c",4.65),t("211d21 28252b 332527 31292a 483530",2.15),t(u,7.57),f?"eddfcd":"fcfafa",f?"c9c4bd":"352c29","223042","985244","d7ae69",f?"f4f2e8":"24212a"];for(let d=0;d<r.length;d++){const p=parseInt(r[d],16);n[s+d*4]=(p>>16)/255,n[s+d*4+1]=(p>>8&255)/255,n[s+d*4+2]=(p&255)/255}}function eo(){const o=[],n=[54.55,55.65,56.72,57.69,59.29,60.35,61.42,62.49],l=[[14.9,6.9,6.45,17.8,11.9,8.75,11.7,19.3],[6.2,17.6,12.8,6.6,15.1,9.3,5.9,10.4]],a=[1.03,1.18,1.19,1.37,1.36,1.21,1.19,1.05];for(let t=0;t<n.length;t++){const e=n[t];for(let c=0;c<18;c++){const u=t*31.26+c*7.786,s=c%9===0,f=c<9?.66:-2.34,r=s?l[c===0?0:1][t]:8+(ce(u*.29)-.5)*14,d=s?[[4,0,5,1,3,2,4,5],[3,2,4,5,0,1,4,2]][c===0?0:1][t]:Math.floor(ce(u*1.81)*6);o.push({a:f+se/18*(c%9)+r/e,r:e,dir:t<4?1:-1,speed:a[t],type:d,seed:u,size:(d%2?.952:1.013)+(ce(u*.703)-.5)*.08})}}return o}const I0=new N0,R0=new N0,U0=new N0,Oe=new u0,L0=new u0;function to(o,n,l,a,t,e,c){const{size:u,speed:s,type:f,seed:r}=l,d=n*Ie*4,p=1.22+.12*(s-1.03)+.08*ce(r*.57),h=ce(a*s/(p*u)+r*.63),g=E0(h*se),x=.892-.018*E0(2*h*se),i=-.019*j0(h*se);I0.makeRotationY(c);function m(b,k,y){const w=k.elements;for(let D=0;D<3;D++){const W=d+b*12+4*D;o[W]=w[D]*u,o[W+1]=w[4+D]*u,o[W+2]=w[8+D]*u}o[d+b*12+3]=t+y.x*u,o[d+b*12+7]=ne+y.y*u,o[d+b*12+11]=e+y.z*u}Oe.set(0,x,i).applyMatrix4(I0),R0.makeRotationY(c+g*.082).multiply(U0.makeRotationZ(-.046)),m(z0,R0,Oe),L0.set(.014,.559,0).applyMatrix4(R0).add(Oe);const v=(r>31&&r<63?.27*(f===0?1:-1):0)+.16*j0(r+a*.82)+.044*j0(r*.5+a*2);U0.makeRotationY(c+v),R0.makeRotationZ(-.066+.032*j0(r+a*1.27)),m(M0,U0.multiply(R0),L0);for(let b=0;b<2;b++){const k=b?1:-1,y=It+b*3,w=ce(h+b*.5),D=.565,W=De(0,(w-D)/(1-D)),L=j0(Math.PI*W),C=p*(D*.5-w+W*W*(3-2*W)),j=De(0,1-w/.092),N=pt(1,De(0,(w-.426)/.139)),U=w<D?.155*j-.34*N*N:-.34*E0(Math.PI*W)-.185*W-.182*j0(se*W),Y=.087*E0(U)+De(.083*j0(U),-.183*j0(U))+.042*L*L,c0=x-Y,o0=Math.hypot(C,c0),l0=$1(pt(1,o0/.872)),i0=K1(C,c0);L0.set(0,x,k*.085+i).applyMatrix4(I0),U0.multiplyMatrices(I0,R0.makeRotationZ(i0+l0)),m(y,U0,L0),L0.set(.436*j0(i0+l0),x-.436*E0(i0+l0),k*.085+i*.5).applyMatrix4(I0),U0.multiplyMatrices(I0,R0.makeRotationZ(i0-l0)),m(y+1,U0,L0),L0.set(C,Y,k*.085).applyMatrix4(I0),U0.multiplyMatrices(I0,R0.makeRotationZ(U)),m(y+2,U0,L0);const d0=b===1&&(f<2||f===3),v0=Ut+b*2,J=-.157+k*g*(d0?.1:.28),K=d0?.184:.335+.176*k*g+.201*j0(r),E=f%2?.18:.209,e0=.012+k*g*.014;L0.set(e0,x+.434,i+E*k).applyMatrix4(I0),U0.multiplyMatrices(I0,R0.makeRotationZ(J)),R0.makeRotationX(-k*(d0?.165:.098)),m(v0,U0.multiply(R0),L0);const H=e0+.302*j0(J),P=x+.434-.302*E0(J);L0.set(H,P,i+k*(E+(d0?.05:.03))).applyMatrix4(I0),U0.multiplyMatrices(I0,R0.makeRotationZ(J+K)),m(v0+1,U0,L0),d0&&(L0.set(H+.345*j0(J+K),P-.345*E0(J+K),i+E+.057).applyMatrix4(I0),m(me,U0.multiplyMatrices(I0,R0.makeRotationZ(g*.074)),L0))}}const oo=`
  uniform highp sampler2D uPose;
  uniform mat4 uSunMatrix;
  attribute float actor;
  attribute vec4 joint;
  varying vec3 albedo, N, P, sunUV;
  varying float gloss;
  void main(){
    int row=int(actor), j=int(joint.x)*3;
    vec4 x=texelFetch(uPose,ivec2(j,row),0);
    vec4 y=texelFetch(uPose,ivec2(j+1,row),0);
    vec4 z=texelFetch(uPose,ivec2(j+2,row),0);
    mat3 rot=transpose(mat3(x.xyz,y.xyz,z.xyz));
    P=rot*position+vec3(x.w,y.w,z.w);
    N=rot*normal;
    gloss=joint.w;
    albedo=texelFetch(uPose,ivec2(${Lt}+int(joint.y),row),0).rgb*joint.z;
    sunUV=(uSunMatrix*vec4(P,1.)).xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,no=`
  varying vec3 albedo, N, P, sunUV;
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
    float key=max(0.,dot(n,sun))*direct;
    vec3 lit=(.676+n.y*.137)*vec3(.87,.96,1.08)+vec3(.516,.452,.38)*key;
    float h=max(0.,dot(n,normalize(v+sun)));
    float sheen=pow(1.-abs(dot(n,v)),4.)*(.05+gloss*.18)+pow(h,31.)*(.045+.64*gloss)*direct;
    vec3 day=albedo*lit+sheen;
    if(uAnime){
      float facing=dot(n,sun)*direct;
      float bright=.36*smoothstep(-.38,-.34,facing)+.64*smoothstep(.12,.16,facing);
      day=albedo*mix(vec3(.513,.514,.744),vec3(1.21,1.095,.985),bright);
      day+=vec3(.085,.058,.13)*(1.-bright)+vec3(.028,.015,.008);
      day-=max(day-.77,0.)*.56;
      day+=vec3(1.,.879,.654)*(.065+.38*gloss)*smoothstep(.919,.925,h)*direct;
      day+=vec3(.41,.28,.23)*(1.-smoothstep(.14,.19,abs(dot(n,v))))*bright;
    }
    vec3 night=albedo*(vec3(.25,.32,.45)+vec3(.42,.267,.139)*max(0.,dot(n,vec3(.2,.84,-.5))));
    vec3 haze=mix(vec3(.823,.885,.953),vec3(.182,.253,.42),uNight);
    float d=max(0.,length(cameraPosition-P)-80.);
    gl_FragColor=vec4(mix(mix(day,night,uNight),haze,1.-exp(-d*(.000047+d*.000000055))),1.);
  }`,so=`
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
  vec2 project(vec3 p){return p.xz+(p.y-${ne})*vec2(.9077,-.43695);}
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
    shoe=vec4(heading,jointAt(4).y-${ne}-.087,jointAt(7).y-${ne}-.087);
    uvGround=root.xz+vec2(.79,-.37)+position.xy*vec2(3.25,2.55);
    vec3 coord=(uSunMatrix*vec4(root,1.)).xyz*.5+.5;
    light=smoothstep(-.0001,.0001,texture2D(uDepth,coord.xy).r-coord.z+uTexel);
    gl_Position=projectionMatrix*viewMatrix*vec4(uvGround.x,${ne+.003},uvGround.y,1.);
  }`,ao=`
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
    float sun=(1.-smoothstep(-.016,.044,edge))*light*(1.-uNight);
    gl_FragColor=vec4(.047,.091,.145,.31*sun+.364*ao);
  }`;function co(o,n){const l=eo(),a=new Float32Array(l.length*Ie*4);l.forEach((g,x)=>J1(g,a,x));const t=new ot(a,Ie,l.length,Ot,Yt),e={...n,uPose:{value:t}},c=new C0({uniforms:e,vertexShader:oo,fragmentShader:no,side:q0}),u=new we;u.name="Pedestrians",o.add(u);function s(g,x,i){const m=new Xt(new Float32Array(l.length),1);m.setUsage(ie),g.setAttribute("actor",m),g.instanceCount=0;const M=new K0(g,x);return M.frustumCulled=!1,M.name=i,M.visible=!1,u.add(M),M}const f=Nt.map((g,x)=>s(yt(x,!0),c,"明珠环 · 行人 "+x)),r=s(yt(0,!1),c,"明珠环 · 远景"),d=new St().copy(new be(1,1)),p=s(d,new C0({uniforms:e,vertexShader:so,fragmentShader:ao,transparent:!0,depthWrite:!1,side:q0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,forceSinglePass:!0}),"明珠环 · 足影");function h(g,x){const i=g.geometry;i.attributes.actor.array[i.instanceCount++]=x}return function(x,i){const m=i.position;if(u.visible=Math.hypot(ht-m.x,xt-m.z,ne-m.y)<1500,!!u.visible){for(const M of u.children)M.geometry.instanceCount=0;for(let M=0;M<l.length;M++){const v=l[M],{r:b,a:k,dir:y,speed:w,seed:D}=v,W=k+y*x*w/b,L=b+.084*j0(D+x*.63)+.029*j0(D*9+x*.3),C=ht+L*E0(W),j=xt-L*j0(W),N=(C-m.x)**2+(j-m.z)**2+(ne+1-m.y)**2;to(a,M,v,x,C,j,W+y*Math.PI/2),h(N<36**2?f[v.type]:r,M),N<134**2&&h(p,M)}t.needsUpdate=!0;for(const M of u.children)M.visible=M.geometry.instanceCount>0,M.visible&&(M.geometry.attributes.actor.needsUpdate=!0)}}}function ro(){const o=[],n=new Xe,l=new Ct(.5,.5,1,10),a=new it(.316,.075,6,24),t=new it(.345,.127,7,20),e=new fe;function c(h,g,x,i,m,M=1,v=1,b=1,k=0){e.position.set(x,i,m),e.scale.set(M,v,b),e.rotation.set(0,0,k),e.updateMatrix();const y=h.clone().applyMatrix4(e.matrix);y.deleteAttribute("uv");const w=new ve(g),D=new Float32Array(3*y.attributes.position.count);for(let W=0;W<D.length;W+=3)w.toArray(D,W);y.setAttribute("color",new ye(D,3)),o.push(y)}const u=16119015,s=1519948,f=15942691,r=10201779,d=2040884;for(const h of[-1,1]){for(const g of[-15.1,-7.5,0,7.5,14.5]){const x=h*(g>14?3.77:4.12);c(t,d,g,1.15,x),c(l,r,g,1.78,x,.046,.91,.046),c(n,u,g,1.84,x,.31,.071,.18)}for(const g of[-11.77,-2.36,8.12]){c(a,f,g,5.67,h*3.95);for(let x=0;x<4;x++){const i=x*Math.PI/2;c(n,u,g+.315*Math.cos(i),5.67+.315*Math.sin(i),h*3.95,.158,.131,.163,i)}}for(let g=0;g<13;g++){const x=-16.5+g*2.34;c(n,s,x,3.72,h*3.978,.055,1.51,.074),c(n,s,x,4.5,h*3.95,2.32,.068,.101),c(n,s,x+.501,1.332,h*4.085,.94,.315,.047),c(n,r,x+.501,1.492,h*4.101,1,.043,.043)}for(let g=0;g<11;g++){const x=-11.69+g*2.3;c(n,s,x,6.671,h*3.52,.068,1.49,.089),c(n,s,x,7.453,h*3.52,2.3,.084,.079)}for(let g=0;g<4;g++)c(n,u,-1.5+g*1.31,8.43,2.8*h,.76,.9,.16),c(n,s,-1.5+g*1.31,8.2,2.49*h,.77,.14,.65);for(const g of[-19.65,16.7,17.55])c(l,s,g,2.32,h*2.45,.18,.51,.18),c(l,s,g,2.586,h*2.45,.31,.078,.31);c(n,f,18.91,2.161,h*1.76,2.35,.134,.061),c(n,s,-.31,5.01,4.12*h,34.16,.083,.072),c(n,s,.02,7.914,3.65*h,28.47,.083,.08);for(const g of[-10.52,-5.84])for(let x=0;x<8;x++)c(n,s,g-.84+x*.237,8.77,h*1.1,.102,.041,1.65);c(l,r,8.17,10.35,h*1.4,.055,1.73,.055),c(l,h>0?3327654:f,8.17,11.23,h*1.4,.149,.167,.149)}for(const h of[-1,1]){for(const g of[2.633,3.017]){const x=new Xe(4.612,.077,.082).rotateY(h*.513);c(x,u,20.89,g,1.13*h)}c(l,u,20.89,2.54,1.13*h,.078,1,.078)}c(l,u,22.87,2.54,0,.078,1,.078);for(const[h,g,x]of[[13.54,3.76,7.49],[12.34,6.68,6.53]]){c(n,s,h+.068,g,0,.121,1.54,x);for(let i=-3;i<4;i++)c(n,u,h+.139,g,i*x/7,.082,1.551,.072)}c(n,u,6.99,10.63,0,.417,.277,1.83),c(l,r,6.99,10.2,0,.26,.89,.26);for(let h=0;h<11;h++)c(n,u,-19.51,2.13+h*.247,-2.71,.68,.053,.105);for(const h of[-19.85,-19.17])c(l,u,h,3.71,-2.71,.063,3.33,.063);const p=l1(o);return o.forEach(h=>h.dispose()),p}function io(o,n,l,a,t){const e=a.geometry,c=e.index.array,u=e.attributes._surface;if(l==="Ferry"){const p=e.attributes.position;for(let h=0;h<p.count;h++){const g=p.getX(h)*a.scale.x+a.position.x,x=p.getY(h)*a.scale.y+a.position.y,i=p.getZ(h)*a.scale.z+a.position.z;if(g>10&&x>2.03&&x<3.26&&Math.abs(i)>3.8&&u.getX(h)===37){const m=.101*Math.min(5,g-10)+.324*Math.max(0,g-15);p.setZ(h,(i-Math.sign(i)*m-a.position.z)/a.scale.z)}}}let s=0;for(let p=0;p<c.length;p+=3){const h=u.getX(c[p]);if(!(h===68||h===73||h===74||h===75))for(let g=0;g<3;g++)c[s++]=c[p+g]}e.setIndex(new ye(c.slice(0,s),1));function f(p,h){const g=new Q0(p,h,t);return g.frustumCulled=!1,g.instanceMatrix.setUsage(ie),o.add(g),g}const r=l==="Ferry"?f(ro(),new At({vertexColors:!0,side:q0})):null,d=f(new be(126,45).rotateX(-Math.PI/2).translate(-39,0,0),new C0({uniforms:n,transparent:!0,depthWrite:!1,side:q0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      varying vec2 path;
      void main(){
        path=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        p.y=.096;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:he+`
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
      }`}));return(p,h)=>{d.setMatrixAt(p,h),r?.setMatrixAt(p,h),p===t-1&&(d.instanceMatrix.needsUpdate=!0,r&&(r.instanceMatrix.needsUpdate=!0))}}const lo=`uniform sampler2D uReflection,uWaves;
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
`;function qt(){const n=[[[595,-2e3],[350,-1480],[30,-1060],[-240,-741],[-575,-442],[-930,11],[-1055,367],[-957,643],[-617,850],[-267,1062],[25,1090],[691,1131],[1099,1132],[1990,1148],[2800,1260]],[[2800,1410],[1640,1328],[830,1389],[312,1244],[-388,1124],[-1106,676],[-1169,374],[-1090,22],[-924,-260],[-721,-532],[-495,-735],[-155,-1072],[166,-1500],[433,-2e3]]].map(a=>{const t=new nt(a.map(([e,c])=>new u0(e,0,-c)));return t.arcLengthDivisions=950,t}),l=new u0;return st.boats.map(([a,t,e,c,u,s],f)=>{const r=[0,2,4,6,8,10,12].includes(f)?0:1,d=n[r],p=d.getLength();let h=1/0,g=0;for(let x=0;x<900;x++){const i=d.getPointAt(x/900,l),m=Math.hypot(i.x-a,i.z+t);m<h&&(h=m,g=x/900)}return{kind:s,size:u,speed:c,track:d,length:p,start:g,mean:r?5.26:6.16}})}function _t(o,n,l,a){const t=l*n.mean+(n.speed-n.mean)*12*Math.sin(l/12),e=(n.start+t/n.length)%1;n.track.getPointAt(e,o.position),o.position.y=.087+.038*Math.sin(2.1*l+a);const c=n.track.getTangentAt(e);o.rotation.y=Math.atan2(-c.z,c.x),o.rotation.x=.003*Math.sin(1.72*l+a),o.scale.setScalar(n.size*Math.min(1,Math.min(e,1-e)*45))}const Ye=o=>({value:o});function fo(o,n){const l=new K0(new Zt(15800,64,40),new C0({uniforms:n,side:Ht,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:he+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));l.frustumCulled=!1,l.renderOrder=3,o.add(l)}function uo(){const n=new Uint8Array(262144);for(let a=0;a<256;a++)for(let t=0;t<256;t++){let e=t*2*Math.PI/256,c=a*2*Math.PI/256,u=0,s=0;for(let r=1;r<=26;r++){const d=Math.round(Math.cos(r*7.11)*r),p=Math.round(Math.sin(r*4.21)*r),h=Math.cos(d*e+p*c+r*3.2)/r;u+=d*h,s+=p*h}const f=(a*256+t)*4;n[f]=Math.max(0,Math.min(255,128+u*18)),n[f+1]=Math.max(0,Math.min(255,128+s*18)),n[f+3]=255}const l=new ot(n,256,256);return l.wrapS=l.wrapT=We,l.generateMipmaps=!0,l.minFilter=Dt,l.magFilter=Tt,l.needsUpdate=!0,l}function vo(o,n){const l=new qe(2,2),a=new jt,t=new N0,e=new u0,c=new C0({uniforms:{...n,uReflection:Ye(l.texture),uReflect:Ye(t),uWaves:Ye(uo())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:he+lo}),u=new K0(new be(48e3,48e3),c);u.rotation.x=-Math.PI/2,u.renderOrder=1,o.add(u);function s(f,r){r.updateMatrixWorld(),r.getWorldDirection(e),a.position.copy(r.position),a.position.y*=-1,e.y*=-1,e.add(a.position),a.up.set(0,1,0).applyQuaternion(r.quaternion),a.up.y*=-1,a.lookAt(e),a.projectionMatrix.copy(r.projectionMatrix),a.updateMatrixWorld(),t.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),u.visible=!1,n.uMirror.value=!0,f.setRenderTarget(l),f.render(o,a),f.setRenderTarget(null),n.uMirror.value=!1,u.visible=!0}return{reflect:s,resize:(f,r)=>l.setSize(f,r),plane:u}}function ho(o,n,l){const a=new fe,t=[],e=new N0;function c(s,f,r){const d=n[s];d.updateMatrix();const p=io(o,l,s,d,f.length),h=new Q0(d.geometry,d.material,f.length);h.frustumCulled=!1,h.instanceMatrix.setUsage(ie),o.add(h),t.push(g=>{for(let x=0;x<f.length;x++)a.rotation.set(0,0,0,"YXZ"),a.scale.setScalar(1),r(a,f[x],g,x),a.updateMatrix(),p(x,a.matrix),h.setMatrixAt(x,e.multiplyMatrices(a.matrix,d.matrix));h.instanceMatrix.needsUpdate=!0})}const u=qt();for(let s=0;s<2;s++)c(s?"Barge":"Ferry",u.filter(f=>f.kind===s),_t);return s=>{for(const f of t)f(s)}}function xo(o,n,l){const a=Array.from(new Float32Array(l)),t=new G0,e=[];for(let s=0;s<a.length/3;s++)e.push(0);function c(s,f,r,d){a.push(s,f,r),e.push(d)}for(const[s,f,r]of[[-451.5,472,-431.5],[86.89,636.23,275.8],[314.6,496.8,127.65],[133,425,82.8]])c(s,f,r,2);t.setAttribute("position",new y0(a,3)),t.setAttribute("kind",new y0(e,1));const u=new Je(t,new C0({uniforms:n,transparent:!0,depthWrite:!1,blending:et,vertexShader:`attribute float kind;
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
   }`}));o.add(u)}function po(o,n){const l=new G0,a=[],t=[[-.32,.012],[-.132,.066],[.06,.084],[.176,.047],[.238,.053],[.277,.026],[.36,.002]];function e(f,r){const[d,p]=t[f];return[d,Math.sin(r*Math.PI/4)*p,Math.cos(r*Math.PI/4)*p]}for(let f=1;f<t.length;f++)for(let r=0;r<8;r++)a.push(...e(f-1,r),...e(f,r),...e(f,r+1),...e(f-1,r),...e(f,r+1),...e(f-1,r+1));for(const f of[-1,1]){const r=[[-.156,.09,0],[-.048,.137,.344],[-.098,.052,.52],[-.219,-.205,.707]],d=(p,h)=>[r[p][h],.023,f*r[p][2]];for(let p=1;p<4;p++)a.push(...d(p-1,0),...d(p-1,1),...d(p,0),...d(p,1),...d(p,0),...d(p-1,1))}l.setAttribute("position",new y0(a,3));const c=new C0({uniforms:n,side:q0,vertexShader:`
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
    }`}),u=new Q0(l,c,5);u.frustumCulled=!1,o.add(u);const s=new fe;return f=>{for(let r=0;r<5;r++){const d=f*.081-r*.058-.172,p=56+r*4.9;s.position.set(-1128-p*Math.cos(d),53+r*.98+1.46*Math.cos(d*3+r)+.067*Math.sin(14*f+r),48+143*Math.sin(d)),s.rotation.set(.18*Math.cos(d*3),Math.atan2(-143*Math.cos(d),p*Math.sin(d)),.04,"YXZ"),s.updateMatrix(),u.setMatrixAt(r,s.matrix)}u.instanceMatrix.needsUpdate=!0}}const{cos:Rt,sin:Ze,PI:ue,hypot:Ft}=Math,ge=2*ue,mo=new u0(0,1,0),Ue=-374.05,Le=-238.13,Bt=10.607,D0=(o,n,l)=>new u0(Ue+n*Rt(o),Bt+l,Le-n*Ze(o));function go(o){const n=o.Roads;n.updateMatrix();const l=n.geometry.attributes.position,a=n.geometry.index,t=new u0,e=new Uint8Array(l.count);for(let h=0;h<l.count;h++)t.fromBufferAttribute(l,h).applyMatrix4(n.matrix),t.y>8&&Ft(t.x-Ue,t.z-Le)<65&&(e[h]=1);let c=0;for(let h=0;h<a.count;h+=3)if(!(e[a.array[h]]+e[a.array[h+1]]+e[a.array[h+2]]>=2))for(let g=0;g<3;g++)a.array[c++]=a.array[h+g];n.geometry.setIndex(new ye(a.array.slice(0,c),1));const u=o.Local.geometry,s=u.index.array;let f=0;for(let h=0;h<s.length;h+=3)if(u.attributes._surface.getX(s[h])!==54)for(let g=0;g<3;g++)s[f++]=s[h+g];u.setIndex(new ye(s.slice(0,f),1));const r=new $t(53.06,63.87,432).rotateX(-ue/2),d=r.attributes.position.count;r.setAttribute("_surface",new y0(Array(d).fill([72,255,0,1]).flat(),4)),r.setAttribute("color",new y0(new Float32Array(d*3).fill(1),3));const p=new K0(r,n.material);return p.position.set(Ue,Bt+.006,Le),p.name="Promenade",p}function yo(o){const n=document.createElement("canvas");n.width=1024,n.height=o?384:256;const l=n.getContext("2d"),a=(e,c,u,s,f=600)=>{l.font=f+" "+s+'px "PingFang SC","Microsoft YaHei",sans-serif',l.fillText(e,c,u)};l.fillStyle=o?"#0d3547":"#0954a3",l.fillRect(0,0,n.width,n.height),l.lineWidth=8,l.strokeStyle="#f4fbff",l.fillStyle="#f4fbff",o?(l.fillStyle="#8cddd4",l.fillRect(0,0,15,384),a("陆家嘴环形天桥",50,126,96),l.fillStyle="#ffffff",a("LUJIAZUI   •   SKY WALK",54,194,43,500),l.fillRect(55,235,912,2),a("世纪大道     CENTURY AVENUE",52,323,51,500),l.beginPath(),l.arc(882,127,83,0,ge),l.stroke(),l.beginPath(),l.moveTo(882,176),l.lineTo(882,78),l.moveTo(837,122),l.lineTo(882,77),l.lineTo(927,122),l.stroke()):(l.beginPath(),l.roundRect(11,11,1002,234,20),l.stroke(),l.textAlign="center",a("陆 家 嘴 环 路",512,142,107),a("Lujiazui Ring Rd.",512,211,54,500),a("南",89,122,60),a("北",934,122,60),a("S",89,183,44),a("N",934,183,44));const t=new tt(n);return t.colorSpace=Qt,t.anisotropy=8,t}function wo(o,n,l){const a=new we;a.name="陆家嘴环路 · 城市家具",o.add(a);const t=new ke({roughness:.54,metalness:.21}),e=new At,c=new ke({emissive:16766100}),u=new ke({transparent:!0,opacity:.26,depthWrite:!1,color:8770283,metalness:.29,roughness:.15,side:q0}),s=[!1,!0].map(y=>new ke({map:yo(y),emissive:16777215,roughness:.68}));s.forEach(y=>y.emissiveMap=y.map);const f=new Xe,r=new Ct(.5,.57,1,10),d=new Kt(.5,0),p=new be,h=new Map,g=new fe;let x=47351;const i=()=>(x=Math.imul(1664525,x)+1013904223>>>0)/4294967296;function m(y,w,D,W,L,C,j,N){const U=y.id+"-"+w.id;h.has(U)||h.set(U,{geo:y,mat:w,items:[]}),g.position.copy(D),g.scale.set(W,L,C),typeof j=="number"?g.rotation.set(0,j,0):g.quaternion.copy(j),g.updateMatrix(),h.get(U).items.push([g.matrix.clone(),new ve(N)])}function M(y,w,D,W){const L=w.clone().sub(y),C=L.length();m(r,t,y.clone().lerp(w,.5),D,C,D,new Jt().setFromUnitVectors(mo,L.normalize()),W)}const v=6649725,b=12766931,k=2177091;for(let y=0;y<216;y++){const w=(y+.5)*ge/216;for(const L of[52.96,63.97]){const C=ge*L/216;m(f,u,D0(w,L,.64),.026,1.17,C-.135,w,16777215),m(f,t,D0(w,L,1.412),.15,.068,C+.005,w,8868665),m(f,t,D0(w,L,.11),.16,.17,C+.012,w,5268852),m(f,c,D0(w,L,.217),.133,.025,C-.13,w,16772556)}if(y%3===1){const L=ge*(y-1)/216;m(f,t,D0(L,52.39,3.32),.98,.095,.21,L,k),m(f,c,D0(L,52.61,3.258),.48,.034,.164,L,16772566)}if(y%18===3){for(const L of[-1,1]){const C=w+ue/2;m(f,t,D0(w+L*.017,63.55,1.18),.073,2.35,.075,C,k)}m(f,t,D0(w,63.55,1.98),2.53,.98,.103,w+ue/2,k);for(const L of[-1,1])m(p,s[1],D0(w,63.55+.053*L,1.98),2.48,.928,1,w+L*ue/2,16777215)}if(y%3!==1)continue;const D=y%2?53.47:63.51,W=D*ge/216*1.8;m(f,t,D0(w,D,.23),.545,.44,W,w,4611681),m(f,t,D0(w,D,.45),.586,.054,W+.042,w,b),m(f,e,D0(w,D,.482),.52,.03,W-.015,w,3616296);for(let L=0;L<40;L++){const C=w+(i()-.5)*(W-.13)/D,j=D+(i()-.5)*.36,N=.18+i()*.32;l.push([...D0(C,j,.49+.72*N).toArray(),.46,L%8/8]),L%2===0&&l.push([...D0(C,j,.53+.89*N).toArray(),.2,y%4===3?2:1.4]),m(d,e,D0(C,j,.46+.37*N),.28+i()*.13,N,.31,L,[6718264,5668924,9411382,3105069][L%4]),L%2===0&&m(d,e,D0(C,j,.48+.77*N),.13,.106,.113,C,[14239825,15976307,15492198,16773844][y%4])}}for(const[y,w,D,W]of[[-364,-155,0,18],[-456,-296,.96,17]])for(let L=-W/2;L<=W/2;L++){const C=new u0(y+.89*L*Rt(D),4.112,w-.89*L*Ze(D));m(f,e,C,.48,.007,4.2,D,15789796)}for(const y of[0,2]){const w=st.roads[y].map(([U,Y])=>new u0(U,4.108,-Y)),D=new nt(y?w.reverse():w),W=D.getLength(),L=y?-1:1,C=U=>{const Y=D.getTangentAt(U/W),c0=D.getPointAt(U/W);return{p:(o0,l0,i0=0)=>c0.clone().addScaledVector(Y,i0).add(new u0(-Y.z*o0*L,l0,Y.x*o0*L)),a:Math.atan2(-Y.z,Y.x)}};for(let U=y?39:46;U<260;U+=24){const{p:Y,a:c0}=C(U);if(M(Y(5.99,-.14),Y(5.99,8.6),.14,v),M(Y(5.99,-.14),Y(5.99,1.85),.236,k),M(Y(5.99,7.92),Y(4.8,8.64),.125,v),M(Y(6.03,8.6),Y(3.43,8.83),.108,v),m(f,t,Y(3.32,8.83),.43,.14,1.39,c0,k),m(f,c,Y(3.32,8.743),.354,.048,1.18,c0,16771785),U<80){m(f,t,Y(5.955,3.86),2.58,.68,.113,c0,v);for(const o0 of[1,-1])m(p,s[0],Y(5.955+o0*.06,3.86),2.56,.64,1,c0+(o0*L<0?ue:0),16777215)}}const{p:j,a:N}=C(y?36.6:43.6);for(let U=-5;U<=5;U++)m(f,e,j(U*.847,.004),4.2,.007,.47,N,15789796);for(let U=53;U<193;U+=3){const{p:Y,a:c0}=C(U);m(f,t,Y(6.56,.087),2.88,.27,1.43,c0,11315356);for(let o0=0;o0<19;o0++){const l0=.46+i()*.36,i0=Y(6.61+i()-.5,.46,(i()-.5)*2.84);l.push([i0.x,i0.y+l0*.29,i0.z,1.01,.21+.47*i()]),m(d,e,i0,.66,l0*.83,.57,o0,[5403437,4480033,7639868,3695154][o0%4])}}}for(let y=0;y<560;y++){const w=y*2.399963,D=Math.sqrt(i())*16.4,W=D0(w,D,-6.34),L=Ze(.43*D+2*w);m(d,e,W,1.69,.76,1.77,w,L>.25?6722365:3432248),l.push([W.x,W.y+.39,W.z,2.1,L>.69?1.44:.41+i()*.52])}for(const{geo:y,mat:w,items:D}of h.values()){const W=new Q0(y,w,D.length);D.forEach(([L,C],j)=>{W.setMatrixAt(j,L),W.setColorAt(j,C)}),a.add(W)}return(y,w)=>{const D=w.position;a.visible=D.y<560&&Ft(D.x-Ue,D.z-Le)<800;const W=n.uNight.value;c.emissiveIntensity=.13+1.55*W,s.forEach(L=>L.emissiveIntensity=.115+.45*W)}}function bo(o,n,l){const a=new Ke(o,o,Qe),t=new qe(o,o,{depthTexture:a}),e=new $e(-56,56,56,-56,.1,230),c=new u0(-.6392,.7042,.3077),u=new u0,s=new N0,f=new Pt({side:q0});n.uLocalMatrix={value:s},n.uLocalDepth={value:a},n.uLocalStep={value:1/o},n.uLocal={value:!1};const r=new He;r.overrideMaterial=f;const d=[];return(p,h)=>{const g=h.position,x=g.y<91&&Math.hypot(g.x+374,g.z+238)<435;if(n.uLocal.value=x,!!x){h.getWorldDirection(u).multiplyScalar(11).add(g),u.set(Math.round(u.x/4)*4,8,Math.round(u.z/4)*4),e.position.copy(u).addScaledVector(c,106),e.lookAt(u),e.updateMatrixWorld(),s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),l.traverseVisible(i=>{i.material?.transparent&&(d.push(i),i.visible=!1)}),r.add(l),p.setRenderTarget(t),p.render(r,e),p.setRenderTarget(null),r.remove(l);for(const i of d)i.visible=!0;d.length=0}}}const[Mo,zo,ko,So,wt,Ao]=st.roads,bt=[[-343.91,232.78],[-339.62,240.43],[-337.64,248.97],[-338.11,257.73],[-341,266.02]],Co=[[-371.27,282.92],[-380.96,280.65],[-389.45,275.48]],jo=[[-397.54,238.52],[-392,230.31],[-384.16,224.25],[-378.75,221.92],[-373.02,220.63],[-370.43,205.99],[-369.05,198.59],[-368.08,188.41]],re=[[...wt,...bt,...Mo],[...ko,...Co,...zo],[...So,...jo,...Ao]].map((o,n)=>{const l=new nt(o.map(([e,c])=>new u0(e,4.106,-c)));l.arcLengthDivisions=1024;const a=l.getLength(),t=n===0?l.getLengths()[Math.round(1024*(wt.length+bt.length)/(o.length-1))]+46:36;return{path:l,length:a,offset:t}}),Do=le.euclideanModulo,Et=9.8;function at(o,n,l,a,t){const e=Do(n,o.length)/o.length;o.path.getPointAt(e,a);const c=s=>{const f=(s.x+344.8)**2+(s.z+288.8)**2,r=(s.x+418.9)**2+(s.z+275.7)**2;return l+(l?.39:1.47)*Math.exp(-f/156)-1.27*Math.exp(-r/165)};o.path.getTangentAt(e,t);const u=c(a);return a.x-=t.z*u,a.z+=t.x*u,e}function To(o){const n=new u0,l=new u0;at(re[0],re[0].offset+Et*o,0,n,l);const a=new u0(-l.z,0,l.x),t=le.smoothstep(o,0,5),e=n.clone().addScaledVector(l,7.2-3.45*t).addScaledVector(a,-3.75-.83*t);return e.y+=1.43+1.31*t,n.addScaledVector(l,.28),n.addScaledVector(a,.577*(1-t)),n.y+=1.366-.209*t,{eye:e,target:n,mm:32-4*t}}const Po={34:12764616,37:16118763,38:11412522,56:2041649,57:960700,58:3691107,59:0,60:13017957};function Wo(o){const n=o.geometry,{position:l,_surface:a}=n.attributes,t=n.index.array,e=new Uint8Array(l.count),c=[],u=[new u0,new u0,new u0],s=new Set,f=new Set,r=(v,b)=>Math.round(v*2)*2e4+Math.round(b*2);for(const v of re)for(const b of v===re[0]?[0,3.12]:[0])for(let k=0;k<v.length;k+=.43){at(v,k,b,u[0],u[1]);const y=r(u[0].x,u[0].z);for(let w=-2;w<=2;w++)for(let D=-2;D<=2;D++)w*w+D*D<=4&&f.add(y+2e4*w+D)}const d=(v,b)=>Math.round(v/3)*1e4+Math.round(b/3);for(const{path:v,length:b}of re)for(let k=0;k<b;k+=1.5){const y=v.getPointAt(k/b);for(let w=-3;w<=3;w++)for(let D=-3;D<=3;D++)w*w+D*D<=10&&s.add(d(y.x,y.z)+w*1e4+D)}let p=0;const h=v=>o.position.y+l.getY(v)*o.scale.y,g=v=>s.has(d(o.position.x+l.getX(v)*o.scale.x,o.position.z+l.getZ(v)*o.scale.z)),x=new Set,i=[];for(let v=0;v<t.length;v+=3){const b=t[v],k=t[v+1],y=t[v+2];if(a.getX(b)!==55||h(b)>6||!(g(b)||g(k)||g(y)))continue;i.push(v);const w=u[0].fromBufferAttribute(l,b).multiply(o.scale).add(o.position),D=u[1].fromBufferAttribute(l,k).multiply(o.scale).add(o.position).sub(w),W=Math.ceil(D.length()*2);if(!(W<4)){for(let L=0;L<=W;L++)if(f.has(r(w.x+D.x*L/W,w.z+D.z*L/W))){x.add(b);break}}}let m;do{m=x.size;for(const v of i){const b=t[v],k=t[v+1],y=t[v+2];(x.has(b)||x.has(k)||x.has(y))&&x.add(b).add(k).add(y)}}while(x.size!==m);for(let v=0;v<t.length;v+=3){const b=t[v],k=t[v+1],y=t[v+2],w=a.getX(b),D=Po[w];if(D===void 0){if(w===55&&(x.has(b)||x.has(k)||x.has(y))||w===54&&h(b)<5&&g(b)&&g(k)&&g(y))continue;t[p++]=b,t[p++]=k,t[p++]=y;continue}if(!D||e[b]||e[k]||e[y])continue;const W=h(b)>8;if(Math.abs(h(b)-(W?10.685:4.175))>.002||Math.abs(h(b)-h(k))>.002||Math.abs(h(b)-h(y))>.002)continue;e[b]=e[k]=e[y]=1;for(let d0=0;d0<3;d0++)u[d0].fromBufferAttribute(l,t[v+d0]).multiply(o.scale).add(o.position);const L=u[0].distanceToSquared(u[1]),C=u[1].distanceToSquared(u[2]),j=u[2].distanceToSquared(u[0]),N=L>C&&L>j?0:C>j?1:2,U=u[N],Y=u[(N+1)%3],c0=u[(N+2)%3],o0=c0.distanceToSquared(U)>c0.distanceToSquared(Y)?U:Y,l0=(U.x+Y.x)/2,i0=(U.z+Y.z)/2;!W&&s.has(d(l0,i0))||c.push({x:l0,z:i0,y:W?10.616:4.106,yaw:Math.atan2(c0.z-o0.z,o0.x-c0.x),color:D,kind:w===57?1:0})}n.setIndex(new ye(t.slice(0,p),1)),o.updateMatrix();const M=Io(o.material);return M.applyMatrix4(o.matrix.clone().invert()),o.add(M),c}function Io(o){const n=[],l=[],a=[],t=[],e=[];function c(f,r,d,p,h,g=!1){for(const[x,i]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const m=d+i*h*.5;n.push(f.x+r.x*x*p*.5-r.z*m,g?4.095:4.128,f.z+r.z*x*p*.5+r.x*m),l.push(0,1,0),g?a.push(.053,.058,.065):a.push(.819,.774,.65),t.push(g?52:54,g?255:237,0,0),e.push(0,0)}}for(const[f,r]of re.entries()){for(let d=1.5;d<r.length;d+=3){const p=d/r.length;c(r.path.getPointAt(p),r.path.getTangentAt(p),0,3.86,9.77,!0)}for(let d=3;d<r.length-3;d+=8.5){const p=d/r.length,h=r.path.getTangentAt(p),g=r.path.getPointAt(p);if(!(Math.hypot(g.x+368,g.z+251)<46||f===0&&Math.abs(d-r.offset+2.4)<4.3||f===1&&Math.abs(g.z+329)<4.7))for(const i of P0)c(g,h,1.666*i,3.86,.143)}}const u=new G0;u.setAttribute("position",new y0(n,3)),u.setAttribute("normal",new y0(l,3)),u.setAttribute("color",new y0(a,3)),u.setAttribute("_surface",new y0(t,4)),u.setAttribute("uv",new y0(e,2));const s=new K0(u,o);return s.name="车道标线",s}const A0=-1,V0=727853,k0=12174800,x0=1645602,P0=[-1,1],Ne=Math.PI*2;function _e(){const o=[],n=[],l=[],a=[],t=[];function e(x,i,m,M=0,v=0){o.push(...x),n.push(i>>16&255,i>>8&255,i&255),a.push(i===A0?1:m??(i===V0?2:i===k0?3:0)),t.push(M,v)}function c(x,i,m){const M=o.length/3,v=x[0].length;x.forEach((b,k)=>b.forEach((y,w)=>{const D=M+k*v+w;e(y,i,m),w&&k&&l.push(D-v-1,D-v,D,D,D-1,D-v-1)}))}const u=(x,i,m,M,v,b)=>c([[x,i],[M,m]],v,b);function s(x,i,m,M){const v=o.length/3;for(const b of[0,1])for(const k of[0,1]){const y=x.map((w,D)=>w+(k-.5)*i[D]);y[1]+=(b-.5)*m,e(y,16777215,6,.004+.992*k,1-(M+1-.016-.968*b)/8)}l.push(v,v+1,v+3,v,v+3,v+2)}function f(x,i,m,M,v,b){const k=[];for(let y=0;y<8;y++)k.push(x.map((w,D)=>w+(y&1?.5:-.5)*i[D]+(y&2?.5:-.5)*m[D]+(y&4?.5:-.5)*M[D]));for(const[y,w,D,W]of[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]])u(k[y],k[w],k[D],k[W],v,b)}const r=(x,i,m,M,v,b,k,y)=>f([x,i,m],[M,0,0],[0,v,0],[0,0,b],k,y);function d(x,i,m,M,v){const b=new u0(...x),k=new u0(...i),y=k.clone().sub(b),w=y.clone().cross(Math.abs(y.z)<y.length()*.8?new u0(0,0,1):new u0(0,1,0)).setLength(m),D=w.clone().cross(y).setLength(m);f(b.lerp(k,.5).toArray(),y.toArray(),w.toArray(),D.toArray(),M,v)}function p(x,i,m,M){for(let v=1;v<x.length;v++)d(x[v-1],x[v],i,m,M)}function h(x,i,m,M,v,b,k,y){const w=[];for(let D=-3;D<=3;D++){const W=D*Math.PI/6;w.push(Array.from({length:13},(L,C)=>[x+M*Math.cos(C*Ne/12)*Math.cos(W),i+v*Math.sin(W),m+b*Math.sin(C*Ne/12)*Math.cos(W)]))}c(w,k,y)}function g(){const x=new G0;return x.setAttribute("position",new y0(o,3)),x.setAttribute("tint",new Pe(n,3,!0)),x.setAttribute("finish",new Pe(a,1)),x.setAttribute("uv",new y0(t,2)),x.setIndex(l),x.computeVertexNormals(),x}return{grid:c,quad:u,block:f,box:r,rod:d,line:p,oval:h,label:s,finish:g}}function Uo(){const o=document.createElement("canvas");o.width=512,o.height=1024;const n=o.getContext("2d");[["T A X I","#0d666c","#fcffef"],["沪A·D31826","#172c3c","#a2e7b3"],["81  陆家嘴","#ffb435","#0d1723"],["上 海 公 交","#eefcfb","#0e8097"],["浦 东 出 租","#fcffed","#008899"],["沪B·61826","#fcffff","#1851a5"],["沪D·08576","#172c3c","#ebbf4a"],["陆 家 嘴","#0d666c","#fcffef"]].forEach(([t,e,c],u)=>{n.fillStyle=c,n.fillRect(0,128*u,512,128),n.textAlign="center",n.textBaseline="middle",n.fillStyle=e,n.font=(u===1||u===5||u===6?"600 78px ":"bold 90px ")+' "PingFang SC","Microsoft Yahei",sans-serif',n.fillText(t,256,128*u+68,472)});const a=new tt(o);return a.anisotropy=4,a}function Mt(o){const{grid:n,box:l,rod:a,line:t,oval:e,label:c,finish:u}=_e(),s=[[-2.36,.647,.86],[-2.325,.751,.934],[-2.225,.834,.985],[-2.04,.898,1.012],[-1.68,.926,1.027],[-1.38,.933,1.022],[-1,.914,1.005],[-.31,.906,.978],[.52,.911,.953],[1,.923,.927],[1.44,.934,.891],[1.83,.917,.842],[2.08,.878,.791],[2.265,.794,.729],[2.34,.676,.692],[2.36,.563,.665]];function f(i,m){const M=s.findIndex(k=>k[0]>=i);if(M<=0)return s[M===0?0:s.length-1][m];const v=s[M-1],b=s[M];return le.lerp(v[m],b[m],(i-v[0])/(b[0]-v[0]))}const r=1.427,d=i=>Math.abs(i)-r,p=s.map(i=>i[0]);for(const i of P0)for(let m=0;m<=18;m++)p.push(i*(r+.394*Math.cos(m*Math.PI/18)));p.sort((i,m)=>i-m);const h=i=>Math.abs(d(i))<.39401?.338+Math.sqrt(Math.max(.394**2-d(i)**2,0)):.176;for(const i of P0){const m=(v,b,k=0)=>[v,b,(f(v,1)+k)*i];n(p.map(v=>{const b=h(v),k=f(v,2);return[m(v,b,-.055),m(v,b+(k-b)*.078,-.024),m(v,b+(k-b)*.27,-.017),m(v,b+(k-b)*.59,-.019),m(v,b+(k-b)*.78),m(v,k-.033,-.012),m(v,k,-.044)]}),A0),n(p.map(v=>[m(v,h(v),-.055),[v,h(v),i*.64]]),x0);for(const v of P0){const b=Array.from({length:21},(y,w)=>w*Math.PI/20),k=(y,w,D)=>m(v*r+Math.cos(y)*w,.338+Math.sin(y)*w,D);n(b.map(y=>[k(y,.381,-.046),k(y,.393,.006),k(y,.414,.007),k(y,.436,-.006)]),A0),n(b.map(y=>[k(y,.375,-.045),k(y,.39,.003)]),x0)}l(0,.185,.85*i,2.066,.082,.105,x0),l(0,.236,.89*i,2.045,.025,.034,k0);const M=s.slice(2,-2).map(([v,b,k])=>[v,k-.145,i*(b+.002)]);t(M,.009,5862514);for(const v of[-.989,-.174,.916])t([m(v,.221,-.018),m(v,.393,-.012),m(v,.68,-.013),m(v,.834,.003),m(v,f(v,2)-.025,-.003)],.009,1581354);for(const v of[-.82,.003]){const b=f(v,2)-.157;e(v,b,i*(f(v,1)-.013),.115,.034,.022,3360599),l(v,b,i*(f(v,1)+.009),.159,.024,.028,k0)}}n(p.map(i=>{const m=f(i,1),M=f(i,2);return[[i,M,.044-m],[i,M+.012,-m*.82],[i,M+.018,-m*.62],[i,M+.033,0],[i,M+.018,m*.62],[i,M+.012,m*.82],[i,M,m-.044]]}),A0),l(0,.29,0,4.61,.226,1.263,x0);for(const i of[-2.359,2.358]){const m=f(i,2),M=f(i,1);n([[-M,-.005],[-M*.82,.012],[-M*.62,.018],[0,.033],[M*.62,.018],[M*.82,.012],[M,-.005]].map(([v,b])=>[[i,.175,v*.89],[i,.318,v*.981],[i,.56,v],[i,m+b,v*.95]]),A0),l(i*.989,.42,0,.055,.438,M*1.945,A0),l(i*.987,.19,0,.057,.055,M*1.73,x0)}const g=[[-1.831,1.048,.766],[-1.657,1.112,.754],[-1.25,1.337,.712],[-1.018,1.446,.674],[-.767,1.495,.662],[-.414,1.518,.661],[-.083,1.508,.662],[.151,1.467,.666],[.351,1.393,.698],[.685,1.177,.754],[.983,.95,.82]],x=([i,m,M])=>[-1,-.91,-.69,0,.69,.91,1].map(v=>[i,m+.046*(1-v*v),v*M]);n(g.slice(0,4).map(x),V0),n(g.slice(3,8).map(x),A0),n(g.slice(7).map(x),V0,7),t(x(g[10]),.022,x0);for(const i of[-.34,.331])a([.965,.991,i-.235],[.923,1.043,i+.17],.012,x0),a([.921,1.044,i-.248],[.914,1.046,i+.246],.009,x0);for(const i of P0){let k=function(y,w,D,W){n(y.map(([L,C,j])=>[[L,C,i*j],[L,C+w,i*j]]),D,W)};const m=g.map(([y])=>[y,f(y,2)+.002,i*(f(y,1)-.062)]),M=g.map(([y,w,D])=>[y,w,i*D]),v=g.map(([y,w,D],W)=>[y,w*.83+m[W][1]*.17,i*(D+.051)]);m[2]=[-1.538,1.025,i*.871],m[3]=[-1.379,1.022,i*.868],v[3]=[-1.078,1.369,i*.725];const b=g.map((y,w)=>[m[w],v[w],M[w]]);n(b.slice(0,4),A0),n(b.slice(3),V0,7),t(m,.026,k0),t(M,.043,A0),t(v.slice(3,10),.018,k0),t([m[3],v[3],M[3]],.043,x0);for(const y of[-.21,-.14])a([y,.986,i*.851],[y-.079,1.508,i*.682],.073,x0);a([.703,.999,.817*i],[.665,1.078,1.016*i],.043,x0),e(.673,1.114,i*1.013,.094,.059,.126,x0),e(.675,1.129,i*1.013,.096,.055,.128,A0),e(.601,1.116,i*1.027,.018,.044,.093,k0),l(.7,1.113,i*1.14,.075,.012,.009,16239220,4),k([[2.381,.508,.395],[2.355,.51,.676],[2.309,.532,.772],[2.267,.548,.81],[2.081,.621,.89]],.128,1780021),k([[2.387,.536,.426],[2.363,.542,.68],[2.317,.56,.775],[2.272,.574,.815],[2.088,.648,.896]],.046,13164270,4),k([[2.388,.604,.427],[2.364,.609,.68],[2.316,.625,.776],[2.272,.637,.816],[2.09,.705,.894]],.014,15465215,4),e(2.391,.565,.513*i,.012,.043,.048,k0),e(2.4,.565,.513*i,.016,.032,.037,12971007,4),e(2.389,.57,.608*i,.012,.027,.033,11523837,4),k([[2.18,.64,.86],[2.095,.678,.896]],.022,16756528);for(const y of P0)l(y*(r-.135),.338,.912*i,.051,.155,.012,11820594);t([[1.012,.973,.631*i],[1.373,.922,.649*i],[1.789,.873,.661*i],[2.066,.818,.673*i],[2.285,.732,.664*i]],.008,1781812),t([[1.012,.972,.639*i],[1.373,.921,.657*i],[1.789,.872,.668*i],[2.066,.817,.682*i],[2.285,.731,.675*i]],.011,A0),k([[-2.371,.71,.394],[-2.367,.709,.654],[-2.291,.725,.827],[-2.08,.812,.902]],.125,8654619),k([[-2.378,.79,.392],[-2.374,.782,.654],[-2.295,.789,.834],[-2.083,.867,.907]],.026,16325926,5),l(-2.366,.321,i*.497,.024,.048,.201,13512504,5),l(2.366,.351,i*.466,.038,.116,.14,x0),l(2.387,.39,i*.462,.016,.018,.133,k0),o&&(c([.376,.62,.907*i],[.475*i,0,0],.118,4),l(0,.329,i*.898,2.04,.064,.015,16055281),l(0,.39,i*.898,2.04,.018,.015,14860147))}l(2.369,.534,0,.036,.217,.814,x0),l(2.372,.652,0,.024,.017,.837,k0),l(2.371,.311,0,.032,.139,.747,528666);for(let i=0;i<5;i++)l(2.389,.465+.035*i,0,.021,.01,.785,k0);for(let i=-10;i<=10;i++)l(2.39,.311,i*.033,.014,.123,.006,2633786);l(2.392,.218,0,.034,.025,1.094,x0),e(2.41,.553,0,.022,.057,.06,k0),e(2.418,.553,0,.018,.043,.046,1455174),l(-2.366,.806,0,.015,.024,.86,13309991,5),l(-2.368,.684,0,.018,.024,.98,k0),l(-2.363,.246,0,.029,.087,1.21,x0),l(-2.38,.264,0,.009,.012,1.18,k0),l(-2.363,.369,0,.011,.014,1.12,x0),e(-2.381,.753,0,.017,.038,.049,k0),l(-2.167,1.012,0,.085,.027,1.476,A0);for(const i of P0){const m=i>0?2.42:-2.378,M=i>0?.403:.562;l(m,M,0,.025,.158,.511,x0),c([m+i*.014,M,0],[0,0,-i*.497],.135,o?1:5)}if(o){l(-.392,1.564,0,.304,.053,.746,x0),l(-.392,1.656,0,.207,.184,.662,16121836,4);for(const i of P0)c([-.392+i*.106,1.661,0],[0,0,-i*.61],.159,0),l(-.392,1.642,i*.345,.202,.159,.034,500883)}return u()}function Lo(){const{grid:o,box:n,rod:l,oval:a,label:t,finish:e}=_e(),c=5.29,u=[[-c,.985],[-5.256,1.101],[-5.159,1.19],[-4.98,1.223],[4.98,1.223],[5.159,1.19],[5.256,1.101],[c,.985]];for(const s of P0){const f=(r,d,p)=>o(u.map(([h,g])=>[[h,r,g*s],[h,d,g*s]]),p);f(.35,1.165,A0),f(1.165,1.388,14477025),f(1.388,2.81,V0),f(2.81,2.953,13490907);for(const r of[-4.855,-3.67,-2.47,-1.27,-.07,1.13,2.33,3.53,4.73])n(r,2.091,1.225*s,.076,1.392,.028,x0);n(0,2.499,1.228*s,10.01,.034,.027,x0),n(0,1.045,1.231*s,10.008,.05,.022,7263680),n(0,1.404,1.227*s,10.001,.073,.025,x0);for(let r=0;r<6;r++)n(-4.496,.63+.057*r,1.236*s,.763,.031,.014,x0);for(const r of[-3.3,2.93])a(r,.542,s*1.227,.615,.615,.048,1188658);if(s===1)for(const r of[-.677,4.191]){n(r,1.537,1.248,1.194,2.487,.045,x0);for(const d of P0)n(r+d*.284,1.576,1.278,.493,2.285,.022,V0),n(r+d*.284,1.318,1.292,.495,.035,.011,15124313)}t([1.252,.78,1.242*s],[1.826*s,0,0],.423,3),n(5.222,1.02,.948*s,.167,.26,.336,1715508),n(5.318,1.06,.948*s,.031,.108,.32,14544383,4),n(-5.315,1.17,.994*s,.057,.669,.164,10164009),n(-5.35,1.18,.994*s,.018,.471,.091,16718372,5),l([5.19,2.544,1.054*s],[5.44,2.53,1.445*s],.052,x0),n(5.444,2.296,s*1.423,.125,.494,.194,x0),n(5.371,2.296,s*1.423,.021,.434,.145,k0),t([5.304*s,2.633,0],[0,0,-s*1.46],.293,2),t([5.306*s,.667,0],[0,0,-s*.451],.164,6)}n(0,.799,0,10.575,.936,1.995,A0),n(0,2.026,0,10.582,1.586,1.981,V0),n(0,2.926,0,10.471,.172,2.319,14674407),n(-.642,3.091,0,5.357,.21,1.92,10992581);for(let s=0;s<13;s++)n(-2.815+.235*s,3.199,0,.114,.032,1.5,5202280);n(5.302,1.255,0,.028,.078,1.984,11786699),n(5.298,.455,0,.047,.119,1.922,2246742),n(5.334,.485,0,.03,.017,1.906,k0),n(5.309,1.03,0,.034,.217,1.52,338490);for(let s=0;s<4;s++)n(5.331,.955+.049*s,0,.016,.013,1.489,4551553);a(5.335,1.024,0,.039,.078,.09,k0);for(const s of P0){n(5.306,.615,s*.948,.051,.108,.163,1054752),n(5.335,.654,s*.948,.031,.034,.144,16316375,4);for(let f=0;f<4;f++)n(5.343,.992,s*(.861+.051*f),.023,.039,.029,16760167);for(let f=0;f<5;f++)n(-4.1+f*2.076,.471,s*1.25,.126,.037,.035,16758053);n(5.307,1.941,s*.923,.027,1.295,.068,x0)}for(let s=0;s<7;s++)n(-5.308,1.434-.072*s,0,.026,.044,1.423,2375497);for(const s of[-.822,.019])l([5.304,1.32,s],[5.306,1.505,s+.717],.027,x0);return e()}function No(){const{grid:o,box:n,rod:l,finish:a}=_e();function t(e,c){const u=Array.from({length:37},(s,f)=>{const r=f*Ne/36;return e.map(([d,p])=>[Math.cos(r)*d,Math.sin(r)*d,p])});o(u,c)}t([[.001,-.33],[.906,-.33],[.985,-.279],[1,-.19],[1,.214],[.982,.278],[.862,.337],[.702,.345],[.662,.31],[.661,.174]],x0),t([[.89,.332],[.872,.347],[.867,.335]],3422014),t([[.721,.33],[.697,.358],[.635,.358],[.61,.336],[.61,.275]],k0),t([[.65,.251],[.001,.246]],2370359),t([[.575,.261],[.502,.27],[.222,.27]],6121842),t([[.222,.287],[.209,.389],[.109,.413],[.09,.386]],k0),t([[.118,.401],[.001,.395]],x0);for(let e=0;e<8;e++){const c=e*Ne/8,u=(s,f,r)=>[Math.cos(c+f)*s,Math.sin(c+f)*s,r];for(const s of P0)l(u(.161,0,.342),u(.654,.113*s+.084,.331),.057,k0);n(...u(.161,0,.401),.042,.042,.025,x0)}return a()}function zt(o){const{grid:n,box:l,finish:a}=_e(),t=o?1.232:.915,e=o?5.26:2.335,c=o?1.32:.901;if(o)l(0,.764,0,2*e,1.091,2*t,A0),l(0,2.109,0,e*2,1.6,t*2,V0),l(0,2.94,0,e*2,.12,t*2,15199972);else{const u=[[-2.34,.856,.798],[-1.427,1.019,.928],[1.444,.88,.928],[2.341,.675,.749]];for(const s of P0)n(u.map(([r,d,p])=>[[r,.214,p*s],[r,d,p*s]]),A0),n([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([r,d,p])=>[[r,.869,s*.801],[r,d,s*p]]),V0);n(u.map(([s,f,r])=>[[s,f,r],[s,f,-r]]),A0),n([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([s,f,r])=>[[s,f,r],[s,f,-r]]),V0),l(0,.464,0,4.652,.457,1.539,A0),l(-.379,1.493,0,1.16,.048,1.358,A0)}for(const u of P0)l(e+.012,.74*c,t*.634*u,.042,.108,t*.48,14609919,4),l(-e-.012,.781*c,t*.635*u,.042,.155,t*.456,16720435,5);return l(0,.179,0,e*1.672,.345,t*1.924,x0),a()}function qo(o){return new C0({uniforms:{...o,uLogos:{value:Uo()}},side:q0,vertexShader:`
      attribute vec3 tint;
      attribute float finish;
      varying vec3 vN,vP,vC,vCabin,vSight;
      varying float vKind;
      varying vec2 vUV;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        vP=(M*vec4(position,1.)).xyz;
        vN=normalize(mat3(M)*normal);
        vC=tint;
        vCabin=position;
        vSight=(vP-cameraPosition)*mat3(M);
        #ifdef USE_INSTANCING_COLOR
        if(finish==1.)vC=instanceColor;
        #endif
        vKind=finish;
        vUV=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:he+`
      varying vec3 vN,vP,vC,vCabin,vSight;
      varying float vKind;
      varying vec2 vUV;
      uniform mat4 uSunMatrix;
      uniform sampler2D uDepth,uEnv,uLogos;
      uniform float uTexel;
      // Inside tinted glass, trace the sight line against simplified seat,
      // headrest and driver volumes. This preserves parallax without another
      // transparent pass for every window on the street.
      float volume(vec3 eye,vec3 center,vec3 radii){
        vec3 p=(vCabin-center)/radii, d=normalize(eye/radii);
        float t=max(0.,-dot(p,d));
        return 1.-smoothstep(.88,1.06,length(p+t*d));
      }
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
        if (kind>=1 && kind<=3 || kind==7){
          vec2 uv=vec2(atan(refl.z,refl.x)/(2.*PI)+.5,.5-asin(clamp(refl.y,-1.,1.))/PI);
          vec3 reflected=texture2D(uEnv,uv).rgb;
          reflected*=mix(vec3(.9,.95,1.),vec3(.27,.37,.58),uNight);
          reflected=mix(reflected,dome(refl),smoothstep(.15,.55,refl.y));
          reflected*=mix(.35,1.,smoothstep(-.3,.1,refl.y));
          float gloss=kind==1?.131:kind==3?.68:.39;
          vec3 metallic=kind==1?vec3(.2)+sqrt(vC):vec3(.79,.94,1.);
          result=mix(result,reflected*metallic,min(.93,gloss+.29*rim));
          if(kind==7 && meters<30.) {
            vec3 ray=normalize(vSight);
            float occupant=volume(ray,vec3(.113,1.247,-.378),vec3(.113,.138,.103));
            occupant=max(occupant,volume(ray,vec3(.06,.949,-.375),vec3(.132,.237,.241)));
            float seat=volume(ray,vec3(-.1,1.129,.378),vec3(.097,.124,.133));
            seat=max(seat,volume(ray,vec3(-.141,.89,.378),vec3(.099,.237,.23)));
            float trim=volume(ray,vec3(.48,1.361,0.),vec3(.033,.036,.155));
            float cabin=max(max(.28*occupant,.22*seat),.32*trim);
            result*=1.-cabin*(1.-smoothstep(18.,30.,meters));
            result*=1.-.32*smoothstep(1.368,1.5,vCabin.y);
          }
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
      }`})}function _o(o){return new C0({uniforms:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
      }`})}const kt=[42671,16052711,3492180,15462387,12663624,3689832,2437177,12173771,1404279,16250607,8753287];function Ro(){const o=[];for(const[n,l]of re.entries()){const a=n===0?[0,3.12]:[0];for(const t of a){const e=Math.floor(l.length/28);for(let c=0;c<e;c++){if(t&&c%3===2)continue;const u=l.offset+c*l.length/e-(t?13.5:0),s=t?c%7===0:n>0&&c%10===2,f=(c*7+n*4+(t?2:0))%kt.length,r=s?1281181:kt[f],d=n===0?Et:n===1?10.2:9.15;o.push({road:l,lane:t,start:u,color:r,kind:s?2:f===0?1:0,speed:d})}}}return o}function Fo(o,n,l=[]){const a=Ro(),t=qo(n),e=[];function c(W,L,C,j=t,N=!1){const U=new Q0(L,j,C);return U.name=W,U.frustumCulled=!1,U.instanceMatrix.setUsage(ie),N&&(U.setColorAt(0,new ve),U.instanceColor.setUsage(ie)),e.push(U),o.add(U),U}const u=c("街巷 · 远车",zt(!1),l.length+a.length,t,!0),s=c("环路 · 远车",zt(!0),a.length,t,!0),f=[c("通勤 · 轿车",Mt(!1),124,t,!0),c("通勤 · 出租",Mt(!0),62,t,!0),c("通勤 · 公交",Lo(),16,t,!0)],r=c("车轮",No(),808),d=new be(1,1).rotateX(-Math.PI/2),p=c("底盘遮蔽",d,1400,_o(n)),h=c("近光灯",d,a.length,new C0({uniforms:n,transparent:!0,depthWrite:!1,blending:et,vertexShader:`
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
      }`})),g=new u0,x=new u0,i=new N0,m=new N0,M=new N0,v=new ve,b=new u0,k=new e1(g,12),y=new t1,w=new N0;function D(W,L,C,j){const N=g.distanceToSquared(b);if(N>108**2&&!y.intersectsSphere(k))return;const U=W.kind===2,Y=f[W.kind],c0=N<(U?74**2:50**2)&&Y.count<Y.instanceMatrix.count,o0=c0?Y:U?s:u;if(i.makeRotationY(L).setPosition(g),j<1&&i.scale(x.setScalar(j)),o0.setMatrixAt(o0.count,i),o0.setColorAt(o0.count++,v.setHex(W.color,o1)),c0){const l0=U?.506:.338;for(const i0 of P0)for(const d0 of P0){const v0=U?d0>0?2.93:-3.3:1.427*d0;m.makeRotationZ(-C/l0),m.scale(x.set(l0,l0,l0*i0)),m.setPosition(v0,l0,i0*(U?1.125:.815)),r.setMatrixAt(r.count++,M.multiplyMatrices(i,m))}}W.speed&&n.uNight.value>.001&&N<225**2&&(m.makeScale(8,1,U?9.5:6.6),m.setPosition(U?9.15:6.23,.025,0),h.setMatrixAt(h.count++,M.multiplyMatrices(i,m))),N<260**2&&p.count<p.instanceMatrix.count&&(m.makeScale(U?12.85:5.865,1,U?3.71:2.79),m.setPosition(0,.011,0),p.setMatrixAt(p.count++,M.multiplyMatrices(i,m)))}return(W,L)=>{b.copy(L.position),L.updateMatrixWorld(),y.setFromProjectionMatrix(w.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));for(const C of e)C.count=0;for(const C of a){const j=C.start+W*C.speed,N=at(C.road,j,C.lane,g,x),U=Math.min(1,Math.min(N,1-N)*C.road.length/14);U>.001&&D(C,Math.atan2(-x.z,x.x),j,U)}for(const C of l)g.set(C.x,C.y,C.z),g.distanceToSquared(b)<1200**2&&D(C,C.yaw,0,1);for(const C of e)if(C.visible=C.count>0,!!C.visible)for(const j of[C.instanceMatrix,C.instanceColor])j&&(j.clearUpdateRanges(),j.addUpdateRange(0,C.count*j.itemSize),j.needsUpdate=!0)}}const Bo=`attribute vec4 _surface;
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
`,Eo=`uniform bool uMirror;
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
`,Te=[["ballglass",6,"247285","43586a",.707,.15],["ST",8,"628695","627987",.72,.123],["STbelt",9,"344b57","5a6d78",.63,.245],["STcap",2,"648795","5f7e8d",.75,.108],["JM",1,"365669","7d898d",.62,.146],["JMside",3,"334f5e","888e91",.51,.18],["SWfront",2,"47738c","607788",.77,.104],["SWside",0,"336180","446780",.71,.11],["opglass",8,"142b42","38454c",.79,.115],["ruby",6,"cc2657","7a5362",.56,.151],["IFC",2,"618ca0","638594",.68,.123],["aurora",0,"c7994a","b08536",.81,.117],["blue",1,"2b5471","436780",.63,.13],["hotel",3,"426077","ddd4bd",.67,.183],["ice",8,"77a0a8","7394a1",.58,.14],["podium",3,"293e4b","a29c94",.55,.21],["office",0,"36526b","576771",.62,.16],["silica",2,"738694","88979a",.65,.14],["smoke",1,"424946","817b72",.52,.181],["grid",3,"405265","9d9f9b",.6,.172],["steelglass",1,"3a5e64","7a8481",.53,.188],["sand",4,"354e5b","c7b69a",.37,.213],["masonry",4,"314452","a79886",.38,.202],["res",5,"445563","c9c8bd",.32,.24],["apartment",5,"2c4858","a1998f",.37,.25],["brick",4,"304953","8f5440",.3,.215],["whitewall",4,"3e5055","deded5",.34,.234],["store",1,"2a4750","8f8b89",.55,.21],["silk",-1,"c6c7c6","c6c7c6",.34,.27],["trim",-1,"bfc5c9","bfc5c9",.56,.25],["rib",-1,"637784","637784",.51,.31],["alloy",-1,"a4b0b5","a4b0b5",.62,.31],["lip",-1,"e2e4e0","e2e4e0",.44,.246],["stainless",-1,"838d91","838d91",.68,.29],["silver",-1,"bfbdb2","bfbdb2",.52,.336],["alum",-1,"d4d0c8","d4d0c8",.47,.39],["seam",-1,"203f50","203f50",.42,.24],["white",-1,"f3f2e9","f3f2e9",.05,.32],["red",-1,"b8202c","b8202c",.22,.317],["brass",-1,"c9954a","c9954a",.71,.28],["roof",-1,"807d7a","807d7a",.024,.65],["steel",-1,"595f63","595f63",.55,.43],["charcoal",-1,"192638","192638",.26,.31],["lite",-1,"c7c4bd","c7c4bd",.13,.59],["concrete",-1,"a5a196","a5a196",.08,.65],["dust",-1,"938b83","938b83",.02,.75],["cap",-1,"827e78","827e78",.18,.59],["clay",-1,"a25e43","a25e43",.03,.72],["land",-1,"615f54","615f54",.005,.76],["wall",-1,"787368","787368",.02,.72],["river",-1,"42534e","42534e",0,.081],["grass",-1,"597a36","597a36",.014,.84],["road",-1,"414448","414448",.04,.57],["walk",-1,"afa597","afa597",.026,.57],["paint",-1,"ded5bd","ded5bd",.07,.52],["kerb",-1,"a8a193","a8a193",.02,.74],["black",-1,"181d22","181d22",.36,.29],["cab",-1,"4aaab8","4aaab8",.36,.246],["smokeCar",-1,"476876","476876",.53,.24],["auto",-1,"153345","153345",.71,.146],["fleet",-1,"d1bb73","d1bb73",.23,.26],["treebark",-1,"4b4032","4b4032",0,.79],["pine",-1,"264521","264521",.02,.72],["leaf",-1,"4d7227","4d7227",.025,.57],["plant",-1,"315b28","315b28",.01,.62],["summer",-1,"668234","668234",.025,.56],["willow",-1,"577836","577836",.015,.63],["stone",-1,"dbdcd6","dbdcd6",.15,.45],["foam",-1,"c5d7d5","c5d7d5",0,.5],["navy",-1,"152f47","152f47",.28,.27],["signal",-1,"ef5420","ef5420",.17,.32],["wood",-1,"926840","926840",.06,.58],["deck",-1,"bc9872","bc9872",.08,.51],["shade",-1,"496068","496068",0,.5],["spray",-1,"aabdbe","aabdbe",0,.5],["swell",-1,"899b9d","899b9d",0,.5],["sole",-1,"303743","303743",0,.5],["胡桃木",-1,"824427","824427",.05,.238],["暖白石",-1,"e8dfce","e8dfce",.039,.205],["黑钛",-1,"27272a","27272a",.711,.275],["拉丝黄铜",-1,"cf9758","cf9758",.8,.22],["香槟色",-1,"f1d59d","f1d59d",.13,.35],["窗纱",-1,"ded3c1","ded3c1",0,.69],["绒毯",-1,"b4aa9d","b4aa9d",0,.85],["蜜蜡皮革",-1,"ae5930","ae5930",0,.32],["滚边",-1,"e3b382","e3b382",0,.42],["软包",-1,"e2d5b8","e2d5b8",0,.84],["茶杯",-1,"f4f3e7","f4f3e7",0,.106],["美式",-1,"442113","442113",0,.084],["湖蓝",-1,"216272","216272",.18,.215],["宣纸",-1,"ece9df","ece9df",0,.47],["书封",-1,"c24d29","c24d29",0,.49]],T0=o=>({value:o}),oe=matchMedia("(pointer:coarse)").matches||innerWidth<780;function Go(){const o=new Uint8Array(Te.length*8);Te.forEach(([,l,,a,t,e],c)=>{o.set([Math.max(0,l),t*255,e*255,255],4*c),o.set([0,2,4].map(u=>parseInt(a.slice(u,u+2),16)),4*(c+Te.length))});const n=new ot(o,Te.length,2);return n.needsUpdate=!0,n}function Gt(o){const n=document.createElement("canvas");n.width=o.width,n.height=o.height;const l=n.getContext("2d",{willReadFrequently:!0});return l.drawImage(o,0,0),o.close(),{cv:n,ctx:l}}function Vo(o){const{cv:n,ctx:l}=Gt(o),a=n.width,t=new Uint16Array(a*a);for(let e=0;e<a;e+=128){const c=l.getImageData(0,e,a,128).data;for(let u=0;u<c.length;u+=4)t[e*a+u/4]=c[u]*256+c[u+1]}return n.width=n.height=1,(e,c)=>t[Math.floor(c+a/2)*a+Math.floor(e+a/2)]*.1}function Oo(o){const{cv:n,ctx:l}=Gt(o),a=n.width/5,t=n.height/2,e=new Uint8Array(a*t*4*10);for(let u=0;u<10;u++)e.set(l.getImageData(u%5*a,Math.floor(u/5)*t,a,t).data,u*a*t*4);n.width=n.height=1;const c=new i1(e,a,t,10);return c.wrapS=c.wrapT=We,c.generateMipmaps=!0,c.magFilter=Tt,c.minFilter=Dt,c.anisotropy=4,c.needsUpdate=!0,c}async function Ho(o,n,l=!1){const a=new n1({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=new He,e=new jt(45,1,1.25,24e3);a.setClearColor(12440806);const c=new f1().setMeshoptDecoder(d1);let u=0;async function s(G){const s0=G==="towers.glb"||G==="env.webp"?"?v=north21":"",f0=await fetch("./world/"+G+s0);if(!f0.ok)throw Error(G+" "+f0.status);const t0=await f0.arrayBuffer();return u+=t0.byteLength,n(Math.min(.91,u/202e5)),t0}async function f(G){const s0={colorSpaceConversion:"none"};if(G==="summer.webp"&&(oe||a.capabilities.maxTextureSize<7680)){const f0=Math.min(3840,a.capabilities.maxTextureSize);Object.assign(s0,{resizeWidth:f0,resizeHeight:Math.round(f0*1200/7680),resizeQuality:"high"})}return createImageBitmap(new Blob([await s(G)],{type:G.endsWith("png")?"image/png":"image/webp"}),s0)}async function r(G){const s0=new c1(await f(G+".webp"));return s0.flipY=!1,s0.wrapS=We,s0.wrapT=G==="sky"||G==="env"||G==="summer"?r1:We,s0.needsUpdate=!0,s0}const[d,p,h,g,x,i,m,M,v,b,...k]=await Promise.all([...["sky","summer","land","wood","stone","env"].map(r),f("panels.webp").then(Oo),f("height.png").then(Vo),s("leaves.bin"),s("lamps.bin"),...["towers","downtown","horizon","embankment","lounge","river"].map(async G=>(await c.parseAsync(await s(G+".glb"),"")).scene)]),y=Math.min(a.capabilities.maxTextureSize,oe?2048:4096),w=new Ke(y,y,Qe),D=new qe(y,y,{depthTexture:w}),W=new $e(-1300,1300,1300,-1300,1,4400),L=new u0(-80,134,-70);W.position.copy(L).addScaledVector(new u0(-.6392,.7042,.3077),2200),W.lookAt(L),W.updateMatrixWorld();const C=new N0().multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),j={uHeight:T0(900),uSky:T0(d),uAnime:T0(!1),uSummerSky:T0(p),uLand:T0(h),uWood:T0(g),uStone:T0(x),uEnv:T0(i),uPalette:T0(Go()),uPanels:T0(m),uNight:T0(0),uTime:T0(0),uMirror:T0(!1),uDepth:T0(w),uSunMatrix:T0(C),uTexel:T0(1/y)},N=new C0({uniforms:j,vertexShader:Bo,fragmentShader:he+M1+Eo,side:q0,vertexColors:!0}),U={};k.forEach((G,s0)=>{G.traverse(f0=>{if(f0.isMesh){if(!f0.geometry.getAttribute("_surface"))throw Error("Material table missing");f0.material.dispose(),f0.material=N,U[f0.name]=f0}}),s0!==k.length-1&&t.add(G)}),b1(U),U.Lounge.visible=!1,t.add(go(U));const Y=Wo(U.Roads),c0=X1(t,j,U),o0=new Pt({side:q0});t.overrideMaterial=o0,a.setRenderTarget(D),a.render(t,W),a.setRenderTarget(null),t.overrideMaterial=null,o0.dispose();const l0=new s1(15070207,14271920,1.97),i0=new a1(16773599,2.05);i0.position.set(-.6392,.7042,.3077);const d0=new we;t.add(l0,i0,d0);const v0=Fo(d0,j,Y),J=co(t,j),K=[],E=wo(d0,j,K),e0=bo(l?3072:oe?1024:2048,j,d0),H=ho(t,U,j),P=po(t,j);fo(t,j),H1(t,j,v,U,K),xo(t,j,b);const S=k1(t,j),z=vo(t,j),R=w1(t),F=x1(a,oe,l,t,j),$=matchMedia("(prefers-reduced-motion: reduce)");let X=1,A=!0,I=!1;function O(){const G=o.clientWidth||innerWidth,s0=o.clientHeight||innerHeight,t0=l?1:Math.min(devicePixelRatio,Math.sqrt((oe?112e4:285e4)/(G*s0)),oe?2:1.65)*X,a0=Math.max(2,Math.round(G*t0)),p0=Math.max(2,Math.round(s0*t0));a.setSize(a0,p0,!1),j.uHeight.value=p0,e.aspect=G/s0,e.updateProjectionMatrix(),z.resize(Math.ceil(a0*.52),Math.ceil(p0*.52)),A=!0}O();const B=new N0;let Q=-100,Z=0,q=0;const _=qt()[0],T=new fe;function V(G,s0){const f0=$.matches?0:s0;if(G==="ferry")return _t(T,_,f0,0),{target:T.position.clone().setY(5.31)};if(G==="taxi"){const t0=le.clamp(f0-4,0,2);return To(Math.min(f0,4)+t0-.25*t0*t0)}return null}let r0;function n0(G,s0=!1,f0=G){const t0=$.matches&&!l?0:f0;j.uTime.value=t0;const a0=j.uAnime.value,p0=I&&!a0?1:0,w0=j.uNight.value;j.uNight.value=$.matches||l||a0?p0:le.clamp(p0,w0-1.45*(G-q),w0+1.45*(G-q)),q=G,l0.intensity=1.97-1.47*j.uNight.value,i0.intensity=2.05-1.73*j.uNight.value,c0(t0,e),J(t0,e),v0(t0,e),E(t0,e),e0(a,e),d0.parent!==t&&t.add(d0),H(t0),P(t0),R(a0,t0,e),S();const m0=e.userData.inside;U.Lounge.visible=!!m0,e.updateMatrixWorld();const b0=!e.matrixWorld.equals(B)||Z!==e.fov;if(s0||A||b0||G-Q>(oe?.38:.18)||w0!==p0){const h0=["Lounge","Trunks","Groves","Green","Outer","Outline","Roads"];for(const g0 of h0)U[g0].visible=!1;d0.visible=!1,z.reflect(a,e),d0.visible=!0;for(const g0 of h0)U[g0].visible=!0;U.Lounge.visible=!!m0,Q=G,A=!1}a0?r0=F.draw(e):a.render(t,e),B.copy(e.matrixWorld),Z=e.fov}if(n(.955),await a.compileAsync(t,e),a.getContext().isContextLost())throw Error("WebGL context lost");return{camera:e,resize:O,heightAt:M,draw:n0,track:V,setAnime(G){j.uAnime.value!==G&&(j.uAnime.value=G,A=!0,G||F.release())},setNight(G){I=G},setScale(G){G!==X&&(X=G,O())},stats:()=>({...j.uAnime.value?r0:a.info.render,width:o.width,height:o.height,scale:X})}}export{Ho as createView};
