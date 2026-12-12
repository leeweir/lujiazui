import{h as d0,U as Pt,g as N0,B as G0,ac as b0,K as Bt,ad as D0,ae as Et,E as et,x as _0,I as at,C as ut,af as Le,ag as St,X as st,ah as Gt,ai as Vt,aj as Ne,ak as Ue,al as de,am as ht,i as Re,an as vt,c as xt,ao as ue,ap as Ft,aq as ve,ar as $t,O as pt,as as Ot,at as qe,au as Fe,av as Xt,W as xe,R as At,m as he,p as pe,aw as _e,w as yt,ax as Be,S as Ee,Q as Ge,ay as ge,az as me,Y as ye,aA as we,aB as be,ab as Ve,aC as Oe,e as Xe,aD as Ye,aE as He,D as Ze,a3 as $e,s as Ke,aF as Je}from"./three-DyVWQWMR.js";import{m as Qe,G as t1,M as e1}from"./gltf-AgRhlG3p.js";import"./index-DJ2BuROn.js";const o1=[[-930,11,111,6.97,1.021,0],[-751,-238,-58,4.35,1.17,1],[-1055,367,86,5.01,1.01,1],[-944,675,-127,6.1,1.1,0],[-617,850,33,5.14,1.33,1],[-342,1048,-157,5.07,1.04,0],[25,1177,18,5.59,1.485,1],[312,1244,-167,8.24,1.18,0],[691,1131,1,4.47,1.34,1],[830,1389,-173,5.15,1.248,1],[1099,1132,3,6.03,1.15,0],[-376,-643,-47,6.31,1.16,0],[-648,-442,129,5.427,1.568,1],[-74,-1039,-45,5.47,1.33,1]],n1=[[[-344.27,271.07],[-344.75,280.16],[-342.38,291.07],[-326.33,327.32],[-315.97,348.35],[-303.5,368.74],[-283.37,396.27],[-273.92,407.02],[-269.74,411.78],[-255.28,427.28],[-235.43,446.42],[-218.46,461.44],[-214.73,464.74],[-184.18,489.67],[-146.56,515.82],[-132.04,525.88],[-118.46,536.88],[-87.6,560.57],[-76.76,568.89],[-44.51,593.41],[44.91,662.28],[58.37,672.51]],[[-395.74,268.2],[-400.35,267.57],[-412.63,269.26],[-424.46,276.89],[-465.62,305.44],[-499.01,328.61],[-507.99,334.75],[-518.24,343.73],[-590.58,404.35],[-597.63,409.7]],[[-138.72,535.08],[-152.71,524.91],[-189.93,497.9],[-229.2,465.89],[-256.08,441.42],[-272.47,424.66],[-288.01,408.33],[-303.22,387.43],[-315.56,368.91],[-329,344.02],[-351.04,296.9],[-361.35,282.07]],[[-604.34,400.16],[-598.25,394.86],[-543.46,350.86],[-524.61,335.71],[-513.85,326.85],[-504.98,321.34],[-494.59,314.62],[-452.32,287.34],[-428.29,271.73],[-420.12,266.53],[-410.57,259.11],[-400.41,249.81]],[[-358.74,49.02],[-358.43,105.01],[-359.96,172.74],[-360.03,175.67],[-360.44,194.21],[-359.38,204.73],[-356,213.28],[-351.27,223.03],[-350.17,226.59]],[[-369.02,169.34],[-368.96,153.91],[-369.02,78.26],[-368.58,48.69]]],Yt={boats:o1,roads:n1};function s1(e){const n=new d0;for(const[c,i]of Object.entries(e)){const t=/^Sign(1[4-9])$/.test(c);if(!t&&!["CBD","City","Outer","Outline"].includes(c))continue;const{position:o,_surface:a}=i.geometry.attributes;if(t){for(let l=0;l<o.count;l++)a.setZ(l,77);continue}i.updateWorldMatrix(!0,!1);const d=i.geometry.index.array,s=new Float32Array(o.count);for(let l=0;l<o.count;l++){const r=a.getX(l);r<10||r>27||(s[l]=n.fromBufferAttribute(o,l).applyMatrix4(i.matrixWorld).y)}for(let l=0;l<d.length;l+=3){const r=d[l],f=d[l+1],g=d[l+2],x=Math.max(s[r],s[f],s[g]);if(x<6)continue;const z=Math.min(255,Math.round(x));for(let p=l;p<l+3;p++){const u=d[p];a.setW(u,Math.max(z,a.getW(u)))}}a.needsUpdate=!0}}const a1=`float joint(float x, float size) {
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
`,wt=[1,.555,.225],bt=[1,.828,.597],Kt=[.53,.78,1];function c1(e,n){const c=[],i=[];for(const[s,l]of[[.153,0],[.104,1],[.35,2]])for(const[r,f]of[[-1,0],[0,1],[1,0],[0,-1]])c.push(r*s,l,f*s);for(let s=0;s<4;s++){const l=(s+1)%4;for(const r of[0,4])i.push(s+r,l+r,s+r+4,s+r+4,l+r,l+r+4)}i.push(8,9,10,8,10,11);const t=new G0;t.setAttribute("position",new b0(c,3)),t.setIndex(i);const o=new D0({uniforms:n,vertexShader:`uniform float uNight;
      varying vec3 tint;
      void main(){
        vec3 base=instanceMatrix[3].xyz;
        vec3 p=base+position;
        float rise=instanceMatrix[1].y;
        if(position.y>0.)p.y=base.y+rise+(position.y>1.? .14:-.12);
        tint=position.y>1.?instanceColor*(.32+.68*uNight):vec3(.17,.197,.235);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.);}`}),a=new at(t,o,e.length),d=new N0;return e.forEach(([s,l,r,f,g],x)=>{a.setMatrixAt(x,d.makeScale(1,l-f,1).setPosition(s,f,r)),a.setColorAt(x,new ut(...g))}),a.frustumCulled=!1,a}function Jt(e,n,c){if(!e)return;e.updateWorldMatrix(!0,!1);const{position:i,normal:t,_surface:o}=e.geometry.attributes,a=e.geometry.index.array,d=Array.from({length:3},()=>new d0);for(let s=0;s<a.length;s+=3){if(o.getX(a[s])!==n)continue;let l=0;for(let p=0;p<3;p++){const u=d[l].fromBufferAttribute(i,a[s+p]).applyMatrix4(e.matrixWorld);Math.abs(u.y-(n===49?4.09:4.288))<.03&&l++}if(l!==2)continue;const[r,f]=d,g=r.distanceTo(f);if(g<2||g>290||Math.abs(r.x)>2200||Math.abs(r.z)>1900)continue;let x=(f.z-r.z)/g,z=(r.x-f.x)/g;x*t.getX(a[s])+z*t.getZ(a[s])<0&&(x=-x,z=-z),c(r,f,g,x,z)}}function r1(e,n){const c=new Pt;c.name="浦江 · 岸灯与街灯",e.add(c);for(const w of e.children){if(!w.isPoints)continue;const k=w.geometry.attributes.kind;k?.count>4&&k.getX(k.count-1)===2&&k.getX(0)===0&&w.geometry.setDrawRange(k.count-4,4)}const i=[],t=[],o=[],a=[],d=[],s=[],l=[];function r(w,k,m,h,C,I){i.push(w,k,m),t.push(h[0]*I,h[1]*I,h[2]*I,C)}function f(w,k,m,h,C,I,N,M,W,P,q=!1){const O=o.length/3;for(const s0 of[-1,1])for(const e0 of[-1,1])o.push(w+s0*h+e0*I,k+e0*N,m+s0*C+e0*M),a.push(W[0]*P,W[1]*P,W[2]*P),d.push(s0+(q?4:0),e0);s.push(O,O+1,O+2,O+1,O+3,O+2)}function g(w,k,m,h,C,I,N){l.push([w,k,m,h,C]),r(w,k,m,C,N,I)}const x=new Map;Jt(e.getObjectByName("Roads"),55,(w,k,m)=>{const h=Math.max(1,Math.round(m/32));for(let C=0;C<h;C++){const I=(C+.5)/h,N=w.x+(k.x-w.x)*I,M=w.z+(k.z-w.z)*I,W=Math.round(N/12)+512*Math.round(M/12);if(Math.hypot(N+374.05,M+238.13)<113)continue;let P=!1;for(let O=-512;O<=512;O+=512)for(let s0=-1;s0<=1;s0++){const e0=x.get(W+O+s0);e0&&(N-e0[0])**2+(M-e0[1])**2<144&&(P=!0)}if(P||x.has(W))continue;x.set(W,[N,M]);const q=W%7===0?Kt:W%3===0?wt:bt;g(N,11.82,M,4.23,q,.75+.18*Math.sin(W),10),f(N,4.118,M,10,0,0,0,10,q,.148)}}),Jt(e.getObjectByName("Terrain"),49,(w,k,m,h,C)=>{const I=Math.max(1,Math.round(m/21)),N=k.x-w.x,M=k.z-w.z,W=w.x<-930||w.z<-930,P=W?wt:bt;f((w.x+k.x)/2-.73*h,3.94,(w.z+k.z)/2-.73*C,N*.5,M*.5,0,.86,0,P,.88,!0);for(let q=0;q<I;q++){const O=(q+.5)/I,s0=w.x+N*O,e0=w.z+M*O,a0=Math.sin(s0*.019+e0*.027)>.62&&!W?Kt:wt,f0=.95+.13*Math.sin(1.618*s0+e0);g(s0+3.5*h,9.45,e0+3.5*C,3.97,P,f0,12),f(s0+5*h,4.018,e0+5*C,6.4*C,-6.4*h,5*h,0,5*C,P,.24*f0);for(const u0 of[-1,1]){const K=s0+N*u0*.25/I-.72*h,J=e0+M*u0*.25/I-.72*C;f(K,2.68,J,5*C,-5*h,0,2.06,0,a0,.51*f0),r(K,3.72,J,a0,5.1,.69*f0)}}});const z=new N0;e.getObjectByName("陆家嘴环路 · 城市家具")?.traverse(w=>{if(!(!w.isInstancedMesh||w.material.emissive?.getHex()!==16766100))for(let k=0;k<w.count;k++){w.getMatrixAt(k,z);const[m,h,C]=z.elements.slice(12,15);if(h<12)continue;const I=h>13;if(r(m,h-.045,C,bt,I?3.8:12,I?.56:1.14),I){const N=(m+374.05)/52.61,M=(C+238.13)/52.61;f(m+3.6*N,10.614,C+3.6*M,4*M,-4*N,3.25*N,0,3.25*M,wt,.126)}else f(m,4.118,C,11,0,0,0,11,bt,.205)}});const p={uniforms:n,transparent:!0,blending:Et,depthWrite:!1},u=new G0;u.setAttribute("position",new b0(i,3)),u.setAttribute("light",new b0(t,4));const A=new Bt(u,new D0({...p,vertexShader:`attribute vec4 light;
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
      }`})),D=new G0;D.setAttribute("position",new b0(o,3)),D.setAttribute("color",new b0(a,3)),D.setAttribute("uv",new b0(d,2)),D.setIndex(s);const v=new et(D,new D0({...p,side:_0,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`uniform float uNight;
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
      }`}));return c.add(c1(l,n),v,A),(w,k)=>{c.visible=n.uNight.value>.001}}const i1=[[-620.98,59.19],[-619.96,53.6],[-618.68,50.28],[-614.21,50.14],[-611.95,40.61],[-608.61,34.18],[-605.13,29.18],[-607.44,27.65],[-582.91,-21.68],[-431.24,54.5],[-384.96,59.06],[-386.59,146.93],[-406.16,160.61],[-423.4,172.64],[-472.9,147.84],[-563.6,102.45],[-554.38,85.51],[-557.53,80.47],[-563.51,84.32],[-576.19,87.97],[-591.45,85.97],[-602.07,83.6],[-614.59,75.97],[-619.96,68.09]],l1=[[-131.08,264.83],[-122.65,258.73],[-110.42,255.12],[-97.31,256.04],[-86.43,260.28],[-78.27,266.99],[-71.84,276.41],[-69.44,288.26],[-82.05,293.17],[-95.26,294.2],[-107.27,291.14],[-117.26,284.32],[-124.69,275.77]],f1=[[-325.65,79.74],[-324.38,46.68],[-302.75,39.89],[-286.3,40.88],[-279.92,57.37],[-280.5,75.96],[-298.57,89.93],[-317.99,89.41]],d1=[[-437.94,-71.78],[-437.5,-78.88],[-436.22,-85.65],[-435.09,-89.82],[-433.34,-95.64],[-430.79,-101.79],[-426.95,-106.11],[-421.84,-107.38],[-411.62,-105.09],[-401.22,-102.02],[-392.45,-97.97],[-389.39,-93.14],[-389.64,-88.3],[-391.18,-79.92],[-392.97,-71.53],[-395.52,-64.66],[-399.36,-59.06],[-405.06,-56.49],[-413.49,-58.02],[-417.36,-59.1],[-424.47,-61.07],[-432.4,-64.38],[-436.23,-66.93]],u1=[[-239.32,113.07],[-227.75,103.19],[-206.13,92.35],[-191.26,97.66],[-179.24,126.56],[-198.52,144.34],[-214.99,151.34],[-226,144.78],[-235.48,126.89]],v1=[[-427.23,-239.99],[-394.78,-275.85],[-360.83,-245.42],[-393.27,-209.56]],x1=[[-298.57,89.93],[-280.5,75.96],[-279.92,57.37],[-286.3,40.88],[-276.46,41.48],[-273.73,-14.49],[-263.06,-21.65],[-202.18,-20.16],[-181.14,-32],[-135.77,-60.08],[-104.16,-28.54],[-111.6,-21.74],[-108.03,-14.03],[-120.98,3.79],[-106.7,46.97],[-105.14,51.67],[-103.16,57.38],[-97.67,73.19],[-102.01,79.8],[-119.52,85.86],[-124.06,87.58],[-128.66,89.09],[-136.29,92.07],[-134.13,96.52],[-157.03,107.4],[-165.81,86.67],[-191.26,97.66],[-206.13,92.35],[-227.75,103.19],[-239.32,113.07],[-242.94,107.66],[-248.35,103.15],[-256.54,97.69],[-264.59,93.95],[-273.96,91.75]];function h1({beam:e,band:n,face:c,point:i,rise:t,finish:o}){const a=U=>o(U,0,"window"),d=o(10794172),s=o(1649977),l=o(1320235,200727,!0),r=o(13952234,8628923),f=o(15333375,10936062),g=o(15919051,16758878),x=o(15000796),z=o(16579315,16773595),p=o(15082276,15800340),u=o(13156520),A=o(12090711,5579793),D=o(7438987),v=340.1/87,w=(U,R,b)=>i(0,U,b,R),k=(U,R,b)=>U.clone().lerp(R,b),m=(U,R,b,E)=>e(U,R,b,E,E),h=(U,R,b,E,o0)=>c(U,t(R,E),t(b,E),t(b,o0),t(R,o0)),C=(U,R)=>Math.hypot(U[0]-R[0],U[1]-R[1]);function I(U,R){const b=U.length,E=U.map(([X,n0],i0)=>{const[v0,r0]=U[(i0+1)%b],c0=C([X,n0],[v0,r0]);return[(r0-n0)/c0,(X-v0)/c0]}),o0=U.map(([X,n0],i0)=>{const[v0,r0]=E[(i0+b-1)%b],[c0,g0]=E[i0],M0=Math.max(.4,1+v0*c0+r0*g0);return(p0,y0)=>w(X+y0*(v0+c0)/M0,n0+y0*(r0+g0)/M0,p0)});for(let X=0;X<b;X++){const n0=(X+1)%b,i0=C(U[X],U[n0]),v0=(M0,p0,y0=0)=>k(o0[X](p0,y0),o0[n0](p0,y0),M0);R({P:v0,panel:(M0,p0,y0,x0,m0=0,T0=1)=>h(M0,v0(m0,0,x0),v0(T0,0,x0),p0,y0),strip:(M0,p0,y0,x0,m0=0,T0=1)=>e(M0,v0(m0,p0,x0),v0(T0,p0,x0),.34,y0),teeth:(M0,p0,y0,x0,m0,T0)=>{const U0=Math.max(1,Math.round(i0/m0));for(let E0=0;E0<U0;E0++)m(M0,v0(E0/U0,p0,x0),v0(E0/U0,y0,x0),T0)},w:i0,i:X})}}const N={A:"006CC0|3494",B:"000C9CCAC89606|96C4C29000",C:"CAAC2C0A0220A0C2",D:"000C8CC8C48000",E:"CC0C00C0|0696",F:"CC0C00|0696",H:"000C|C0CC|06C6",I:"606C",L:"0C00C0",M:"000C65CCC0",N:"000CC0CC",P:"000CACCA C8 A606",R:"000CACCA C8 A606|66C0",S:"CAAC2C0A0826A6C4C2A02002",T:"0CCC|6C60",U:"0C0220A0C2CC",正:"0BCC|6B61|66B6|2621|01C1",大:"08C8|6C663200|66A2C0",广:"7C8A|CA2A2500",场:"0949|2C22|0143|5BCB67C7B180|8763|A78360"};function M(U,R,b,E,o0,X,n0,i0,v0){const r0=(o0-E)/b.length;for(let c0=0;c0<b.length;c0++){const g0=N[b[c0]];if(g0)for(const M0 of g0.replaceAll(" ","").split("|")){let p0;for(let y0=0;y0<M0.length;y0+=2){const x0=R(E+r0*(c0+.1+.8*parseInt(M0[y0],16)/12),X+parseInt(M0[y0+1],16)*n0/12,i0);p0&&p0.distanceToSquared(x0)>1e-4&&m(U,p0,x0,v0),p0=x0}}}}function W(U,R,b){const E=(X,n0)=>U(.5+X/R,b+n0,1.91),o0=[[0,-2.02],[2.06,0],[0,2.02],[-2.06,0]];for(let X=0;X<4;X++){const[n0,i0]=o0[X],[v0,r0]=o0[(X+1)%4],c0=E(-6.1+n0,i0),g0=E(-6.1+v0,r0);c(p,c0,g0,E(-6.1+n0+v0,i0+r0),E(-6.1+n0+v0,i0+r0))}M(s,U,"HSBC",.5-3.26/R,.5+8.29/R,b-1.44,2.88,1.98,.426)}const P=[a(8957382),a(10534604),a(6523561),a(7971260)],q=o(12244959,1846326,!0),O=o(11258066,793896);for(const[U,R,b]of[[f1,254,!0],[u1,263.9,!1]])I(U,({i:E,w:o0,P:X,panel:n0,strip:i0,teeth:v0})=>{const r0=x0=>{const m0=X(x0,0);return R+5.84+(m0.x+(b?303:210))*(b?-.138:.125)+.044*(m0.z+(b?64:122))},c0=R-15.9,g0=P[(E+(b?0:2))%4];n0(g0,4,c0,1.064);for(let x0=2;x0<66;x0++){const m0=4+x0*v;if(m0>c0)break;const T0=x0===23||x0===24||x0===43||x0===44;if(n0(T0?l:O,m0-.122,m0+(T0?3.33:1.18),1.148),T0)for(let U0=0;U0<6;U0++)n0(D,m0+.146+U0*.553,m0+.268+U0*.553,1.203);n0(x0%4?d:x,m0-.08,m0+.128,1.22)}if(o0>20){const x0=4+44*v+3.4,m0=E%2,T0=X(m0,x0,1.28),U0=X(1-m0,x0,1.28),E0=X(m0?.41:.59,c0,1.38),It=X(m0,c0,1.28);c(P[(E+2)%4],T0,U0,E0,It);const gt=X(0,0,1.31).sub(X(0,0,1.23));for(let Lt=1;Lt<21;Lt++){const mt=(Lt*v-3.4)/(c0-x0);if(mt>=1)break;const Zt=Math.min(1,mt+1.016/(c0-x0));c(q,k(T0,It,mt).add(gt),k(U0,E0,mt).add(gt),k(U0,E0,Zt).add(gt),k(T0,It,Zt).add(gt))}m(d,U0,E0,.28)}v0(d,4,c0,1.43,2.07,.112),m(r,X(0,4,1.412),X(0,r0(0),1.412),.425);const M0=r0(0),p0=r0(1);c(q,X(0,c0,1.41),X(1,c0,1.41),X(1,p0,1.41),X(0,M0,1.41));for(let x0=0;x0<19;x0++){const m0=T0=>c0+(r0(T0)-c0)*(x0+.11)/19;c(x0%4===0?s:d,X(0,m0(0),1.51),X(1,m0(1),1.51),X(1,m0(1)+.462,1.51),X(0,m0(0)+.462,1.51))}const y0=Math.round(o0/1.82);for(let x0=0;x0<y0;x0++)m(d,X(x0/y0,c0,1.53),X(x0/y0,r0(x0/y0),1.53),.188);m(f,X(0,M0,1.49),X(1,p0,1.49),.556),c(d,X(0,M0,1.51),X(1,p0,1.51),X(1,p0,-.44),X(0,M0,-.44)),i0(r,c0,.525,1.52),b&&(E===0||E===5)&&(n0(o(16250093,11445914),c0-6,c0-.23,1.76,.5-9/o0,.5+9/o0),W(X,o0,c0-3.123))});const s0=[o(6860470,1262936),o(12903386,4818820),o(8635589,2254453),x];I(x1,({i:U,P:R,panel:b,strip:E,w:o0,teeth:X})=>{if(U<3||U>=26&&U<=28)return;b(l,4,31.63,.525),X(d,4,31.68,.688,2.76,.181);const n0=Math.max(1,Math.round(o0/4.66));for(let i0=0;i0<n0;i0++){const v0=R(i0/n0,15.21,.74),r0=R((i0+1)/n0,15.21,.74),c0=t(r0,12.18),g0=t(v0,12.18),M0=R((i0+.57)/n0,21.4,1.42);for(let p0=0;p0<4;p0++){const y0=[v0,r0,c0,g0];c(s0[(p0+i0)%4],y0[p0],y0[(p0+1)%4],M0,M0)}}for(const i0 of[8.66,14.78,27.86,31.67])E(i0===27.86?g:d,i0,.45,.895);U>=29&&(b(u,9.08,14.6,.81),U===34&&M(s,R,"IFC",.24,.69,10.1,3.7,1.045,.498))});const e0=a(2575240),l0=a(1653867),a0=o(11976656,1319739);I(l1,({i:U,w:R,P:b,panel:E,strip:o0,teeth:X})=>{E(U<7?e0:l0,29,230.84,.61),X(d,30,231,.698,1.64,.078);for(let c0=8;c0<=57;c0++){const g0=4+v*c0;E(c0%4?D:d,g0,g0+.182,.718)}const n0=c0=>106-(b(c0,0).x+100)*.92,i0=n0(0),v0=n0(1);c(e0,b(0,27,3.3),b(1,27,3.3),b(1,v0,3.3),b(0,i0,3.3)),c(d,b(0,i0,.667),b(1,v0,.667),b(1,v0,3.3),b(0,i0,3.3)),m(f,b(0,i0,3.43),b(1,v0,3.43),.416);const r0=Math.round(R/2.22);for(let c0=0;c0<r0;c0++){const g0=c0/r0;m(a0,b(g0,27,3.534),b(g0,n0(g0),3.534),.778),m(x,b(g0,27,3.922),b(g0,n0(g0),3.922),.21)}if(U===0||U===7){m(d,b(0,26,3.14),b(0,i0+2,3.14),1.26),m(f,b(0,27,3.75),b(0,i0+1,3.75),.354),m(x,b(0,218,1.68),b(0,256,1.68),.278);for(let c0=0;c0<4;c0++)m(d,b(0,219+c0*3,.71),b(0,221+c0*3,1.68),.235)}E(l,227.14,232,.82);for(const c0 of[227.24,229.86,232.16,239.13,240.5])o0(c0===240.5?f:d,c0,.435,1.26);E(D,239.21,240.38,1.21),X(d,231.28,240.4,1.23,2.22,.376),X(r,232,239.74,1.35,4.58,.273)});const f0=a(1267276),u0=o(4753787,135695),K=o(4621693,1057822,!0),J=o(10206382,1255976),G=[];I(d1,({i:U,w:R,P:b,panel:E,strip:o0,teeth:X})=>{G.push({P:b,w:R}),E(f0,9,174.51,.688),X(u0,9,189,.74,1.6,.109);for(let n0=3;n0<=43;n0++){const i0=4+n0*v;E(n0%10===0?l:u0,i0-.23,i0+(n0%10===0?2.81:1.11),.799),E(J,i0-.16,i0+.143,.883)}E(K,174.51,190,.753),X(J,174.51,189.27,.958,1.674,.137);for(const n0 of[174.52,175.6,188.52,190])o0(n0===190?g:J,n0,n0===190?.614:.297,.896);c(d,b(0,190,1),b(1,190,1),b(1,190,-1.27),b(0,190,-1.27))});const Q=(U,R)=>{const b=Array.from({length:R},(o0,X)=>G[(U+X)%G.length]),E=b.reduce((o0,X)=>o0+X.w,0);return(o0,X,n0)=>{let i0=o0*E;for(const{P:v0,w:r0}of b){if(i0<=r0)return v0(i0/r0,X,n0);i0-=r0}return b.at(-1).P(1,X,n0)}};for(const U of[21,6,11,16]){const R=Q(U,U===6?4:6);M(z,R,"MIRAE ASSET",.12,.88,180.87,2.62,1.273,.451),m(A,R(.868,183.789,1.3),R(.956,184.97,1.29),.491)}const Z=a(3632497),T=a(2313813),S=o(9546409,2505537,!0),y=o(11763294,3610899);I(v1,({i:U,P:R,panel:b,strip:E,teeth:o0})=>{const X=U%2===0;b(X?Z:T,4,171,.746),o0(D,4,170,.818,2.92,.143);for(let n0=3;n0<=42;n0++){const i0=4+n0*v;b(X?d:l,i0-.327,i0+.514,.857),X?(E(y,i0-.26,.278,1.117),E(y,i0+.589,.218,1.117)):E(D,i0,.287,.986)}if(!X)for(const n0 of[0,1])m(d,R(n0,4,1.413),R(n0,184,1.413),2.022),m(g,R(n0,4,2.223),R(n0,171,2.223),.312);b(S,169,191.49,1.557),o0(d,169,191.49,1.776,1.81,.19);for(const n0 of[169.135,171.24,174.91,178.56,182.28,186.054,190.83])E(n0>189?r:d,n0,.28,1.765);if(X){const n0=(r0,c0)=>R(.65+.022*r0,180.84+c0,2.178),i0=[[[3.5,3.43],[2.58,4],[1.24,4],[.28,3.36],[0,2],[.28,.64],[1.24,0],[2.58,0],[3.5,.57]],[[4.74,0],[4.74,4]],[[6,4],[9.22,4]],[[7.34,5.37],[7.34,.75],[7.94,0],[9.22,.29]],[[10.46,0],[10.46,4]]];for(const r0 of i0)for(let c0=1;c0<r0.length;c0++)m(z,n0(...r0[c0-1]),n0(...r0[c0]),.831);const v0=r0=>n0(7.45-4.18*Math.cos(r0),3.28+3.62*Math.sin(r0));for(let r0=0;r0<14;r0++)m(p,v0(.52+r0*.15),v0(.52+(r0+1)*.15),.579)}});const F=o(12087893),_=o(9917507),$=o(14859656,3350544),Y=o(15915161,8671530),j=a(1594988),L=[];I(i1,({i:U,w:R,P:b,panel:E,strip:o0,teeth:X})=>{const n0=U<7||U>=17,i0=U===13||U===14,v0=U>=10&&U<=12;n0&&L.push({P:b,w:R,i:U}),E(n0||U===8?j:F,4,48.886,1.45);for(let r0=0;r0<8;r0++){const c0=4.4+r0*5.39;n0?(E(r0>5?Y:$,c0,c0+2.335,1.707),o0(r0%2?g:A,c0+2.27,.21,1.863)):(E(i0?_:l,c0,c0+2.43,1.569),o0(i0?F:d,c0+2.94,.343,1.79))}if(i0){X(_,4,44.97,1.818,11.54,1);for(let r0=0;r0<13;r0++)E($,17+r0*2.14,17.32+r0*2.14,1.829)}if(v0&&(E(l,4,44,1.933),X(F,4,44,2.14,6.81,.875),U===10))for(const r0 of[.018,.504]){E(u,13,40,2.36,r0,r0+.448),E(s,13.56,39.44,2.49,r0+.008,r0+.441),E(r0<.1?A:j,14.13,38.509,2.575,r0+.021,r0+.428);for(let c0=0;c0<7;c0++)E(r0<.1?F:D,16.43+c0*2.245,17.1+c0*2.245,2.829,r0+.062,r0+.391)}if(n0&&(X(d,6,44,1.588,2.4,.143),X(A,4,27.46,1.952,8.66,1.24)),E(n0?Y:$,44.03,49.741,2.09),o0(g,49.66,.416,2.198),o0(A,44.05,.329,2.194),U===8){E(j,17,44,2.22,.27,.89),X(d,17,44,2.42,3.42,.197);for(let r0=18;r0<44;r0+=2.28)o0(r,r0,.236,2.59,.27,.89)}U===10&&(M(_,b,"正大广场",.59,.893,44.91,3.99,2.39,.519),M(g,b,"SUPER BRAND MALL",.103,.519,45.91,2.07,2.39,.331))}),G.length=0,G.push(...L.filter(U=>U.i>=17),...L.filter(U=>U.i<7));const V=Q(0,G.length);M(_,V,"正大广场",.36,.623,45.03,3.89,2.71,.564),M(g,V,"SUPER BRAND MALL",.292,.695,39.86,2.189,2.311,.343);const B=o(5670326,1123131),t0=o(9022920,1582909,!0),H=(U,R)=>w(-499,65,52.23+7.34*(1-R*R)).add(i(.464,U,0,R*30.86));for(const U of[-1,1]){const R=(b,E,o0)=>w(-499,65,48.621).add(i(.464,b,o0,E));for(let b=0;b<5;b++){const E=U*(46+b*4.36);for(const o0 of[-15,9]){e(D,R(E,o0,1),R(E,o0+9,1),3.82,1.77),e(d,R(E,o0,1.98),R(E,o0+9,1.98),3.94,.246);for(const X of[2.42,6.58]){const n0=R(E,o0+X,2.13);n(s,16,i0=>[i(i0,1.58,.03).add(n0),i(i0,.071,.03).add(n0)]);for(let i0=0;i0<6;i0++)m(D,i(i0*Math.PI/3,.12,.103).add(n0),i(i0*Math.PI/3+.18,1.44,.103).add(n0),.243)}}}}for(let U=0;U<22;U++){const R=U/11-1,b=(U+1)/11-1;for(let E=-5;E<5;E++){const o0=E*8.52,X=o0+8.52;c(U%4?B:t0,H(o0,R),H(X,R),H(X,b),H(o0,b)),m(d,H(o0,R),H(o0,b),.19)}m(d,H(-42.6,R),H(42.6,R),.197);for(const E of[-42.6,42.6])m(r,H(E,R),H(E,b),.482),c(B,H(E,R),H(E,b),H(E,b).setY(48),H(E,R).setY(48))}for(const U of[-1,1]){const R=H(-42.6,U),b=H(42.6,U);c(B,R,b,b.clone().setY(48),R.clone().setY(48)),m(x,R,b,.611)}{const U=w(-578,58,48.44);n(u,32,R=>[i(R,16,0).add(U),i(R,14,2.23).add(U)]),n(t0,32,R=>[i(R,14,2.23).add(U),i(R,0,4.22).add(U)])}}function p1({beam:e,band:n,face:c,point:i,rise:t,finish:o}){const{cos:a,sin:d,PI:s}=Math,l=2*s,r=(j,L,V)=>i(0,j,V,L),f=(j,L,V=0)=>(B,t0,H)=>i(V,B,H,t0).add(r(j,L,0)),g=o(15197662),x=o(14010297),z=o(15455931),p=o(12884352,1839115),u=o(10647655),A=o(7553585),D=o(6438968),v=o(12240073),w=o(5727857),k=o(3167849,528933,!0),m=o(9618645,1061711,!0),h=o(1993835,1191988,!0),C=o(2375756),I=o(14989151,5517065),N=o(9592875),M=o(15978368,7882265),W=o(16047277,15838037),P=o(15723747,11064049),q=o(12289626,5515281),O=o(12948579,6698785),s0=o(11631702,5253136),e0=o(9545126),l0=o(22935,467788,!0),a0=o(1137816,268344,"window"),f0=[o(3557461,660254,!0),o(5862010,989992,!0),o(6453377,14191428,!0),o(3623256,6897445,!0)];function u0(j,L,V,B,t0,H,U=0){c(j,L(V,U,t0),L(B,U,t0),L(B,U,H),L(V,U,H),!1)}function K(j,L,V,B=V,t0=!1){for(let H=0;H<L.length-(t0?0:1);H++)e(j,L[H],L[(H+1)%L.length],V,B)}function J(j,L,V,B,t0,H,U=64){n(j,U,R=>[i(R,B-t0,V).add(L),i(R,B,V).add(L),i(R,B,V+H).add(L),i(R,B-t0,V+H).add(L)])}const G=(j,L,V=41.98)=>i(2.317+j*(3.71-2.317)/36,V,L).add(r(-433.79,-164.81,0));for(let j=0;j<36;j++){for(const[L,V,B]of[[N,158.7,160],[C,160,168.2],[I,168.2,170],[M,170,188.97]])c(L,G(j,V),G(j+1,V),G(j+1,B),G(j,B),!1);for(const L of[160.8,164.6])e(I,G(j,L,42.07),G(j+1,L,42.07),.21,.31);e(N,G(j,160,42.05),G(j,168.22,42.05),.13),e(I,G(j,170,42.04),G(j,188.91,42.04),.085),j%2===0&&e(N,G(j,13,41.79),G(j,158.82,41.79),.24),c(I,G(j,189.11,42.1),G(j+1,189.11,42.1),G(j+1,189.11,38.1),G(j,189.11,38.1))}for(const[j,L]of[[11,I],[13,W],[159.1,I],[168.63,I],[188.59,W]])K(L,Array.from({length:37},(V,B)=>G(B,j,42.06)),.53,.59);for(const j of[0,36])e(C,G(j,8),G(j,188.98),1.54),e(I,G(j,8,42.61),G(j,188.98,42.61),.52);const Q=f(-542.965,-39.798,.462);for(let j=0;j<4;j++){const L=j%2?25.97:18.66,V=j%2?18.92:26.23,B=(U,R,b)=>i(.462+j*s/2,V+R,b,U).add(r(-542.965,-39.798,0)),t0=j%2?12:8,H=(L-2.14)*2/t0;u0(p,B,-L,L,8,178.1);for(let U=0;U<t0;U++){const R=-L+2.14+(U+.5)*H;for(let E=0;E<32;E++){const o0=16.2+E*4.39,X=(U*433+E*73+U*E*97+j*29)%89,n0=f0[X<17?2:X<28?3:X%2];u0(u,B,R-1.42,R+1.42,o0-.25,o0+2.81,.11),u0(n0,B,R-1.21,R+1.21,o0,o0+2.57,.22),u0(z,B,R-1.33,R+1.33,o0-.13,o0+.07,.29)}u0(k,B,R-H*.44,R+H*.44,158.6,175.98,.23);const b=R-H*.5;e(u,B(b,.34,14.6),B(b,.34,158.43),.56),e(x,B(b,.75,158),B(b,.75,176.54),1.32),e(W,B(b,1.5,158.9),B(b,1.5,173.4),.31)}for(const U of[-1,1]){const R=U*(L-1.16);e(u,B(R,.23,13.3),B(R,.23,177.3),1.33),e(p,B(R,.67,13.3),B(R,.67,177.3),.97)}for(const[U,R]of[[u,13.9],[z,15],[u,157.3],[A,158.5],[A,176.79],[W,177.69]])e(U,B(-L-.48,.45,R),B(L+.48,.45,R),1.72,.75)}for(const j of[-1,1]){c(D,Q(-26.8,j*19.6,178),Q(26.8,j*19.6,178),Q(13.3,j*7.3,187),Q(-13.3,j*7.3,187)),c(A,Q(j*26.8,-19.6,178),Q(j*26.8,19.6,178),Q(j*13.3,7.3,187),Q(j*13.3,-7.3,187));for(const L of[-1,1])e(A,Q(j*26.8,L*19.6,178),Q(j*13.3,L*7.3,187),.83)}e(D,Q(-13.4,0,187),Q(13.4,0,187),14.72,.55);for(const[j,L,V,B]of[[[-429,29.47],[-411.32,3.57],179.7,167.6],[[-403.66,3.23],[-404,-23.33],167.8,177.5]]){const t0=r(...j,0),H=r(...L,0),U=t(t0,V),R=t(H,B);c(h,t(t0,153),t(H,153),R,U),e(M,U,R,.64,.73);for(let b=0;b<=14;b++){const E=t0.clone().lerp(H,b/14);e(b===0||b===14?m:v,t(E,b===0||b===14?12:153),U.clone().lerp(R,b/14),b===0||b===14?.97:.155)}e(P,t(t0,155),t(H,155),.26,.38)}const Z=f(-751.9,404.7,.944),T=10,S=8.53;for(let j=0;j<T;j++){const L=(j-T/2)*S;u0(x,Z,L,L+S,4.7,39.51,5),u0(k,Z,L+.91,L+S-.91,6.6,31.18,5.28),e(g,Z(L,5.4,4.18),Z(L,5.4,38.36),1.43),e(P,Z(L,6.15,6.9),Z(L,6.15,36),.27);const V=(B,t0)=>Z(L+S/2+t0*a(s*B/12),5.49,31.17+t0*d(s*B/12));for(let B=0;B<12;B++)c(k,Z(L+S/2,5.38,30.84),V(B,3.41),V(B+.5,3.41),V(B+1,3.41)),e(g,V(B,3.45),V(B+1,3.45),.63);for(const B of[15.16,24.75,31.26])e(v,Z(L+.48,5.59,B),Z(L+S-.48,5.59,B),.51,.52);for(const B of[-1.66,0,1.66])e(v,Z(L+S/2+B,5.51,6.74),Z(L+S/2+B,5.51,33.9),.16)}e(x,Z(-43,-5,39.3),Z(43,-5,39.3),21.55,.72),e(M,Z(-43,6,37.94),Z(43,6,37.94),1.3,.71);for(const j of[-42.6,42.6])e(x,Z(j,-15,21.86),Z(j,5.2,21.86),1,34.94);const y=[[[-18,35],[8,37],[31,30],[42,11],[53,11],[36,-11],[33,-26],[18,-35],[11,-13],[9,3],[-9,7],[-17,18]],[[-10,36],[-3,47],[17,57],[7,63],[25,70],[40,60],[90,78],[173,65],[154,56],[135,44],[119,24],[105,17],[105,1],[88,24],[77,9],[64,25],[48,15],[36,33],[20,39]],[[111,-21],[135,-10],[154,-24],[147,-40],[128,-32],[116,-36]],[[-168,68],[-135,70],[-105,79],[-82,67],[-57,49],[-79,39],[-81,24],[-97,27],[-80,8],[-103,16],[-118,31],[-125,54]],[[-81,9],[-69,12],[-48,0],[-36,-6],[-48,-26],[-65,-53],[-73,-39],[-71,-19]],[[-56,81],[-20,81],[-41,60],[-56,66]]];function F(j,L){return y.some(V=>{let B=!1;for(let t0=0,H=V.length-1;t0<V.length;H=t0++){const[U,R]=V[t0],[b,E]=V[H];R>L!=E>L&&j<(b-U)*(L-R)/(E-R)+U&&(B=!B)}return B})}for(const[j,L,V,B,t0]of[[-780,335,30.2,21.13,-78],[-707.6,435,34,25.56,79]]){const H=r(j,L,0),U=(b,E)=>{const o0=E*s/180;return i(3.74+(b-t0)*s/180,(B+.25)*a(o0),V+(B+.25)*d(o0)).add(H)};for(let b=-180;b<180;b+=5)for(let E=-30;E<80;E+=5)F(b+2.5,E+2.5)&&c([q,O,s0,O][Math.abs((b+3*E)/5)%4],U(b,E),U(b+4.76,E),U(b+4.76,E+4.76),U(b,E+4.76));const R=V-B*.53;for(const b of[5.1,R-4.15,R])J(g,H,b,B*.99,3.52,.87,64),J(P,H,b+.81,B*.98,.41,.18,64);n(h,64,b=>[i(b,B*.943,5.36).add(H),i(b,B*.943,R).add(H)]);for(let b=0;b<32;b++){const E=b*l/32;e(v,i(E,B*.95,5.41).add(H),i(E,B*.95,R).add(H),.35)}}const _=f(-810.12,248.67,-s/2);for(const[j,L]of[[10.6,16.97],[18.24,31.92]]){u0(m,_,-25.98,25.98,j,L,-.25);for(let V=-7;V<=7;V++)e(w,_(V*3.7,-.37,j),_(V*3.7,-.37,L),.112)}for(const j of[10.08,17.55,32.65,34.19])e(g,_(-27.63,0,j),_(27.63,0,j),3.82,1.43);for(const j of[-26.71,26.71])e(g,_(j,-.24,4),_(j,-.24,34.65),1.75);for(let j=-43;j<=43;j++)e(g,_(j*.594,-.4,4),_(j*.594,-.4,10),.23);e(g,r(-790,226,37.75),r(-790,237,37.75),10.4,8.7),e(g,r(-801,279,19),r(-759,301,19),3.6,31.1);for(let j=0;j<8;j++)e(W,r(-795+4.3*j,282.1+j*2.26,14+j%3*4.3),r(-793.2+4.3*j,283.1+j*2.26,14+j%3*4.3),.68,.47);const $=r(-544.82,212.94,0);for(const j of[132.21,151.99,165.67,169.22,174.68])J(j===174.68?W:v,$,j,11.18,1.6,.7,36);for(let j=0;j<18;j++){const L=j*l/18;e(v,i(L,11,150.1).add($),i(L,11,174.7).add($),.34),j%2===0&&e(M,i(L,10.75,174.79).add($),r(-545,212,181.57),.42)}for(const[j,L]of[[[-562.5,214.61],[-554.1,198.45]],[[-535.75,227.82],[-527.72,211.53]]]){const V=r(...j,0),B=r(...L,0),t0=V.x<-550?-1:1;for(let H=0;H<=6;H++){const U=V.clone().lerp(B,H/6).add(i(.46,t0*.6,0));e(H%3?x:z,t(U,130.4),t(U,152.6),H%3?.51:1.66)}}const Y=[[-302.5,646.07],[-300.95,637.61],[-294.38,627.71],[-288,632.43],[-268.29,608],[-241.65,629.95],[-263.8,656.96],[-270,662.65],[-281,667.1],[-291,664.04],[-298.97,657.72]];for(let j=0;j<Y.length;j++){const L=r(...Y[j],0),V=r(...Y[(j+1)%Y.length],0),B=r(-283,647,0),t0=(R,b)=>t(B.clone().lerp(R,1.058),b),H=(R,b)=>t(B.clone().lerp(R,b),84),U=j<2||j>=6;if(c(w,H(L,.64),H(V,.64),H(V,.005),H(L,.005)),c(U?l0:w,t0(L,77.8),t0(V,77.8),H(V,.64),H(L,.64)),U){c(a0,t0(L,10),t0(V,10),t0(V,77.8),t0(L,77.8)),e(C,t0(L,10),t0(L,78),.29),e(m,t0(L,77.8),H(L,.64),.53);for(const R of[10,77.8])e(P,t0(L,R),t0(V,R),.48,.33)}else for(let R=0;R<16;R++)e(e0,t0(L,12.4+R*4.13),t0(V,12.4+R*4.13),1.35,1.52)}}function g1({face:e,beam:n,point:c,rim:i,band:t,rise:o,finish:a}){const d=2*Math.PI,{cos:s,exp:l}=Math,r=144,f=a(6784924,0,"spiral"),g=a(12371662,3814445),x=a(9940924,1388356),z=a(8890299,5358847),p=a(15000801,16768417),u=a(5466482,1127506),A=a(2109244),D=a(3494503,1117707,!0),v=a(4676453),w=a(7901341),k=a(4479334,2498580),m=M=>632-19.6*M-2.1*Math.sin(d*M);function h(M,W,P=0){const q=M*d,s0=51.2*l(-962e-6*W)*(1+.087*s(3*q)+.011*s(6*q)+.005*s(9*q))+P+2.1*l(-M*12)-2.23*l((M-1)*16);return c(1.253+q+Math.min(W,605)*d/(3*605),s0,W)}function C(M,W,P=r,q=!1){let O=W(0);for(let s0=1;s0<=P;s0++){const e0=W(s0/P);for(let l0=1;l0<O.length;l0++)e(M,O[l0-1],e0[l0-1],e0[l0],O[l0],q?!1:void 0);O=e0}}const I=[0,...Array.from({length:72},(M,W)=>(W+1)*8),580,586,592,598],N=(M,W)=>W<I.length?I[W]:m(M);for(let M=0;M<I.length;M++){const W=e0=>N(e0,M),P=e0=>N(e0,M+1);C(f,e0=>[h(e0,W(e0)),h(e0,P(e0))],r,!0);const q=W(0),O=P(0),s0=P(1);e(A,h(0,q),h(1,q),h(1,s0),h(0,O),!1);for(const e0 of[0,.0038,.994,1])n(e0===0?g:e0===1?A:x,h(e0,q,.12),h(e0,P(e0),.12),e0===0?.66:.4,.48)}for(const M of[7,82,152,226,302,378,454,522,574]){for(const[W,P,q,O]of[[k,0,.63,.14],[u,.63,2.46,.08],[x,3.09,.37,.2],[g,4.8,.28,.21]])C(W,s0=>[h(s0,M+P,O),h(s0,M+P+q,O)],r,!0);for(const W of[1.2,2.05,2.89])C(w,P=>[h(P,M+W,.17),h(P,M+W+.1,.17)])}for(const[M,W,P,q]of[[g,0,.52,.38],[p,-.54,.43,.21],[u,-1.1,.4,.2],[x,-2,.53,.16],[z,-3.3,.45,.15],[k,-6.9,.42,.14]])C(M,O=>{const s0=m(O)+W;return[h(O,s0-q,-.9),h(O,s0-q,P),h(O,s0,P),h(O,W===0?s0-.48:s0,W===0?-2.86:-.55)]});for(let M=0;M<r;M++){const W=M/r,P=(M+1)/r,q=m(W);for(const l0 of[-.22,-2.4]){const a0=h(W,q-.49,l0),f0=h(P,m(P)-.49,l0);n(A,a0,f0,.2,.13),n(x,o(a0,.49),o(f0,.49),.086),n(k,o(a0,.32),o(f0,.32),.094),M%2===0&&n(x,a0,o(a0,.49),.072)}const O=h(W,q,-2.81);n(A,O,h(W,q,-.03),.061,.045),M%3===0&&(n(w,h(W,q,-2.92),h(W,q-1.75,-3.19),.2),n(u,h(W,q-1.75,-3.19),h(W,q-2.6,-1.74),.21));const s0=h(W,580,-1.95),e0=h(W,q-.36,-1.95);if(n(x,h(W,q-2.3,.14),h(W,q,.14),.11),M%2===0&&(n(M%6===0?g:u,s0,e0,M%6===0?.42:.22,.37),n(x,h(W,q-1.2,-2.16),h(W,q-.37,-.31),.17),n(k,s0,c(1.253+W*d+2.094,14.48,580),.46)),M%6===0)for(let l0=0;l0<3;l0++){const a0=(f0,u0)=>h(f0,580+(m(f0)-580)*u0/3,-1.84);n(u,a0(W,l0),a0(W+6/r,l0+1),.21),n(u,a0(W,l0+1),a0(W+6/r,l0),.21)}for(let l0=0;l0<10;l0++){const a0=580+l0*5.2;if(a0>q-1)break;const f0=l0%2?-2.02:-2.22;e(l0%2?u:x,h(W,a0,f0),h(P,a0,f0),h(P,a0+.24,f0),h(W,a0+.24,f0),!1)}for(let l0=0;l0<6;l0++){const a0=580+(q-580)*l0/6,f0=580+(q-580)*(l0+1)/6;n(w,h(W,a0,.09),h(W,f0,.09),.092,.105)}}C(A,M=>[h(M,579.12,-.22),c(1.253+M*d+2.094,13,579.12)]),C(k,M=>[h(M,m(M)-.12,-2.81),h(M,m(M)-1.9,-2.81)]);for(const M of[2.72,2.48,.49])C(x,W=>[h(W,m(W)-.23,-M),h(W,m(W)-.23,-M-.088)]);for(const[M,W,P,q]of[[579,14.79,5,k],[584,14.95,.39,g],[584.39,14.68,.91,u],[585.3,14.98,.32,w],[585.62,14.97,.16,v],[585.78,4.07,.25,A]])t(q,96,O=>[c(O,W,M),c(O,W,M+P),c(O,.016,M+P)]);i(x,586.44,14.31,.11,.13);for(let M=0;M<64;M++){const W=d*M/64;if(n(x,c(W,14.25,585.7),c(W,14.25,586.48),.061),M%4===0){const P=c(W,11.3,585.85);n(w,P,o(P,.84),1.33,1.33),n(v,o(P,.83),o(P,.93),1.05,1.05)}}for(const[M,W,P]of[[0,58,17],[17,56,8],[25,53,6]]){t(D,128,q=>[c(q,W,M),c(q,W,M+P)]),i(x,M+P-.34,W+.18,.36,W-38,128);for(let q=0;q<128;q++)n(g,c(q*d/128,W,M),c(q*d/128,W,M+P),.21)}}const m1=`// Vertical glazing outside the circular concrete core. Work in cylindrical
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
`;function y1({beam:e,rim:n,band:c,face:i,point:t,rise:o,finish:a}){const{PI:d,sin:s,cos:l,sqrt:r}=Math,f=d*2,g=a(15065820,1711668),x=a(13221294,2236734),z=a(10129284),p=a(11911114,1317942),u=a(13949663,2040377),A=a(15328991,2431788),D=a(5529708),v=a(9016220),w=a(3618884),k=a(15127472,15842170),m=a(14279663,9679871),h=a(13266316,16732035),C=a(9451865,10099529),I=a(15527150,16772832),N=a(1979460,1384518,!0),M=a(4744052,2235434,!0),W=a(5599354,11365426,!0),P=a(7902547),q=a(4417081),O=[12342134,11882610,13662608,12081267,11421801,12407668,12868738,11157864,13134979].map((T,S)=>a(T,[11607392,10755675,13382514,10034504][S%4],"ruby")),s0=t(0,0,0);function e0(T,S,y=64,F=s0){c(T,y,_=>S.map(([$,Y])=>t(_,Y,$).add(F)))}function l0(T,S,y,F,_=F,$=24){const Y=y.clone().sub(S).normalize(),j=t(0,0,1).cross(Y);j.lengthSq()<1e-8&&j.set(1,0,0),j.normalize();const L=Y.clone().cross(j);c(T,$,V=>{const B=j.clone().multiplyScalar(l(V)).addScaledVector(L,s(V));return[S.clone().addScaledVector(B,F),y.clone().addScaledVector(B,_)]})}const a0=(T,S)=>r(Math.max(.002,T*T-S*S));function f0(T,S,y,F,_,$,Y=56){const j=Math.asin(F/y),L=Math.asin(_/y),V=Array.from({length:$+1},(B,t0)=>{const H=j+(L-j)*t0/$;return[s(H)*y,Math.max(.018,l(H)*y)]});e0(T,V,Y,S)}function u0(T,S,y,F,_,$=.032){const Y=y.clone().sub(S),j=y.clone().add(S).multiplyScalar(.5).sub(F).normalize(),L=j.clone().cross(Y).setLength(_/2);j.multiplyScalar($);const V=S.clone().add(j),B=y.clone().add(j);i(T,V.clone().add(L),B.clone().add(L),B.sub(L),V.sub(L),!0)}function K(T,S,y,F,_,$){const Y=t(0,0,T),j=(V,B,t0,H)=>{i(O[H%O.length],V,B,B.clone().lerp(t0,.5),t0,!1)},L=(V,B)=>{const t0=y+(F-y)*B/_;return t((V+.5*(B&1))*f/$,a0(S,t0-T),t0)};for(let V=0;V<_;V++)for(let B=0;B<$;B++){const t0=L(B,V),H=L(B+1,V),U=L(B+1,V+1),R=L(B,V+1),b=(B*31+V*337+B*V*29)%83;V&1?(j(t0,H,U,b),j(t0,U,R,b+5),u0(A,t0,U,Y,.088)):(j(H,R,t0,b),j(H,U,R,b+4),u0(A,H,R,Y,.088)),u0(A,t0,R,Y,.092),u0(p,t0,H,Y,.079)}}function J(T,S,y,F,_,$,Y){const j=t(0,0,T),L=(V,B)=>{const t0=y+(F-y)*B/_;return t(V*f/$,a0(S,t0-T),t0)};for(let V=0;V<_;V++)for(let B=0;B<$;B++){const t0=L(B,V),H=L(B+1,V),U=L(B,V+1);i(Y,t0,H,L(B+1,V+1),U,!1),u0(v,t0,H,j,.046),u0(v,t0,U,j,.045)}}function G(T,S,y,F,_,$=.115){for(let Y=0;Y<_;Y++){const j=Y*f/_,L=(Y+1)*f/_,V=t(j,y,T),B=t(j,F,S);i(Y*29%17<3?W:Y%5===3?M:N,V,t(L,y,T),t(L,F,S),B,!1),e(p,V,B,$)}}e0(v,[[0,79.2],[1.2,79.2],[1.2,67],[3.05,65],[3.05,29]],96),e0(q,[[1.26,76],[1.26,69]],96),e0(P,[[3.08,62],[3.08,36]],96);for(const T of[36,48,61.9,66.7])n(u,T>65?1.29:3.08,T,.23,.38,96);for(let T=0;T<24;T++){const S=T*f/24;e(g,t(S,35,3.19),t(S,63,3.19),T%4===0?2.6:.51,.16),T%4!==0&&e(q,t(S,51,3.54),t(S+f/28,51,3.54),1.65,.81)}const Q=-49.2*d/180;for(const T of[Q,Q+1.75,Q+3.64]){const S=(y,F,_)=>t(T+(y/28-.5)*.97,F,_);for(let y=0;y<28;y++){const F=T+(y/28-.5)*.97;e(v,t(F,70,8.58),t(F,70,10.74),.154),e(p,S(y,70,8.57),S(y+1,70,8.57),.23,.25),e(v,S(y,70,8.62),S(y+1,70,10.53),.116),e(k,S(y,70.07,10.3),S(y+1,70.07,10.3),.16,.12),y%4===0&&e(p,S(y,66,7.13),S(y,70,8.61),.28),i(M,S(y,34,8),S(y+1,34,8),S(y+1,70,10.84),S(y,70,10.84),!1),e(A,S(y,34,8.12),S(y,70,10.96),.19),e(p,S(y,70,10.74),S(y+1,70,10.74),.36,.65),y%4===0&&e(p,S(y,66,1),S(y,66,10.63),.61);for(const _ of[44,55,65])e(g,S(y,_,8.2+(_-34)*.079),S(y+1,_,8.2+(_-34)*.079),.17)}}G(2.6,13,32,31.8,80),e0(p,[[12.7,33],[13.4,33],[15.1,27],[15.1,.01]],96);for(const T of[17.86,24,26.6])n(v,15.12,T,.15,.34,72);for(let T=0;T<24;T++){const S=T*f/24;e(u,t(S,17.56,15.16),t(S,26.71,15.16),.16,.15)}for(let T=0;T<28;T++){const S=T*f/28;e(g,t(S,32.45,3),t(S,32.45,12.86),1.21);for(let y=0;y<6;y++){const F=_=>t(S+f/28*(_/6),32.55,9.2+3.08*s(_*d/6));e(g,F(y),F(y+1),.67,1.21)}}const Z=T=>Q+T*f/3;for(let T=0;T<3;T++){const S=Z(T),y=S+d/3,F=t(y,10.2,0);l0(x,F,o(F,278),4.5,4.5,40);for(let L=18;L<254;L+=4.6)L>74&&L<111||e0(z,[[L,4.538],[L+.048,4.538]],32,F);const _=L=>t(S,58.2-L/r(3),L);l0(x,_(0),_(94),3.5,3.5,36),l0(x,t(S,12.3,13.8),_(39),2.25,2.17);const $=_(39);f0(u,$,5.76,-5.76,5.76,14,36);for(const L of[-3,0,3])e0(v,[[L,a0(5.8,L)],[L+.068,a0(5.8,L+.068)]],36,$);e0(p,[[1,4.31],[3.2,4.31],[3.65,3.81]],32,t(S,57.21,0));const Y=t(y,10.2,39),j=t(y+f/3,10.2,39);e(x,Y,j,5.1,5.64)}l0(N,t(0,0,14),t(0,0,71),3.85);for(let T=0;T<12;T++)e(u,t(T*f/12,3.85,15),t(T*f/12,3.85,69),.21);for(let T=0;T<5;T++){const S=141.5+T*22.5;f0(p,t(0,0,S),6,-6,6,16,36);for(let y=0;y<3;y++){const F=Z(y);for(const[_,$,Y]of[[-2.87,-1.1,x],[-1.1,.91,C],[.91,2.86,x]]){const j=L=>t(F,6.82,S+(_+$)/2,L);e(Y,j(-8.47),j(8.47),4.51,$-_);for(const L of[-1,1])e(Y,t(F,8.82,S+(_+$)/2,2.73*L),t(F,10.14,S+(_+$)/2,6.82*L),.57,$-_)}for(let _=-2;_<=2;_++)e(u,t(F,9.16,S-1.11,_*1.26),t(F,9.16,S+.94,_*1.26),.12);e(w,t(F,9.17,S+2.88,-5.4),t(F,9.17,S+2.88,5.4),.39,.19);for(const _ of[-1.1,.94])e(p,t(F,9.16,S+_,-4.86),t(F,9.16,S+_,4.86),.26,.138);for(const _ of[-.38,0,.38]){const $=Y=>t(F+_,6.04*l(Y),S+6.04*s(Y));for(let Y=0;Y<4;Y++)e(v,$(.49+Y*.21),$(.7+Y*.21),.12)}}}f0(u,t(0,0,93),25,-25,-21,5),J(93,25,72,87,8,72,u),K(93,25,87,95.46,4,48),G(95.46,98.42,24.69,24.28,96,.105),n(C,95.4,25.1,.37,.6),n(h,95.74,25.08,.11,.56),n(D,98.1,24.72,.34,.63),K(93,25,98.42,105.4,3,48),J(93,25,105.4,114,6,72,u),f0(u,t(0,0,93),25,21,25,5);for(const[T,S,y]of[[82.5,36,.68],[108.65,36,.6]])for(let F=0;F<S;F++){const _=F*f/S,$=a0(25,T-93),Y=t(_,$+.09,T),j=(L,V)=>Y.clone().add(t(_,-(T-93)/25*s(L)*V,$/25*s(L)*V,l(L)*V));c(w,12,L=>[j(L,y),j(L,.01)]),c(z,12,L=>[j(L,y+.107),j(L,y)])}f0(p,t(0,0,272.5),22.5,-22.5,-19.8,4),J(272.5,22.5,252.7,258.6,5,72,p),n(w,258.48,18.61,.48,1.45),G(258.94,262.47,18.28,20.22,96,.092),n(g,262.42,20.51,1.34,1.43),n(m,263.64,20.57,.21,.46),G(263.8,266.08,20.49,21.56,96,.11),K(272.5,22.5,266.08,292.25,15,48),J(272.5,22.5,292.25,294.66,4,48,p);for(let T=0;T<48;T++){const S=T*f/48;e(u,t(S,18.25,258.97),t(S+f/96,20.19,262.5),.158),e(A,t(S,10.77,292.25),t(S+f/96,4.7,294.84),.145)}for(let T=0;T<4;T++){const S=290.48+T*.53;n(v,S,a0(22.5,S-272.5)+.23,.152,.59,64)}n(w,294.08,6.53,.59,2.24,48),n(A,294.65,6.12,.19,1.72,48),e0(p,[[292.22,6.31],[295,5.3],[307,4.26],[336,3.98]],48);for(let T=0;T<10;T++){const S=306+T*3.1;n(T%3===0?p:D,S,5.01,.21,1.19,40);for(let y=0;y<20;y++){const F=y*f/20;e(v,t(F,4.78,S),t(F,4.78,S+3.1),.11),e(w,t(F,4.68,S+3.1),t(F+f/20,4.68,S),.077),e(p,t(F,4.78,S),t(F+f/20,4.78,S+3.1),.096)}}for(let T=0;T<28;T++){const S=T*f/28;e(p,t(S,5.47,348.51),t(S,7.14,350.04),.087),e(D,t(S,5.16,306.02),t(S,5.16,307),.11)}n(A,307,5.22,.1,.17,40),f0(u,t(0,0,342),8,-8,-3.7,7,40);for(let T=0;T<6;T++){const S=338.3+T*1.29;e0(T===2||T===4?M:O[T*5%9],[[S,a0(8,S-342)],[S+1.29,a0(8,S+1.29-342)]],40),n(v,S,a0(8,S-342)+.04,.096,.16,40);for(let y=0;y<24;y++){const F=y*f/24;e(p,t(F,a0(8,S-342),S),t(F,a0(8,S+1.29-342),S+1.29),.08)}}f0(u,t(0,0,342),8,4.04,8,6,40),n(w,348.08,5.81,.84,2.38,36);for(const[T,S,y,F]of[[348.5,375,3.02,2.49],[375,399,1.69,1.53],[399,436,1.36,1.11],[436,464,.91,.57],[464,467.95,.52,.39]]){l0(D,t(0,0,T),t(0,0,S),y*.85,F*.85,16);const _=Math.ceil((S-T)/3.44),$=(Y,j)=>t(f*(Y+.5)/8,y+(F-y)*j/_,T+(S-T)*j/_);for(let Y=0;Y<_;Y++)for(let j=0;j<8;j++)e(w,$(j,Y),$(j+1,Y),.132),e(j%2?A:v,$(j,Y),$(j,Y+1),.202),e(D,$(j,Y),$(j+1,Y+1),.099)}n(D,374.6,3.81,.68,2.53,8),n(p,398.9,3.47,.55,2.43,24),n(I,467.3,.55,.7,.54,12)}function w1({beam:e,rim:n,band:c,face:i,point:t,rise:o,finish:a}){const d=3.9091954022988507,s=Math.PI*2,l=a(15001312,9593141),r=a(15328989,16037980),f=a(11451587),g=a(8952483),x=a(3754839),z=a(1582901),p=a(16183008,16037224),u=a(16774876,16767872),A=a(12828338,15972448),D=a(4808048,7685145),v=a(4873319),w=a(12040892,8999202),k=a(1783628,264977,!0),m=[4812929,5600649,4351872,5140872,6521235,4021619].map(K=>a(K,0,"window")),h=[2442592,2637907,4349302,3231593].map(K=>a(K,0,"window")),C=[0,s/4,s/2,3*s/4],I=[-1,1],N=(K,J,G)=>t(0,K,G,J),M=[[16,30.6,32.48,4.16,10.52,8.02],[14,29.73,31.5,3.89,10.41,7.92],[12,28.84,30.52,3.63,10.3,7.82],[10,27.9,29.54,3.36,10.19,7.72],[8,26.97,28.45,3.05,10.08,7.62],[7,26.02,27.21,2.72,9.97,7.52],[6,25.15,25.68,2.32,9.86,7.42],[5,24.24,24.15,1.86,9.75,7.32],[4,23.32,22.63,1.37,9.64,7.22],[3,22.41,21.1,.92,9.53,7.12],[2,21.5,19.58,.48,9.42,7.02],[2,20.6,18.04,.16,9.31,6.92]],W=(K,J,G)=>K.clone().lerp(J,G),P=(K,J)=>K.clone().multiplyScalar(1+J/Math.hypot(K.x,K.z)).setY(K.y),q=(K,J,G,Q,Z=!1)=>i(K,J,G,o(G,Q),o(J,Q),Z),O=(K,J,G,Q)=>e(K,J,o(J,G),Q);function s0(K,J,G){const[,Q,Z,T,S,y]=M[K],F=Math.min(Z-1.82,Q-2.85),_=[[Q,Q-T],[Q,S+2.38],[Q-2.38,S],[F,S],[F,y+.68],[Z-.34,y+.68],[Z+.06,y],[Z+.06,y*.74]],$=_.map(([Y,j])=>[Y,-j]);for(let Y=-5;Y<=5;Y++)$.push([Z-(Math.abs(Y)%2?.78:.01),y*.74*Y/6]);return $.push(..._.reverse(),[Q-T,Q]),$.map(([Y,j])=>t(J,Y,G,j))}function e0(K,J,G,Q,Z,T){const S=P(J,Z),y=P(G,Z);q(x,J,S,Q,T),q(K,S,y,Q,T),q(g,y,G,Q,T),i(f,o(J,Q),o(S,Q),o(y,Q),o(G,Q),T)}function l0(K,J,G,Q,Z){const S=P(K,.32),y=P(J,.32);if(q(z,o(S,-.91),o(y,-.91),.48,!1),q(Z>=5?u:r,o(S,-.43),o(y,-.43),.46,!1),i(w,o(S,.03),o(y,.03),o(Q,.03),o(G,.03),!1),Z<5)return;const F=P(S,-.23),_=P(y,-.23);q(f,o(F,.032),o(_,.032),.206,!0),i(l,o(S,.24),o(y,.24),o(_,.24),o(F,.24),!0),q(g,S,y,.24,!0)}let a0=0;for(const[K,[J]]of M.entries()){const G=J*d,Q=a0+G;for(const Z of C){const T=s0(K,Z,a0),S=K<M.length-1?s0(K+1,Z,Q):T.map(y=>P(o(y,G),-2.6));for(let y=0;y<T.length-1;y++){const F=T[y],_=T[y+1],$=F.distanceTo(_),Y=y>=7&&y<=18,j=y===0||y===25,V=Y?h[(y+K*2)%4]:y===2||y===23||y===3||y===22?k:m[(K+y*3)%m.length];q(V,F,_,G);for(let t0=1;t0<=J;t0++){const H=t0*d,U=P(o(F,H-.176),.069),R=P(o(_,H-.176),.069);if(q(t0===J||j?f:g,U,R,.146,!0),!Y&&$>=1.4){const b=P(o(F,H-.67),.036),E=P(o(_,H-.67),.036);q(x,b,E,.489,!0)}}const B=Math.max(1,Math.round($/1.47));for(let t0=1;t0<B;t0++){const H=t0/B,U=j&&t0%3===0,R=(U?.164:.066)/$;e0(U?l:f,W(F,_,H-R),W(F,_,H+R),G,U?.35:.154,!U)}if(Y)y%2===1?O(K>=7?r:l,P(F,.113),G,.295):O(x,P(F,.048),G,.125);else{const t0=[0,1,5,6,19,20,24,25].includes(y),H=t0?.524:.192;if(O(t0?K>=6?u:r:f,P(F,.161),G,H),t0&&$>.89){const U=Math.min(.14,.235/$),R=Math.min(.68,.714/$);e0(K>=6?A:l,W(F,_,U),W(F,_,R),G,.396,!1)}}if(l0(o(F,G),o(_,G),S[y],S[y+1],K),K>=8&&(j||y===1||y===24)){const t0=P(o(F,G+.598),-.142),H=P(o(_,G+.598),-.142);e(f,t0,H,.079);for(let U=0;U<B;U+=2)O(g,o(W(t0,H,U/B),-.582),.586,.095)}}for(const y of[6,20]){const F=T[y],_=y===6?-1:1,$=o(P(F,.176),.07),Y=$.clone().add(t(Z,0,0,_*.395));O(l,Y,G-.07,.312),O(K>5?p:r,P($,.087),G-.07,.162)}if(K===11)for(let y=0;y<T.length-1;y++){const F=S[y],_=S[y+1];i(v,F,_,t(Z,0,Q),t(Z,0,Q),!1)}}a0=Q}const f0=a0;for(const K of C.slice(0,3)){const G=s0(10,K,340.1),Q=[G[0],G[1],t(K,21.5,340.1,-8.6),t(K,21.5,340.1,8.6),G[25],G[26]];for(let Z=0;Z<Q.length-1;Z++){const T=Q[Z],S=Q[Z+1],y=P(T,1.395),F=P(S,1.395);i(k,T,S,F,y,!1),e(l,y,F,.127,.185),e(f,o(y,1.164),o(F,1.164),.085);const _=Math.ceil(y.distanceTo(F)/2.4);for(let $=0;$<_;$++)O(f,W(y,F,$/_),1.17,.081)}}let u0=f0;for(const[K,[J,G,Q]]of[[16.13,6.92,4],[12.51,6.54,3],[8.86,5.64,2]].entries()){for(const Z of C){const T=[[-J,0],[-Q-1.27,0],[-Q-.16,-1.09]];for(let y=-Q;y<=Q;y++)T.push([y,-1.09-(Math.abs(y)%2?.897:0)]);T.push([Q+.16,-1.09],[Q+1.27,0],[J,0]);const S=u0+G;for(let y=0;y<T.length-1;y++){const[F,_]=T[y],[$,Y]=T[y+1],j=t(Z,J+_,u0,F),L=t(Z,J+Y,u0,$);q(y%2?k:h[0],j,L,G);const V=o(j,G),B=o(L,G);i(v,V,B,t(Z,0,S),t(Z,0,S),!1);const t0=Math.max(1,Math.round(j.distanceTo(L)/1.26));for(let b=0;b<t0;b++){const E=W(j,L,b/t0);if(O(b%2?f:r,P(E,.135),G,b%2?.187:.297),b%2===0){const o0=P(o(E,G),-.114);O(g,o0,1.024,.094),e(u,o(o0,.912),o(o0,1.085),.252,.186)}}for(let b=1;b<11;b++)q(b%3?g:l,P(o(j,G*b/12),.118),P(o(L,G*b/12),.118),b%3?.115:.182,!0);q(z,P(o(V,-.68),.179),P(o(B,-.68),.179),.47),q(u,P(o(V,-.269),.257),P(o(B,-.269),.257),.361);const H=P(V,-.114),U=P(B,-.114);i(l,o(H,.092),o(U,.092),P(o(B,.092),.257),P(o(V,.092),.257)),e(l,o(H,1.024),o(U,1.024),.099),e(f,o(H,.6),o(U,.6),.074),e(g,o(H,.21),o(U,.21),.151);const R=Math.max(1,Math.floor(j.distanceTo(L)/1.3));for(let b=0;b<R;b++){const E=W(j,L,b/R),o0=W(j,L,(b+1)/R);i(b%2?v:x,P(o(E,.044),-.24),P(o(o0,.044),-.24),P(o(o0,.044),-.98),P(o(E,.044),-.98),!0),e(g,P(o(E,.066),-.24),P(o(E,.066),-.98),.063)}}if(K<2){const y=(_,$,Y)=>t(Z,J-_,S+Y,$),F=J-1.97;e(z,y(1.97,F-.94,.125),y(1.97,F+.94,.125),1.96,.247);for(let _=-1;_<=1;_+=2){const $=F+_*.478;e(f,y(1.97,$-.445,.586),y(1.97,$+.445,.586),1.72,.85),e(x,y(1.97,$-.371,1.022),y(1.97,$+.371,1.022),1.55,.072);for(let Y=-4;Y<=4;Y++)e(g,y(1.97+Y*.16,$-.371,1.068),y(1.97+Y*.16,$+.371,1.068),.064)}for(const _ of I){e(g,y(2.62,_*(F-1),.204),y(2.62,_*(Q+1),.204),.46,.326);for(let $=Q+2;$<F-1.79;$+=1.07)e(x,y(2.57,_*$,.381),y(2.57,_*($+.857),.381),1.2,.182),e(f,y(2.57,_*$,.611),y(2.57,_*($+.857),.611),1.04,.318),e(z,y(2.57,_*($+.157),.781),y(2.57,_*($+.7),.781),.729,.054)}}if(K===0){for(const F of[-.36,.36])e(g,t(Z,17.473+F,u0+.154,-12),t(Z,17.473+F,u0+.154,12),.129);for(let F=-5;F<=5;F++)e(x,t(Z,17.473-.56,u0+.092,F*2.3),t(Z,17.473+.56,u0+.092,F*2.3),.114);e(f,t(Z,17.473,u0+.417,6.13),t(Z,17.473,u0+.417,9.45),1.08,.697),O(x,t(Z,17.473,u0+.578,8.31),1.65,.814),e(l,t(Z,17.473,u0+2.23,8.31),t(Z,20.66,u0+3.65,15.68),.505,.445)}}u0+=G}for(const K of C){const J=u0,G=381,Q=T=>7.556-3.554*(T-J)/(G-J),Z=(T,S)=>t(K,Q(S)*(1-.155*(1-Math.min(1,Math.abs(T)*4))),S,Q(S)*T);for(let T=-6;T<6;T++){const S=T/6,y=(T+1)/6;i(D,Z(S,J),Z(y,J),Z(y,G),Z(S,G),!1),e(T%3===0?p:l,Z(S,J),Z(S,G),T%3===0?.29:.163);for(let F=0;F<14;F++){const _=J+(G-J)*F/14;i(F%3===0?r:f,P(Z(S,_),.105),P(Z(y,_),.105),P(Z(y,_+.198),.105),P(Z(S,_+.198),.105),!0)}}for(const T of I){const S=(y,F,_=0)=>t(K,2.42+y*(.69+1.19*F)+_,378.8+14.04*F+y*(.22+1.92*F),T*(.94+y*(2.17+1.19*F)));T===1&&(i(x,S(0,1),S(1,1),t(K,.94,392.84,2.42),t(K,.94,392.84,.94)),O(u,S(1,1),1.104,.149)),i(D,S(0,0),S(1,0),S(1,1),S(0,1),!1);for(let y=0;y<=(T===1?3:2);y++)e(y===3?p:f,S(y/3,0),S(y/3,1),.255);for(let y=0;y<11;y++){const F=y/11;e(y%3?f:r,S(0,F,.137),S(1,F,.137),.15)}e(l,S(0,1),S(1,1),.234)}}for(const[K,J,G,Q,Z]of[[375.43,3.45,383.56,2.92,12],[383.56,2.92,391.57,2.13,11],[391.57,2.13,400.51,1.475,10],[400.51,1.475,413.86,.782,12],[413.86,.782,420.493,.217,6]]){c(x,12,T=>[t(T,J*.782,K),t(T,Q*.782,G)]);for(let T=0;T<8;T++){const S=s*T/8;e(T%2?A:u,t(S,J,K),t(S,Q,G),K<399?.213:.143);for(let y=0;y<Z;y+=2){const F=y/Z,_=Math.min(1,(y+2)/Z);e(f,t(S,J+(Q-J)*F,K+(G-K)*F),t(S+s/8,J+(Q-J)*_,K+(G-K)*_),.087)}}for(let T=0;T<Z;T++){const S=T/Z;n(T%4?l:u,K+(G-K)*S,J+(Q-J)*S+.061,.134,.445,12)}}e(u,N(0,0,419),N(0,0,420.5),.44);for(const[K,J,G,Q,Z]of[[0,5.78,-86.47,-25,61.7],[5.78,21.84,-85.67,-25,60.48],[21.84,26.46,-82,-27,57.4]]){const T=[N(G,-Z,K),N(Q,-Z,K),N(Q,Z,K),N(G,Z,K)];for(let S=0;S<4;S++){const y=T[S],F=T[(S+1)%4],_=J-K;q(k,y,F,_);const $=Math.ceil(y.distanceTo(F)/2.32);for(let Y=0;Y<$;Y++)O(f,W(y,F,Y/$),_,.19);for(let Y=_;Y>0;Y-=4.014)e(Y===_?r:f,o(y,Y),o(F,Y),.713,.396);for(let Y=1;Y<4;Y++)q(g,P(o(y,_-Y*.425),.092),P(o(F,_-Y*.425),.092),.133,!0)}i(v,...T.map(S=>o(S,J-K)),!1)}for(const K of I)for(let J=0;J<5;J++){const G=N(-72.8,K*(13.66+8.9*J),26.44);e(f,G,o(G,1.3),6.1,6.54),c(x,16,Q=>[t(Q,2.54,1.4).add(G),t(Q,.12,1.4).add(G)]);for(let Q=0;Q<8;Q++)e(f,t(Q*s/8,.32,1.45).add(G),t(Q*s/8+.15,2.26,1.45).add(G),.379,.156)}for(const K of I){for(let J=0;J<16;J++){const G=(Q,Z)=>t(K*s/4,Z,5.289+3.102*Math.sin(Math.PI*Q/16),8.32*Math.cos(Math.PI*Q/16));i(k,G(J,32),G(J+1,32),G(J+1,46.9),G(J,46.9),!1),e(f,G(J,32),G(J,46.9),.151),e(r,G(J,46.9),G(J+1,46.9),.298)}for(const J of I)O(l,t(K*s/4,45.663,0,J*8.3),5.652,.697)}}const ct=`uniform float uTime, uNight;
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
 float fog=1.-exp(-r*(.000088+r*.000000058));
 return mix(color,mix(mist,dusk,uNight),fog);
}
`,Me=2*Math.PI,ot=(e,n,c,i=0)=>new d0(n*Math.cos(e)-i*Math.sin(e),c,-n*Math.sin(e)-i*Math.cos(e)),b1=(e,n)=>new d0(e.x,e.y+n,e.z),Qt=e=>[e>>16,e>>8&255,e&255],H0=(e,n=0,c=!1)=>[...Qt(e),...Qt(n),c==="spiral"?96:c==="ruby"?128:c==="window"?192:c?255:0],Z0=H0(10925247),M1=H0(14935522),V0=H0(6584454),Mt=H0(2571596),z1=H0(8360348),Nt=H0(12047071,4904191),k1=H0(16315363,16770237);function S1(){const e=[],n=[],c=[],i=[],t=[],o=[],a=new d0,d=new d0,s=new d0;function l(z,p,u,A,D,v=p.distanceToSquared(D)<.14){const w=e.length/3;s.crossVectors(a.subVectors(u,p),d.subVectors(D,p)).normalize().multiplyScalar(127);for(const h of[p,u,A,D])e.push(h.x,h.y,h.z),n.push(Math.round(s.x),Math.round(s.y),Math.round(s.z)),c.push(z[0],z[1],z[2],z[6]),i.push(z[3],z[4],z[5]);const k=z[3]!==0&&z[6]===0;(v&&!k?o:t).push(w,w+1,w+2,w,w+2,w+3)}function r(z,p,u,A,D=A){const v=u.clone().sub(p),w=Math.abs(v.x)+Math.abs(v.z)<1e-6?new d0(1,0,0):new d0(v.z,0,-v.x),k=new d0().crossVectors(w,v).setLength(D*.5);w.setLength(A*.5);const m=p.clone().sub(w).sub(k);w.multiplyScalar(2),k.multiplyScalar(2);const h=[m,m.clone().add(w),m.clone().add(w).add(k),m.clone().add(k)],C=h.map(N=>N.clone().add(v)),I=Math.max(A,D)<.37;l(z,...h,I),l(z,...C,I);for(let N=0;N<4;N++){const M=(N+1)%4;l(z,h[N],h[M],C[M],C[N],I)}}function f(z,p,u){let A=u(0);const D=A.every((v,w)=>w===0||v.distanceToSquared(A[w-1])<.14);for(let v=1;v<=p;v++){const w=u(v%p*Me/p);for(let k=1;k<A.length;k++)l(z,A[k-1],w[k-1],w[k],A[k],D);A=w}}function g(z,p,u,A,D,v=96){f(z,v,w=>[ot(w,u-D,p),ot(w,u,p),ot(w,u,p+A),ot(w,u-D,p+A)])}function x(z){const p=new G0;return p.setIndex(t.concat(o)),p.userData.broadCount=t.length,p.setAttribute("position",new b0(e,3)),p.setAttribute("normal",new Le(n,3,!0)),p.setAttribute("paint",new St(c,4,!0)),p.setAttribute("lamp",new St(i,3,!0)),p.computeBoundingBox(),p.computeBoundingSphere(),new et(p,z)}return{beam:r,face:l,band:f,rim:g,mesh:x}}function A1({beam:e,face:n}){const c=.1385*Me,i=(a,d,s)=>ot(c,a,s,d),t=a=>42.2-35.08*(a/492)**1.754,o=a=>18.12+(a-436)*.214;for(const a of[-1,1]){const d=(s,l,r)=>i(a*(o(s)-r),l*t(s),s);for(let s=0;s<12;s++){const l=436+s*4;n(s%2?V0:Z0,d(l,-.95,.09),d(l,.95,.09),d(l+4,.95,.09),d(l+4,-.95,.09));for(let r=-3;r<=3;r++){const f=r/3.28;e(Z0,d(l,f,.2),d(l+4,f,.2),.16)}for(const r of[-1,1]){e(Mt,d(l,r*.8,.17),d(l+4,r*.8,.17),.48,.32),e(Nt,d(l,r*.8,.36),d(l+4,r*.8,.36),.15);const f=(g,x)=>i(a*st.lerp(o(g),42.2-t(g),x),r*(t(g)+.17),g);for(let g=1;g<4;g++)e(V0,f(l,g/4),f(l+4,g/4),.14);e(Z0,f(l,.03),f(l,.97),.28,.26)}if(e(V0,d(l+.12,-.98,.24),d(l+.12,.98,.24),.43,.22),s%3===0)for(let r=0;r<3;r++)e(Mt,d(l+.56+.32*r,-.66,.19),d(l+.56+.32*r,.66,.19),.29,.15)}for(let s=1;s<=3;s++){const l=a*(t(484)*s/3.3);e(s===3?Nt:Z0,i(-28.6,l,483.83),i(28.6,l,483.83),.21,.36)}for(const s of[432.24,434.91,485.28,490.34]){const l=a*(t(s)+.26),r=42.2-t(s);e(Mt,i(-r,l,s),i(r,l,s),.34,.39),e(s>485?k1:Nt,i(-r,l+a*.22,s),i(r,l+a*.22,s),.17,.18)}for(let s=0;s<16;s++){const l=175+s*16,r=(f,g)=>i(g*(42.2-t(f)),a*(t(f)+.17),f);for(let f=-5;f<=5;f++)e(f%2?V0:Z0,r(l,f/6),r(l+16,f/6),.14,.23)}}for(const a of[436,492]){const d=a===436?17.94:34.24,s=t(a)-.48,l=a===436?12:22;for(let r=0;r<l;r++){const f=((r+.5)*2/l-1)*d,g=d*2/l-.086;e(r%3===1?V0:z1,i(f,-s,a+.11),i(f,s,a+.11),g,.13);for(const x of[-1,1]){e(Z0,i(f,x*s,a+1.17),i(f,x*s,a+.14),.11),e(Mt,i(f,x*(s-1.73),a+.29),i(f,x*(s-.49),a+.29),g*.78,.2);for(let z=1;z<5;z++){const p=f+g*(z-2.5)*.155;e(V0,i(p,x*(s-1.74),a+.41),i(p,x*(s-.44),a+.41),.16,.1)}}}for(let r=-3;r<=3;r++){const f=r*(s-1.98)/3;e(V0,i(-d,f,a+.195),i(d,f,a+.195),.11,.055)}for(const r of[-1,1]){for(const f of[.67,1.19])e(M1,i(-d,r*s,a+f),i(d,r*s,a+f),.11);e(V0,i(-d,r*1.94,a+.32),i(d,r*1.94,a+.32),.29,.31),e(Z0,i(-d,r*1.94,a+.5),i(d,r*1.94,a+.5),.42,.1)}}}function j1(e){const n=e?.geometry;if(!n?.index)return;e.updateWorldMatrix(!0,!1);const c=n.index.array,i=n.getAttribute("position"),t=new d0,o=new Uint8Array(i.count);for(let d=0;d<i.count;d++)t.fromBufferAttribute(i,d).applyMatrix4(e.matrixWorld),o[d]=t.y>120&&(t.x+451.5)**2+(t.z+431.5)**2<256;let a=0;for(let d=0;d<c.length;d+=3)o[c[d]]&&o[c[d+1]]&&o[c[d+2]]||(c[a++]=c[d],c[a++]=c[d+1],c[a++]=c[d+2]);n.setDrawRange(0,a),n.index.needsUpdate=!0}function C1(e,n,c){j1(c.Local);const i=new D0({side:_0,uniforms:n,vertexShader:`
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
      }`,fragmentShader:ct+`
      uniform sampler2D uDepth, uEnv;
      uniform float uTexel;
      ${m1}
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
        vec3 dark = steel * vec3(.21, .32, .49) + vLamp*1.16 + interior*1.14;
        vec3 center=vEye+cameraPosition;
        if(length(center.xz+vec2(451.5,431.5))<72.){
          if(vPaint.a<.2)dark+=vec3(.138,.143,.215)*vPaint.rgb;
          if(center.y<115.)dark+=vec3(.19,.099,.043)*max(0.,1.-center.y*.01);
        }
        gl_FragColor = vec4(aerial(mix(steel, dark, uNight), length(vEye)), 1.);
      }`}),t=[["Business",0,0,h1],["Waterfront",0,0,p1],["Pearl",-451.5,431.5,y1],["JinMao",133,-82.8,w1],["SWFC",289.4,-157.45,A1],["Shanghai",120.6,-269,g1]].map(([o,a,d,s])=>{const l=S1();s({...l,point:ot,rise:b1,finish:H0});const r=l.mesh(i);r.name=o+"Details",r.position.set(a,a===0?0:4,-d),r.updateMatrix(),r.matrixAutoUpdate=!1,e.add(r);const f=o!=="SWFC";return f&&c[o]&&(c[o].visible=!1),{mesh:r,name:o,complete:f,level:2}});return(o,a)=>{const d=405*a.projectionMatrix.elements[5];for(const s of t){const{mesh:l,name:r,level:f}=s,{x:g,z:x}=l.position,z=l.geometry.boundingBox,p=a.position.y-l.position.y,u=Math.max(0,p-z.max.y,z.min.y-p),A=d/Math.max(1,Math.hypot(a.position.x-g,a.position.z-x,u)),D=a.userData.filming||g===0?2:A<(f===0?1.34:1.18)?0:A<(f===2?1.82:2.04)?1:2;D!==f&&(s.level=D,l.geometry.setDrawRange(0,D===2?1/0:l.geometry.userData.broadCount)),l.visible=(s.complete||D>0)&&!(a.userData.inside&&r==="Shanghai")}}}function D1(){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");let c=37;const i=()=>(c=Math.imul(48271,c)>>>0)/4294967296;for(let o=0;o<4;o++){n.save(),n.translate(128+o%2*256,128+Math.floor(o/2)*256);for(let a=0;a<34;a++){const d=i()*Math.PI*2,s=26+75*i(),l=s*Math.cos(d),r=s*Math.sin(d);n.strokeStyle="#767676",n.lineWidth=2.5,n.beginPath(),n.moveTo(0,27),n.quadraticCurveTo(l*.7,r*.34,l,r),n.stroke();for(let f=0;f<12;f++){const g=i()*.62+.36,x=Math.round(132+114*i());n.fillStyle="rgb("+[x,x,x]+")",n.beginPath(),n.ellipse(l*g+i()*22-11,27*(1-g)+r*g+i()*22-11,7+i()*8,3+i()*4,d+(i()-.5)*1.97,0,Math.PI*2),n.fill()}}n.restore()}const t=new Gt(e);return t.flipY=!1,t}function T1(e,n,c,i,t){const o=new DataView(c),a=[],d=[];function s(f,g,x,z,p){const u=Math.hypot(f+374.05,x+238.13);g>8&&u>50&&u<66.5||(a.push(f,g,x),d.push(z,p))}for(let f=0;f<o.byteLength;f+=6){const g=o.getUint8(f+5);s(o.getUint16(f,!0)/32-1e3,o.getUint8(f+4)/10,1e3-o.getUint16(f+2,!0)/32,(g&31)*.135,(g>>5)/4)}const l=new d0;for(const f of[i.Groves,i.Green]){f.updateMatrix();const g=f.geometry.attributes.position;for(let x=0;x<g.count;x++)l.fromBufferAttribute(g,x).applyMatrix4(f.matrix),l.x>-563&&l.x<-146&&l.z>-520&&l.z<-64&&s(l.x,l.y,l.z,2.17+x%11*.163,x*13%43/46)}for(const[f,g,x,z,p]of t)a.push(f,g,x),d.push(z,p);const r=new G0;r.setAttribute("position",new b0(a,3)),r.setAttribute("leafSize",new b0(d,2)),e.add(new Bt(r,new D0({uniforms:{...n,uLeaf:{value:D1()}},vertexShader:`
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
      void main(){
        vec4 spray=texture2D(uLeaf,.5*(tile+gl_PointCoord));
        if(spray.a<.33)discard;
        gl_FragColor=vec4(tint*(.39+spray.r*.92-gl_PointCoord.y*.317),1.);
      }`})))}const K0=10.613,te=-374.05,ee=-238.13,J0=Math.PI*2,{sin:A0,cos:F0,acos:P1,atan2:W1,min:oe,max:zt}=Math,Q0=e=>e-Math.floor(e),z0=0,w0=1,ze=2,ke=8,ft=12,$0=0,Ut=1,O0=2,X0=3,rt=4,Y0=5,I1=6,q0=7,ne=8,it=9,se=10,Se=39,jt=50,Ae=[["28384f 32435d 414654","223149 29384e 383d4d","513531 352f31"],["e5b798 6a8e93 c75346","f3e9d7 3b4859 5b504c","86482e 453132"],["b44635 f1b84e 427282","465774 38465b 55514c","213949 3b3743"],["fcf3e4 99babe e2bd61","6b91ad 3b5568 945d51","b27440 9f573a"],["eff5f8 b8cedf c7ddec","263549 49494e 31333e","46322d 2c3540"],["a53837 1d7172 f3e9df","e9dfd1 323f55 366084","d7b487 754636"]];function ae(e,n){const c=e%2===1,i=e<2,t=e===2,o=e===3,a=e===0||e===4,d=e===5||t,s=[],l=[],r=[];function f(D,v,w,k=12,m=0,h=0){n||(k=5);let C=s.length/3;for(let I=0;I<w.length;I++){const[N,M,W,P,q=0,O=1]=w[I];for(let s0=0;s0<k;s0++){const e0=J0*s0/k;if(s.push(M+W*F0(e0),N,m+q+P*A0(e0)),r.push(D,v,O,h),I){const l0=C+(I-1)*k+s0,a0=C+(I-1)*k+(s0+1)%k;l.push(l0,l0+k,a0,a0,l0+k,a0+k)}}}for(let I=1,N=C+k*(w.length-1);I<k-1;I++)l.push(C,C+I,C+I+1,N,N+I+1,N+I)}function g(D,v,w,k,m,h,C,I,N=8,M=0){const W=[];for(let P=0;P<=N/2;P++){const q=Math.PI*(2*P/N-.5);W.push([k+C*A0(q),w,h*F0(q),I*F0(q)])}f(D,v,W,N,m,M)}function x(D,v,w,k,m,h=m,C=0){const I=new d0().subVectors(k,w).normalize(),N=new d0(0,0,1);Math.abs(I.z)>.93&&N.set(1,0,0),N.cross(I).normalize();const M=new d0().crossVectors(N,I),W=s.length/3;for(let P=0;P<6;P++){const q=P*J0/6,O=N.clone().multiplyScalar(F0(q)).addScaledVector(M,A0(q));s.push(w.x+O.x*m,w.y+O.y*m,w.z+O.z*m,k.x+O.x*h,k.y+O.y*h,k.z+O.z*h),r.push(D,v,1,C,D,v,1,C);const s0=W+2*P,e0=W+2*((P+1)%6);l.push(s0,s0+1,e0,e0,s0+1,e0+1)}}function z(D,v,w,...k){for(let m=1;m<k.length;m++)x(D,v,new d0(...k[m-1]),new d0(...k[m]),w)}function p(D,v,...w){const k=s.length/3;w.forEach((m,h)=>{s.push(...m),r.push(D,v,1,.08),h>1&&l.push(k,k+h-1,k+h)})}const u=c?.179:.202;if(f(z0,Ut,[[-.086,-.004,.078,.123],[-.014,-.008,.112,.155],[.084,0,.096,.129]]),f(z0,$0,n?[[i?-.028:.042,-.004,.138,.196,0,.88],[.074,-.001,.135,.176],[.111,.004,.115,.148,0,.9],[.132,0,.121,.152],[.205,.006,.114,c?.136:.154],[.317,.008,.129,u*.9],[.369,.002,.123,u*.944],[.445,-.007,.106,u],[.486,-.013,.086,u*.93],[.526,-.016,.072,.096,0,.84],[.534,-.017,.061,.068,0,.69]]:[[i?-.028:.042,0,.134,.184],[.455,0,.112,.199],[.52,0,.073,.093]],16),f(z0,O0,[[.495,0,.059,.066],[.609,.016,.052,.058,0,.79]],10),f(w0,O0,n?[[.004,.052,.035,.038,0,.77],[.021,.029,.068,.055],[.04,.021,.077,.069],[.055,.016,.084,.073],[.092,.013,.092,.08],[.108,.009,.09,.079,0,.91],[.129,.008,.093,.082],[.163,.003,.091,.079],[.196,-.012,.07,.069],[.22,-.01,.04,.041]]:[[0,.035,.048,.051],[.114,0,.098,.085],[.175,0,.09,.081]],16),f(w0,X0,n?[[c?-.011:.038,-.056,.038,.062],[.1,-.035,.078,.085],[.144,-.011,.111,.092],[.177,-.005,.114,.091],[.204,-.005,.099,.081],[.228,-.011,.068,.059],[.236,-.016,.025,.025]]:[[.088,-.026,.074,.09],[.151,0,.102,.095],[.234,-.013,.066,.06]],16,0,.17),n){f(w0,O0,[[.065,.096,.007,.013],[.078,.106,.012,.013],[.121,.093,.006,.009]],8),g(w0,ne,.097,.045,0,.003,.0028,.017),z(w0,ne,.0012,[.095,.046,-.018],[.099,.044,0],[.095,.046,.018]);const D=[1,2,3].includes(e);for(const v of[-1,1])g(w0,O0,-.006,.085,v*.081,.018,.03,.011),c&&g(w0,it,-.005,.056,v*.086,.006,.008,.006,8,.9),g(w0,X0,.042,.121,v*.069,.034,.05,.013),D?(g(w0,q0,.102,.101,v*.039,.011,.025,.032,12,.81),z(w0,it,.003,[.105,.104,0],[.105,.104,v*.014]),z(w0,q0,.004,[.103,.11,v*.063],[.087,.112,v*.08],[-.018,.108,v*.085])):(g(w0,X0,.095,.099,v*.033,.005,.0039,.008),z(w0,X0,.003,[.099,.117,v*.016],[.093,.119,v*.038],[.082,.116,v*.053])),(e===1||o)&&f(w0,X0,[[-.074,-.042,.029,.014,v*.075],[-.021,-.043,.073,.035,v*.067],[.069,-.02,.081,.026,v*.068],[.146,-.017,.091,.029,v*.064],[.188,0,.073,.028,v*.048]],10,0,.2);if(e===5)g(w0,X0,-.11,.162,0,.06,.055,.058),f(w0,X0,[[-.073,-.156,.018,.016],[-.015,-.164,.051,.052],[.098,-.139,.039,.041],[.169,-.109,.042,.049]],10),f(w0,$0,[[.115,-.14,.043,.049],[.134,-.134,.044,.049]]);else if(t||o){const v=o?rt:$0;f(w0,v,[[.14,0,.117,.103],[.194,0,.112,.095],[.231,-.01,.096,.081],[.248,-.017,.045,.046]],18),o?(f(w0,v,[[.123,-.004,.186,.169],[.132,-.004,.186,.169],[.158,0,.108,.101]],24),f(w0,q0,[[.153,0,.119,.105],[.18,0,.116,.101]],18)):g(w0,$0,.104,.139,0,.093,.008,.089,14)}else g(w0,X0,.047,.174,-.028,.072,.046,.057,12,.2);if(d)f(z0,Y0,[[.504,0,.097,.098],[.524,0,.072,.078]],12);else{f(z0,Y0,[[.481,.004,.102,.118],[.538,.003,.078,.081]],14);for(const v of[-1,1])p(z0,Y0,[.056,.538,v*.061],[.094,.514,v*.011],[.117,.429,v*.054]),i&&(p(z0,$0,[.058,.512,v*.096],[.089,.431,v*.124],[.087,.428,v*.099],[.099,.4,v*.125],[.133,.194,0]),z(z0,q0,.002,[.077,.497,v*.1],[.108,.393,v*.121],[.13,.226,0]),z(z0,q0,.004,[.109,.085,v*.067],[.059,.104,v*.142]));i&&(p(z0,Y0,[.105,.486,-.067],[.153,.325,0],[.105,.486,.067]),p(z0,Y0,[.105,.486,-.067],[.13,.369,-.039],[.153,.325,0]),p(z0,Y0,[.105,.486,.067],[.13,.369,.039],[.153,.325,0])),a&&(p(z0,q0,[.112,.492,-.018],[.154,.338,-.019],[.154,.338,.019],[.112,.492,.018]),i||p(z0,q0,[.154,.338,-.019],[.154,.338,.019],[.139,.142,.027],[.139,.114,0],[.139,.142,-.027]));for(const v of[.209,.148,.077])g(z0,q0,.13,v,0,.006,.007,.007,6,.62)}if(t||e===5){f(z0,rt,[[.064,-.162,.065,.104],[.103,-.176,.082,.138],[.365,-.17,.087,.14],[.433,-.148,.073,.104],[.457,-.149,.047,.084]],14),f(z0,q0,[[.12,-.228,.055,.092],[.221,-.236,.05,.105],[.243,-.233,.039,.094]],12),g(z0,it,-.285,.203,0,.003,.012,.021);for(const v of[-1,1])z(z0,rt,.016,[-.144,.371,v*.103],[-.067,.487,v*.125],[0,.509,v*.126],[.072,.462,v*.127],[.116,.328,v*.124],[.081,.246,v*.135],[-.107,.156,v*.142]),z(z0,q0,.005,[-.255,.233,v*.068],[-.225,.374,v*.086],[-.155,.448,v*.089])}}for(let D=0;D<2;D++){const v=ze+D*3,w=v+1,k=v+2,m=ke+D*2,h=m+1,C=D?1:-1;if(f(v,Ut,n?[[-.493,0,.053,.055],[-.445,0,.068,.067],[-.404,.002,.07,.066],[-.217,.001,.081,.074],[-.095,.003,.091,.082],[0,-.004,.087,.077],[.043,-.004,.061,.059]]:[[-.49,0,.067,.065],[.032,0,.074,.067]]),f(w,Ut,n?[[-.424,0,.054,.058],[-.401,.004,.063,.06],[-.37,0,.054,.056,0,.9],[-.335,0,.059,.055],[-.16,-.016,.066,.062],[-.094,-.009,.062,.063],[-.06,-.008,.069,.068,0,.89],[0,0,.068,.066],[.038,0,.058,.059]]:[[-.426,0,.055,.055],[.027,0,.068,.067]]),f(k,I1,n?[[-.069,.051,.134,.055],[-.042,.052,.136,.059],[-.025,.039,.125,.054],[.006,.006,.081,.052],[.04,-.006,.063,.054],[.066,0,.046,.048]]:[[-.086,.044,.14,.059],[.041,.01,.085,.057]],14,0,.18),n){f(k,se,[[-.087,.05,.133,.059],[-.082,.05,.143,.061],[-.058,.05,.141,.061],[-.054,.05,.131,.056]],16);for(let N=0;N<3;N++){const M=.068+N*.014,W=.015-N*.009;z(k,se,.0025,[M,W-.01,-.035],[M+.009,W,0],[M,W-.01,.035])}}f(m,$0,n?[[d||o?-.267:-.34,0,.052,.052],[d||o?-.262:-.3,0,.057,.055],[-.26,.003,.064,.061,0,.93],[-.235,-.002,.062,.059],[-.12,0,.069,.068],[-.024,0,.074,.071],[.026,0,.062,.058],[.055,0,.039,.029,-.015*C]]:[[-.352,0,.053,.053],[.035,0,.069,.068]]);const I=d||o;if(f(h,I?O0:$0,n?[[-.257,0,.036,.036],[-.198,0,.044,.04],[-.084,0,.055,.049],[-.037,0,.054,.052],[.025,0,.049,.045],[.061,0,.037,.029]]:[[-.27,0,.036,.035],[.04,0,.058,.053]]),f(h,O0,[[-.381,.007,.029,.017],[-.355,.01,.042,.025],[-.311,.005,.044,.026],[-.269,0,.033,.028],[-.245,0,.031,.029]],8),n){g(h,O0,.036,-.318,-.021*C,.019,.041,.015);for(let N=0;N<4;N++)g(h,O0,.03-N*.015,-.365,-.008*C,.01,.022-.003*Math.abs(1-N),.016,6);I?f(m,Y0,[[-.276,0,.066,.063],[-.246,0,.068,.067]]):f(h,Y0,[[-.271,0,.038,.037],[-.25,0,.041,.04]]),D===0&&(f(h,q0,[[-.276,0,.039,.036],[-.249,0,.04,.037]]),g(h,it,0,-.264,-.039,.018,.018,.005,8,.9))}}if(i||o){const D=e===0?.224:.169;if(f(ft,rt,[[-.393,0,D*.84,.046],[-.376,0,D,.063],[-.145,0,D,.062],[-.126,0,D*.9,.041]],16),n)for(const v of[-1,1])z(ft,rt,.011,[-D*.46,-.14,.023*v],[-.073,-.036,.023*v],[-.051,-.014,.023*v],[.051,-.014,.023*v],[.073,-.036,.023*v],[D*.46,-.14,.023*v]),g(ft,it,0,-.207,.065*v,.015,.019,.006,8,.9),z(ft,q0,.003,[-D*.86,-.198,.036*v],[0,-.202,.065*v],[D*.86,-.198,.036*v])}const A=new de;return A.setAttribute("position",new b0(s,3)),A.setAttribute("joint",new b0(r,4)),A.setIndex(l),A.computeVertexNormals(),A}function L1(e,n,c){const i=c*17.41,t=(f,g)=>{const x=f.split(" ");return x[Math.floor(Q0(i*g+.257)*x.length)]},[o,a,d]=Ae[e.type],s=(c*jt+Se)*4,l=e.type>1&&e.type!==4,r=[t(o,1.13),t(a,3.08),t("e1a07b f3bf97 d99d78 f4c19e eab18c",4.65),t("211d21 28252b 332527 31292a 483530",2.15),t(d,7.57),l?"eddfcd":"fcfafa",l?"c9c4bd":"352c29","223042","985244","d7ae69",l?"f4f2e8":"24212a"];for(let f=0;f<r.length;f++){const g=parseInt(r[f],16);n[s+f*4]=(g>>16)/255,n[s+f*4+1]=(g>>8&255)/255,n[s+f*4+2]=(g&255)/255}}function N1(){const e=[],n=[54.55,55.65,56.72,57.69,59.29,60.35,61.42,62.49],c=[[14.9,6.9,6.45,17.8,11.9,8.75,11.7,19.3],[6.2,17.6,12.8,6.6,15.1,9.3,5.9,10.4]],i=[1.03,1.18,1.19,1.37,1.36,1.21,1.19,1.05];for(let t=0;t<n.length;t++){const o=n[t];for(let a=0;a<18;a++){const d=t*31.26+a*7.786,s=a%9===0,l=a<9?.66:-2.34,r=s?c[a===0?0:1][t]:8+(Q0(d*.29)-.5)*14,f=s?[[4,0,5,1,3,2,4,5],[3,2,4,5,0,1,4,2]][a===0?0:1][t]:Math.floor(Q0(d*1.81)*6);e.push({a:l+J0/18*(a%9)+r/o,r:o,dir:t<4?1:-1,speed:i[t],type:f,seed:d,size:(f%2?.952:1.013)+(Q0(d*.703)-.5)*.08})}}return e}const P0=new N0,R0=new N0,W0=new N0,Rt=new d0,I0=new d0;function U1(e,n,c,i,t,o,a){const{size:d,speed:s,type:l,seed:r}=c,f=n*jt*4,g=1.22+.12*(s-1.03)+.08*Q0(r*.57),x=Q0(i*s/(g*d)+r*.63),z=F0(x*J0),p=.892-.018*F0(2*x*J0),u=-.019*A0(x*J0);P0.makeRotationY(a);function A(w,k,m){const h=k.elements;for(let C=0;C<3;C++){const I=f+w*12+4*C;e[I]=h[C]*d,e[I+1]=h[4+C]*d,e[I+2]=h[8+C]*d}e[f+w*12+3]=t+m.x*d,e[f+w*12+7]=K0+m.y*d,e[f+w*12+11]=o+m.z*d}Rt.set(0,p,u).applyMatrix4(P0),R0.makeRotationY(a+z*.082).multiply(W0.makeRotationZ(-.046)),A(z0,R0,Rt),I0.set(.014,.559,0).applyMatrix4(R0).add(Rt);const v=(r>31&&r<63?.27*(l===0?1:-1):0)+.16*A0(r+i*.82)+.044*A0(r*.5+i*2);W0.makeRotationY(a+v),R0.makeRotationZ(-.066+.032*A0(r+i*1.27)),A(w0,W0.multiply(R0),I0);for(let w=0;w<2;w++){const k=w?1:-1,m=ze+w*3,h=Q0(x+w*.5),C=.565,I=zt(0,(h-C)/(1-C)),N=A0(Math.PI*I),M=g*(C*.5-h+I*I*(3-2*I)),W=zt(0,1-h/.092),P=oe(1,zt(0,(h-.426)/.139)),q=h<C?.155*W-.34*P*P:-.34*F0(Math.PI*I)-.185*I-.182*A0(J0*I),O=.087*F0(q)+zt(.083*A0(q),-.183*A0(q))+.042*N*N,s0=p-O,e0=Math.hypot(M,s0),l0=P1(oe(1,e0/.872)),a0=W1(M,s0);I0.set(0,p,k*.085+u).applyMatrix4(P0),W0.multiplyMatrices(P0,R0.makeRotationZ(a0+l0)),A(m,W0,I0),I0.set(.436*A0(a0+l0),p-.436*F0(a0+l0),k*.085+u*.5).applyMatrix4(P0),W0.multiplyMatrices(P0,R0.makeRotationZ(a0-l0)),A(m+1,W0,I0),I0.set(M,O,k*.085).applyMatrix4(P0),W0.multiplyMatrices(P0,R0.makeRotationZ(q)),A(m+2,W0,I0);const f0=w===1&&(l<2||l===3),u0=ke+w*2,K=-.157+k*z*(f0?.1:.28),J=f0?.184:.335+.176*k*z+.201*A0(r),G=l%2?.18:.209,Q=.012+k*z*.014;I0.set(Q,p+.434,u+G*k).applyMatrix4(P0),W0.multiplyMatrices(P0,R0.makeRotationZ(K)),R0.makeRotationX(-k*(f0?.165:.098)),A(u0,W0.multiply(R0),I0);const Z=Q+.302*A0(K),T=p+.434-.302*F0(K);I0.set(Z,T,u+k*(G+(f0?.05:.03))).applyMatrix4(P0),W0.multiplyMatrices(P0,R0.makeRotationZ(K+J)),A(u0+1,W0,I0),f0&&(I0.set(Z+.345*A0(K+J),T-.345*F0(K+J),u+G+.057).applyMatrix4(P0),A(ft,W0.multiplyMatrices(P0,R0.makeRotationZ(z*.074)),I0))}}const R1=`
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
    albedo=texelFetch(uPose,ivec2(${Se}+int(joint.y),row),0).rgb*joint.z;
    sunUV=(uSunMatrix*vec4(P,1.)).xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,q1=`
  varying vec3 albedo, N, P, sunUV;
  varying float gloss;
  uniform float uNight, uTexel;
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
    vec3 night=albedo*(vec3(.25,.32,.45)+vec3(.42,.267,.139)*max(0.,dot(n,vec3(.2,.84,-.5))));
    vec3 haze=mix(vec3(.823,.885,.953),vec3(.182,.253,.42),uNight);
    float d=max(0.,length(cameraPosition-P)-80.);
    gl_FragColor=vec4(mix(mix(day,night,uNight),haze,1.-exp(-d*(.000047+d*.000000055))),1.);
  }`,F1=`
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
  vec2 project(vec3 p){return p.xz+(p.y-${K0})*vec2(.9077,-.43695);}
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
    shoe=vec4(heading,jointAt(4).y-${K0}-.087,jointAt(7).y-${K0}-.087);
    uvGround=root.xz+vec2(.79,-.37)+position.xy*vec2(3.25,2.55);
    vec3 coord=(uSunMatrix*vec4(root,1.)).xyz*.5+.5;
    light=smoothstep(-.0001,.0001,texture2D(uDepth,coord.xy).r-coord.z+uTexel);
    gl_Position=projectionMatrix*viewMatrix*vec4(uvGround.x,${K0+.003},uvGround.y,1.);
  }`,_1=`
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
  }`;function B1(e,n){const c=N1(),i=new Float32Array(c.length*jt*4);c.forEach((z,p)=>L1(z,i,p));const t=new Vt(i,jt,c.length,Ne,Ue),o={...n,uPose:{value:t}},a=new D0({uniforms:o,vertexShader:R1,fragmentShader:q1,side:_0}),d=new Pt;d.name="Pedestrians",e.add(d);function s(z,p,u){const A=new Re(new Float32Array(c.length),1);A.setUsage(vt),z.setAttribute("actor",A),z.instanceCount=0;const D=new et(z,p);return D.frustumCulled=!1,D.name=u,D.visible=!1,d.add(D),D}const l=Ae.map((z,p)=>s(ae(p,!0),a,"明珠环 · 行人 "+p)),r=s(ae(0,!1),a,"明珠环 · 远景"),f=new de().copy(new ht(1,1)),g=s(f,new D0({uniforms:o,vertexShader:F1,fragmentShader:_1,transparent:!0,depthWrite:!1,side:_0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,forceSinglePass:!0}),"明珠环 · 足影");function x(z,p){const u=z.geometry;u.attributes.actor.array[u.instanceCount++]=p}return function(p,u){const A=u.position;if(d.visible=Math.hypot(te-A.x,ee-A.z,K0-A.y)<1500,!!d.visible){for(const D of d.children)D.geometry.instanceCount=0;for(let D=0;D<c.length;D++){const v=c[D],{r:w,a:k,dir:m,speed:h,seed:C}=v,I=k+m*p*h/w,N=w+.084*A0(C+p*.63)+.029*A0(C*9+p*.3),M=te+N*F0(I),W=ee-N*A0(I),P=(M-A.x)**2+(W-A.z)**2+(K0+1-A.y)**2;U1(i,D,v,p,M,W,I+m*Math.PI/2),x(P<36**2?l[v.type]:r,D),P<134**2&&x(g,D)}t.needsUpdate=!0;for(const D of d.children)D.visible=D.geometry.instanceCount>0,D.visible&&(D.geometry.attributes.actor.needsUpdate=!0)}}}function E1(){const e=[],n=new Ft,c=new ve(.5,.5,1,10),i=new $t(.316,.075,6,24),t=new $t(.345,.127,7,20),o=new pt;function a(x,z,p,u,A,D=1,v=1,w=1,k=0){o.position.set(p,u,A),o.scale.set(D,v,w),o.rotation.set(0,0,k),o.updateMatrix();const m=x.clone().applyMatrix4(o.matrix);m.deleteAttribute("uv");const h=new ut(z),C=new Float32Array(3*m.attributes.position.count);for(let I=0;I<C.length;I+=3)h.toArray(C,I);m.setAttribute("color",new xt(C,3)),e.push(m)}const d=16119015,s=1519948,l=15942691,r=10201779,f=2040884;for(const x of[-1,1]){for(const z of[-15.1,-7.5,0,7.5,14.5]){const p=x*(z>14?3.77:4.12);a(t,f,z,1.15,p),a(c,r,z,1.78,p,.046,.91,.046),a(n,d,z,1.84,p,.31,.071,.18)}for(const z of[-11.77,-2.36,8.12]){a(i,l,z,5.67,x*3.95);for(let p=0;p<4;p++){const u=p*Math.PI/2;a(n,d,z+.315*Math.cos(u),5.67+.315*Math.sin(u),x*3.95,.158,.131,.163,u)}}for(let z=0;z<13;z++){const p=-16.5+z*2.34;a(n,s,p,3.72,x*3.978,.055,1.51,.074),a(n,s,p,4.5,x*3.95,2.32,.068,.101),a(n,s,p+.501,1.332,x*4.085,.94,.315,.047),a(n,r,p+.501,1.492,x*4.101,1,.043,.043)}for(let z=0;z<11;z++){const p=-11.69+z*2.3;a(n,s,p,6.671,x*3.52,.068,1.49,.089),a(n,s,p,7.453,x*3.52,2.3,.084,.079)}for(let z=0;z<4;z++)a(n,d,-1.5+z*1.31,8.43,2.8*x,.76,.9,.16),a(n,s,-1.5+z*1.31,8.2,2.49*x,.77,.14,.65);for(const z of[-19.65,16.7,17.55])a(c,s,z,2.32,x*2.45,.18,.51,.18),a(c,s,z,2.586,x*2.45,.31,.078,.31);a(n,l,18.91,2.161,x*1.76,2.35,.134,.061),a(n,s,-.31,5.01,4.12*x,34.16,.083,.072),a(n,s,.02,7.914,3.65*x,28.47,.083,.08);for(const z of[-10.52,-5.84])for(let p=0;p<8;p++)a(n,s,z-.84+p*.237,8.77,x*1.1,.102,.041,1.65);a(c,r,8.17,10.35,x*1.4,.055,1.73,.055),a(c,x>0?3327654:l,8.17,11.23,x*1.4,.149,.167,.149)}for(const x of[-1,1]){for(const z of[2.633,3.017]){const p=new Ft(4.612,.077,.082).rotateY(x*.513);a(p,d,20.89,z,1.13*x)}a(c,d,20.89,2.54,1.13*x,.078,1,.078)}a(c,d,22.87,2.54,0,.078,1,.078);for(const[x,z,p]of[[13.54,3.76,7.49],[12.34,6.68,6.53]]){a(n,s,x+.068,z,0,.121,1.54,p);for(let u=-3;u<4;u++)a(n,d,x+.139,z,u*p/7,.082,1.551,.072)}a(n,d,6.99,10.63,0,.417,.277,1.83),a(c,r,6.99,10.2,0,.26,.89,.26);for(let x=0;x<11;x++)a(n,d,-19.51,2.13+x*.247,-2.71,.68,.053,.105);for(const x of[-19.85,-19.17])a(c,d,x,3.71,-2.71,.063,3.33,.063);const g=Qe(e);return e.forEach(x=>x.dispose()),g}function G1(e,n,c,i,t){const o=i.geometry,a=o.index.array,d=o.attributes._surface;if(c==="Ferry"){const g=o.attributes.position;for(let x=0;x<g.count;x++){const z=g.getX(x)*i.scale.x+i.position.x,p=g.getY(x)*i.scale.y+i.position.y,u=g.getZ(x)*i.scale.z+i.position.z;if(z>10&&p>2.03&&p<3.26&&Math.abs(u)>3.8&&d.getX(x)===37){const A=.101*Math.min(5,z-10)+.324*Math.max(0,z-15);g.setZ(x,(u-Math.sign(u)*A-i.position.z)/i.scale.z)}}}let s=0;for(let g=0;g<a.length;g+=3){const x=d.getX(a[g]);if(!(x===68||x===73||x===74||x===75))for(let z=0;z<3;z++)a[s++]=a[g+z]}o.setIndex(new xt(a.slice(0,s),1));function l(g,x){const z=new at(g,x,t);return z.frustumCulled=!1,z.instanceMatrix.setUsage(vt),e.add(z),z}const r=c==="Ferry"?l(E1(),new ue({vertexColors:!0,side:_0})):null,f=l(new ht(126,45).rotateX(-Math.PI/2).translate(-39,0,0),new D0({uniforms:n,transparent:!0,depthWrite:!1,side:_0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      varying vec2 path;
      void main(){
        path=position.xz;
        vec4 p=instanceMatrix*vec4(position,1.);
        p.y=.096;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:ct+`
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
      }`}));return(g,x)=>{f.setMatrixAt(g,x),r?.setMatrixAt(g,x),g===t-1&&(f.instanceMatrix.needsUpdate=!0,r&&(r.instanceMatrix.needsUpdate=!0))}}const V1=`uniform sampler2D uReflection,uWaves;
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
`;function je(){const n=[[[595,-2e3],[350,-1480],[30,-1060],[-240,-741],[-575,-442],[-930,11],[-1055,367],[-957,643],[-617,850],[-267,1062],[25,1090],[691,1131],[1099,1132],[1990,1148],[2800,1260]],[[2800,1410],[1640,1328],[830,1389],[312,1244],[-388,1124],[-1106,676],[-1169,374],[-1090,22],[-924,-260],[-721,-532],[-495,-735],[-155,-1072],[166,-1500],[433,-2e3]]].map(i=>{const t=new Ot(i.map(([o,a])=>new d0(o,0,-a)));return t.arcLengthDivisions=950,t}),c=new d0;return Yt.boats.map(([i,t,o,a,d,s],l)=>{const r=[0,2,4,6,8,10,12].includes(l)?0:1,f=n[r],g=f.getLength();let x=1/0,z=0;for(let p=0;p<900;p++){const u=f.getPointAt(p/900,c),A=Math.hypot(u.x-i,u.z+t);A<x&&(x=A,z=p/900)}return{kind:s,size:d,speed:a,track:f,length:g,start:z,mean:r?5.26:6.16}})}function Ce(e,n,c,i){const t=c*n.mean+(n.speed-n.mean)*12*Math.sin(c/12),o=(n.start+t/n.length)%1;n.track.getPointAt(o,e.position),e.position.y=.087+.038*Math.sin(2.1*c+i);const a=n.track.getTangentAt(o);e.rotation.y=Math.atan2(-a.z,a.x),e.rotation.x=.003*Math.sin(1.72*c+i),e.scale.setScalar(n.size*Math.min(1,Math.min(o,1-o)*45))}const qt=e=>({value:e});function O1(e,n){const c=new et(new qe(15800,64,40),new D0({uniforms:n,side:Fe,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:ct+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));c.frustumCulled=!1,c.renderOrder=3,e.add(c)}function X1(){const n=new Uint8Array(262144);for(let i=0;i<256;i++)for(let t=0;t<256;t++){let o=t*2*Math.PI/256,a=i*2*Math.PI/256,d=0,s=0;for(let r=1;r<=26;r++){const f=Math.round(Math.cos(r*7.11)*r),g=Math.round(Math.sin(r*4.21)*r),x=Math.cos(f*o+g*a+r*3.2)/r;d+=f*x,s+=g*x}const l=(i*256+t)*4;n[l]=Math.max(0,Math.min(255,128+d*18)),n[l+1]=Math.max(0,Math.min(255,128+s*18)),n[l+3]=255}const c=new Vt(n,256,256);return c.wrapS=c.wrapT=At,c.generateMipmaps=!0,c.minFilter=he,c.magFilter=pe,c.needsUpdate=!0,c}function Y1(e,n){const c=new Xt(2,2),i=new xe,t=new N0,o=new d0,a=new D0({uniforms:{...n,uReflection:qt(c.texture),uReflect:qt(t),uWaves:qt(X1())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:ct+V1}),d=new et(new ht(48e3,48e3),a);d.rotation.x=-Math.PI/2,d.renderOrder=1,e.add(d);function s(l,r){r.updateMatrixWorld(),r.getWorldDirection(o),i.position.copy(r.position),i.position.y*=-1,o.y*=-1,o.add(i.position),i.up.set(0,1,0).applyQuaternion(r.quaternion),i.up.y*=-1,i.lookAt(o),i.projectionMatrix.copy(r.projectionMatrix),i.updateMatrixWorld(),t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),d.visible=!1,n.uMirror.value=!0,l.setRenderTarget(c),l.render(e,i),l.setRenderTarget(null),n.uMirror.value=!1,d.visible=!0}return{reflect:s,resize:(l,r)=>c.setSize(l,r),plane:d}}function H1(e,n,c){const i=new pt,t=[],o=new N0;function a(s,l,r){const f=n[s];f.updateMatrix();const g=G1(e,c,s,f,l.length),x=new at(f.geometry,f.material,l.length);x.frustumCulled=!1,x.instanceMatrix.setUsage(vt),e.add(x),t.push(z=>{for(let p=0;p<l.length;p++)i.rotation.set(0,0,0,"YXZ"),i.scale.setScalar(1),r(i,l[p],z,p),i.updateMatrix(),g(p,i.matrix),x.setMatrixAt(p,o.multiplyMatrices(i.matrix,f.matrix));x.instanceMatrix.needsUpdate=!0})}const d=je();for(let s=0;s<2;s++)a(s?"Barge":"Ferry",d.filter(l=>l.kind===s),Ce);return s=>{for(const l of t)l(s)}}function Z1(e,n,c){const i=Array.from(new Float32Array(c)),t=new G0,o=[];for(let s=0;s<i.length/3;s++)o.push(0);function a(s,l,r,f){i.push(s,l,r),o.push(f)}for(const[s,l,r]of[[-451.5,472,-431.5],[86.89,636.23,275.8],[314.6,496.8,127.65],[133,425,82.8]])a(s,l,r,2);t.setAttribute("position",new b0(i,3)),t.setAttribute("kind",new b0(o,1));const d=new Bt(t,new D0({uniforms:n,transparent:!0,depthWrite:!1,blending:Et,vertexShader:`attribute float kind;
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
   }`}));e.add(d)}function $1(e,n){const c=new G0,i=[],t=[[-.32,.012],[-.132,.066],[.06,.084],[.176,.047],[.238,.053],[.277,.026],[.36,.002]];function o(l,r){const[f,g]=t[l];return[f,Math.sin(r*Math.PI/4)*g,Math.cos(r*Math.PI/4)*g]}for(let l=1;l<t.length;l++)for(let r=0;r<8;r++)i.push(...o(l-1,r),...o(l,r),...o(l,r+1),...o(l-1,r),...o(l,r+1),...o(l-1,r+1));for(const l of[-1,1]){const r=[[-.156,.09,0],[-.048,.137,.344],[-.098,.052,.52],[-.219,-.205,.707]],f=(g,x)=>[r[g][x],.023,l*r[g][2]];for(let g=1;g<4;g++)i.push(...f(g-1,0),...f(g-1,1),...f(g,0),...f(g,1),...f(g,0),...f(g-1,1))}c.setAttribute("position",new b0(i,3));const a=new D0({uniforms:n,side:_0,vertexShader:`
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
    }`}),d=new at(c,a,5);d.frustumCulled=!1,e.add(d);const s=new pt;return l=>{for(let r=0;r<5;r++){const f=l*.081-r*.058-.172,g=56+r*4.9;s.position.set(-1128-g*Math.cos(f),53+r*.98+1.46*Math.cos(f*3+r)+.067*Math.sin(14*l+r),48+143*Math.sin(f)),s.rotation.set(.18*Math.cos(f*3),Math.atan2(-143*Math.cos(f),g*Math.sin(f)),.04,"YXZ"),s.updateMatrix(),d.setMatrixAt(r,s.matrix)}d.instanceMatrix.needsUpdate=!0}}const{cos:De,sin:_t,PI:nt,hypot:Te}=Math,dt=2*nt,K1=new d0(0,1,0),Ct=-374.05,Dt=-238.13,Pe=10.607,j0=(e,n,c)=>new d0(Ct+n*De(e),Pe+c,Dt-n*_t(e));function J1(e){const n=e.Roads;n.updateMatrix();const c=n.geometry.attributes.position,i=n.geometry.index,t=new d0,o=new Uint8Array(c.count);for(let x=0;x<c.count;x++)t.fromBufferAttribute(c,x).applyMatrix4(n.matrix),t.y>8&&Te(t.x-Ct,t.z-Dt)<65&&(o[x]=1);let a=0;for(let x=0;x<i.count;x+=3)if(!(o[i.array[x]]+o[i.array[x+1]]+o[i.array[x+2]]>=2))for(let z=0;z<3;z++)i.array[a++]=i.array[x+z];n.geometry.setIndex(new xt(i.array.slice(0,a),1));const d=e.Local.geometry,s=d.index.array;let l=0;for(let x=0;x<s.length;x+=3)if(d.attributes._surface.getX(s[x])!==54)for(let z=0;z<3;z++)s[l++]=s[x+z];d.setIndex(new xt(s.slice(0,l),1));const r=new _e(53.06,63.87,432).rotateX(-nt/2),f=r.attributes.position.count;r.setAttribute("_surface",new b0(Array(f).fill([72,255,0,1]).flat(),4)),r.setAttribute("color",new b0(new Float32Array(f*3).fill(1),3));const g=new et(r,n.material);return g.position.set(Ct,Pe+.006,Dt),g.name="Promenade",g}function Q1(e){const n=document.createElement("canvas");n.width=1024,n.height=e?384:256;const c=n.getContext("2d"),i=(o,a,d,s,l=600)=>{c.font=l+" "+s+'px "PingFang SC","Microsoft YaHei",sans-serif',c.fillText(o,a,d)};c.fillStyle=e?"#0d3547":"#0954a3",c.fillRect(0,0,n.width,n.height),c.lineWidth=8,c.strokeStyle="#f4fbff",c.fillStyle="#f4fbff",e?(c.fillStyle="#8cddd4",c.fillRect(0,0,15,384),i("陆家嘴环形天桥",50,126,96),c.fillStyle="#ffffff",i("LUJIAZUI   •   SKY WALK",54,194,43,500),c.fillRect(55,235,912,2),i("世纪大道     CENTURY AVENUE",52,323,51,500),c.beginPath(),c.arc(882,127,83,0,dt),c.stroke(),c.beginPath(),c.moveTo(882,176),c.lineTo(882,78),c.moveTo(837,122),c.lineTo(882,77),c.lineTo(927,122),c.stroke()):(c.beginPath(),c.roundRect(11,11,1002,234,20),c.stroke(),c.textAlign="center",i("陆 家 嘴 环 路",512,142,107),i("Lujiazui Ring Rd.",512,211,54,500),i("南",89,122,60),i("北",934,122,60),i("S",89,183,44),i("N",934,183,44));const t=new Gt(n);return t.colorSpace=Ee,t.anisotropy=8,t}function to(e,n,c){const i=new Pt;i.name="陆家嘴环路 · 城市家具",e.add(i);const t=new yt({roughness:.54,metalness:.21}),o=new ue,a=new yt({emissive:16766100}),d=new yt({transparent:!0,opacity:.26,depthWrite:!1,color:8770283,metalness:.29,roughness:.15,side:_0}),s=[!1,!0].map(m=>new yt({map:Q1(m),emissive:16777215,roughness:.68}));s.forEach(m=>m.emissiveMap=m.map);const l=new Ft,r=new ve(.5,.57,1,10),f=new Be(.5,0),g=new ht,x=new Map,z=new pt;let p=47351;const u=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296;function A(m,h,C,I,N,M,W,P){const q=m.id+"-"+h.id;x.has(q)||x.set(q,{geo:m,mat:h,items:[]}),z.position.copy(C),z.scale.set(I,N,M),typeof W=="number"?z.rotation.set(0,W,0):z.quaternion.copy(W),z.updateMatrix(),x.get(q).items.push([z.matrix.clone(),new ut(P)])}function D(m,h,C,I){const N=h.clone().sub(m),M=N.length();A(r,t,m.clone().lerp(h,.5),C,M,C,new Ge().setFromUnitVectors(K1,N.normalize()),I)}const v=6649725,w=12766931,k=2177091;for(let m=0;m<216;m++){const h=(m+.5)*dt/216;for(const N of[52.96,63.97]){const M=dt*N/216;A(l,d,j0(h,N,.64),.026,1.17,M-.135,h,16777215),A(l,t,j0(h,N,1.412),.15,.068,M+.005,h,8868665),A(l,t,j0(h,N,.11),.16,.17,M+.012,h,5268852),A(l,a,j0(h,N,.217),.133,.025,M-.13,h,16772556)}if(m%3===1){const N=dt*(m-1)/216;A(l,t,j0(N,52.39,3.32),.98,.095,.21,N,k),A(l,a,j0(N,52.61,3.258),.48,.034,.164,N,16772566)}if(m%18===3){for(const N of[-1,1]){const M=h+nt/2;A(l,t,j0(h+N*.017,63.55,1.18),.073,2.35,.075,M,k)}A(l,t,j0(h,63.55,1.98),2.53,.98,.103,h+nt/2,k);for(const N of[-1,1])A(g,s[1],j0(h,63.55+.053*N,1.98),2.48,.928,1,h+N*nt/2,16777215)}if(m%3!==1)continue;const C=m%2?53.47:63.51,I=C*dt/216*1.8;A(l,t,j0(h,C,.23),.545,.44,I,h,4611681),A(l,t,j0(h,C,.45),.586,.054,I+.042,h,w),A(l,o,j0(h,C,.482),.52,.03,I-.015,h,3616296);for(let N=0;N<40;N++){const M=h+(u()-.5)*(I-.13)/C,W=C+(u()-.5)*.36,P=.18+u()*.32;c.push([...j0(M,W,.49+.72*P).toArray(),.46,N%8/8]),N%2===0&&c.push([...j0(M,W,.53+.89*P).toArray(),.2,m%4===3?2:1.4]),A(f,o,j0(M,W,.46+.37*P),.28+u()*.13,P,.31,N,[6718264,5668924,9411382,3105069][N%4]),N%2===0&&A(f,o,j0(M,W,.48+.77*P),.13,.106,.113,M,[14239825,15976307,15492198,16773844][m%4])}}for(const[m,h,C,I]of[[-364,-155,0,18],[-456,-296,.96,17]])for(let N=-I/2;N<=I/2;N++){const M=new d0(m+.89*N*De(C),4.112,h-.89*N*_t(C));A(l,o,M,.48,.007,4.2,C,15789796)}for(const m of[0,2]){const h=Yt.roads[m].map(([q,O])=>new d0(q,4.108,-O)),C=new Ot(m?h.reverse():h),I=C.getLength(),N=m?-1:1,M=q=>{const O=C.getTangentAt(q/I),s0=C.getPointAt(q/I);return{p:(e0,l0,a0=0)=>s0.clone().addScaledVector(O,a0).add(new d0(-O.z*e0*N,l0,O.x*e0*N)),a:Math.atan2(-O.z,O.x)}};for(let q=m?39:46;q<260;q+=24){const{p:O,a:s0}=M(q);if(D(O(5.99,-.14),O(5.99,8.6),.14,v),D(O(5.99,-.14),O(5.99,1.85),.236,k),D(O(5.99,7.92),O(4.8,8.64),.125,v),D(O(6.03,8.6),O(3.43,8.83),.108,v),A(l,t,O(3.32,8.83),.43,.14,1.39,s0,k),A(l,a,O(3.32,8.743),.354,.048,1.18,s0,16771785),q<80){A(l,t,O(5.955,3.86),2.58,.68,.113,s0,v);for(const e0 of[1,-1])A(g,s[0],O(5.955+e0*.06,3.86),2.56,.64,1,s0+(e0*N<0?nt:0),16777215)}}const{p:W,a:P}=M(m?36.6:43.6);for(let q=-5;q<=5;q++)A(l,o,W(q*.847,.004),4.2,.007,.47,P,15789796);for(let q=53;q<193;q+=3){const{p:O,a:s0}=M(q);A(l,t,O(6.56,.087),2.88,.27,1.43,s0,11315356);for(let e0=0;e0<19;e0++){const l0=.46+u()*.36,a0=O(6.61+u()-.5,.46,(u()-.5)*2.84);c.push([a0.x,a0.y+l0*.29,a0.z,1.01,.21+.47*u()]),A(f,o,a0,.66,l0*.83,.57,e0,[5403437,4480033,7639868,3695154][e0%4])}}}for(let m=0;m<560;m++){const h=m*2.399963,C=Math.sqrt(u())*16.4,I=j0(h,C,-6.34),N=_t(.43*C+2*h);A(f,o,I,1.69,.76,1.77,h,N>.25?6722365:3432248),c.push([I.x,I.y+.39,I.z,2.1,N>.69?1.44:.41+u()*.52])}for(const{geo:m,mat:h,items:C}of x.values()){const I=new at(m,h,C.length);C.forEach(([N,M],W)=>{I.setMatrixAt(W,N),I.setColorAt(W,M)}),i.add(I)}return(m,h)=>{const C=h.position;i.visible=C.y<560&&Te(C.x-Ct,C.z-Dt)<800;const I=n.uNight.value;a.emissiveIntensity=.13+1.55*I,s.forEach(N=>N.emissiveIntensity=.115+.45*I)}}function eo(e,n,c){const i=new ge(e,e,me),t=new Xt(e,e,{depthTexture:i}),o=new ye(-56,56,56,-56,.1,230),a=new d0(-.6392,.7042,.3077),d=new d0,s=new N0,l=new we({side:_0});n.uLocalMatrix={value:s},n.uLocalDepth={value:i},n.uLocalStep={value:1/e},n.uLocal={value:!1};const r=new be;r.overrideMaterial=l;const f=[];return(g,x)=>{const z=x.position,p=z.y<91&&Math.hypot(z.x+374,z.z+238)<435;if(n.uLocal.value=p,!!p){x.getWorldDirection(d).multiplyScalar(11).add(z),d.set(Math.round(d.x/4)*4,8,Math.round(d.z/4)*4),o.position.copy(d).addScaledVector(a,106),o.lookAt(d),o.updateMatrixWorld(),s.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),c.traverseVisible(u=>{u.material?.transparent&&(f.push(u),u.visible=!1)}),r.add(c),g.setRenderTarget(t),g.render(r,o),g.setRenderTarget(null),r.remove(c);for(const u of f)u.visible=!0;f.length=0}}}const[oo,no,so,ao,ce,co]=Yt.roads,re=[[-343.91,232.78],[-339.62,240.43],[-337.64,248.97],[-338.11,257.73],[-341,266.02]],ro=[[-371.27,282.92],[-380.96,280.65],[-389.45,275.48]],io=[[-397.54,238.52],[-392,230.31],[-384.16,224.25],[-378.75,221.92],[-373.02,220.63],[-370.43,205.99],[-369.05,198.59],[-368.08,188.41]],tt=[[...ce,...re,...oo],[...so,...ro,...no],[...ao,...io,...co]].map((e,n)=>{const c=new Ot(e.map(([o,a])=>new d0(o,4.106,-a)));c.arcLengthDivisions=1024;const i=c.getLength(),t=n===0?c.getLengths()[Math.round(1024*(ce.length+re.length)/(e.length-1))]+46:36;return{path:c,length:i,offset:t}}),lo=st.euclideanModulo,We=9.8;function Ht(e,n,c,i,t){const o=lo(n,e.length)/e.length;e.path.getPointAt(o,i);const a=s=>{const l=(s.x+344.8)**2+(s.z+288.8)**2,r=(s.x+418.9)**2+(s.z+275.7)**2;return c+(c?.39:1.47)*Math.exp(-l/156)-1.27*Math.exp(-r/165)};e.path.getTangentAt(o,t);const d=a(i);return i.x-=t.z*d,i.z+=t.x*d,o}function fo(e){const n=new d0,c=new d0;Ht(tt[0],tt[0].offset+We*e,0,n,c);const i=new d0(-c.z,0,c.x),t=st.smoothstep(e,0,5),o=n.clone().addScaledVector(c,7.2-3.45*t).addScaledVector(i,-3.75-.83*t);return o.y+=1.43+1.31*t,n.addScaledVector(c,.28),n.addScaledVector(i,.577*(1-t)),n.y+=1.366-.209*t,{eye:o,target:n,mm:32-4*t}}const uo={34:12764616,37:16118763,38:11412522,56:2041649,57:960700,58:3691107,59:0,60:13017957};function vo(e){const n=e.geometry,{position:c,_surface:i}=n.attributes,t=n.index.array,o=new Uint8Array(c.count),a=[],d=[new d0,new d0,new d0],s=new Set,l=new Set,r=(v,w)=>Math.round(v*2)*2e4+Math.round(w*2);for(const v of tt)for(const w of v===tt[0]?[0,3.12]:[0])for(let k=0;k<v.length;k+=.43){Ht(v,k,w,d[0],d[1]);const m=r(d[0].x,d[0].z);for(let h=-2;h<=2;h++)for(let C=-2;C<=2;C++)h*h+C*C<=4&&l.add(m+2e4*h+C)}const f=(v,w)=>Math.round(v/3)*1e4+Math.round(w/3);for(const{path:v,length:w}of tt)for(let k=0;k<w;k+=1.5){const m=v.getPointAt(k/w);for(let h=-3;h<=3;h++)for(let C=-3;C<=3;C++)h*h+C*C<=10&&s.add(f(m.x,m.z)+h*1e4+C)}let g=0;const x=v=>e.position.y+c.getY(v)*e.scale.y,z=v=>s.has(f(e.position.x+c.getX(v)*e.scale.x,e.position.z+c.getZ(v)*e.scale.z)),p=new Set,u=[];for(let v=0;v<t.length;v+=3){const w=t[v],k=t[v+1],m=t[v+2];if(i.getX(w)!==55||x(w)>6||!(z(w)||z(k)||z(m)))continue;u.push(v);const h=d[0].fromBufferAttribute(c,w).multiply(e.scale).add(e.position),C=d[1].fromBufferAttribute(c,k).multiply(e.scale).add(e.position).sub(h),I=Math.ceil(C.length()*2);if(!(I<4)){for(let N=0;N<=I;N++)if(l.has(r(h.x+C.x*N/I,h.z+C.z*N/I))){p.add(w);break}}}let A;do{A=p.size;for(const v of u){const w=t[v],k=t[v+1],m=t[v+2];(p.has(w)||p.has(k)||p.has(m))&&p.add(w).add(k).add(m)}}while(p.size!==A);for(let v=0;v<t.length;v+=3){const w=t[v],k=t[v+1],m=t[v+2],h=i.getX(w),C=uo[h];if(C===void 0){if(h===55&&(p.has(w)||p.has(k)||p.has(m))||h===54&&x(w)<5&&z(w)&&z(k)&&z(m))continue;t[g++]=w,t[g++]=k,t[g++]=m;continue}if(!C||o[w]||o[k]||o[m])continue;const I=x(w)>8;if(Math.abs(x(w)-(I?10.685:4.175))>.002||Math.abs(x(w)-x(k))>.002||Math.abs(x(w)-x(m))>.002)continue;o[w]=o[k]=o[m]=1;for(let f0=0;f0<3;f0++)d[f0].fromBufferAttribute(c,t[v+f0]).multiply(e.scale).add(e.position);const N=d[0].distanceToSquared(d[1]),M=d[1].distanceToSquared(d[2]),W=d[2].distanceToSquared(d[0]),P=N>M&&N>W?0:M>W?1:2,q=d[P],O=d[(P+1)%3],s0=d[(P+2)%3],e0=s0.distanceToSquared(q)>s0.distanceToSquared(O)?q:O,l0=(q.x+O.x)/2,a0=(q.z+O.z)/2;!I&&s.has(f(l0,a0))||a.push({x:l0,z:a0,y:I?10.616:4.106,yaw:Math.atan2(s0.z-e0.z,e0.x-s0.x),color:C,kind:h===57?1:0})}n.setIndex(new xt(t.slice(0,g),1)),e.updateMatrix();const D=xo(e.material);return D.applyMatrix4(e.matrix.clone().invert()),e.add(D),a}function xo(e){const n=[],c=[],i=[],t=[],o=[];function a(l,r,f,g,x,z=!1){for(const[p,u]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const A=f+u*x*.5;n.push(l.x+r.x*p*g*.5-r.z*A,z?4.095:4.128,l.z+r.z*p*g*.5+r.x*A),c.push(0,1,0),z?i.push(.053,.058,.065):i.push(.819,.774,.65),t.push(z?52:54,z?255:237,0,0),o.push(0,0)}}for(const[l,r]of tt.entries()){for(let f=1.5;f<r.length;f+=3){const g=f/r.length;a(r.path.getPointAt(g),r.path.getTangentAt(g),0,3.86,9.77,!0)}for(let f=3;f<r.length-3;f+=8.5){const g=f/r.length,x=r.path.getTangentAt(g),z=r.path.getPointAt(g);if(!(Math.hypot(z.x+368,z.z+251)<46||l===0&&Math.abs(f-r.offset+2.4)<4.3||l===1&&Math.abs(z.z+329)<4.7))for(const u of C0)a(z,x,1.666*u,3.86,.143)}}const d=new G0;d.setAttribute("position",new b0(n,3)),d.setAttribute("normal",new b0(c,3)),d.setAttribute("color",new b0(i,3)),d.setAttribute("_surface",new b0(t,4)),d.setAttribute("uv",new b0(o,2));const s=new et(d,e);return s.name="车道标线",s}const S0=-1,B0=727853,k0=12174800,h0=1645602,C0=[-1,1],Tt=Math.PI*2;function Wt(){const e=[],n=[],c=[],i=[],t=[];function o(p,u,A,D=0,v=0){e.push(...p),n.push(u>>16&255,u>>8&255,u&255),i.push(u===S0?1:A??(u===B0?2:u===k0?3:0)),t.push(D,v)}function a(p,u,A){const D=e.length/3,v=p[0].length;p.forEach((w,k)=>w.forEach((m,h)=>{const C=D+k*v+h;o(m,u,A),h&&k&&c.push(C-v-1,C-v,C,C,C-1,C-v-1)}))}const d=(p,u,A,D,v,w)=>a([[p,u],[D,A]],v,w);function s(p,u,A,D){const v=e.length/3;for(const w of[0,1])for(const k of[0,1]){const m=p.map((h,C)=>h+(k-.5)*u[C]);m[1]+=(w-.5)*A,o(m,16777215,6,.004+.992*k,1-(D+1-.016-.968*w)/8)}c.push(v,v+1,v+3,v,v+3,v+2)}function l(p,u,A,D,v,w){const k=[];for(let m=0;m<8;m++)k.push(p.map((h,C)=>h+(m&1?.5:-.5)*u[C]+(m&2?.5:-.5)*A[C]+(m&4?.5:-.5)*D[C]));for(const[m,h,C,I]of[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]])d(k[m],k[h],k[C],k[I],v,w)}const r=(p,u,A,D,v,w,k,m)=>l([p,u,A],[D,0,0],[0,v,0],[0,0,w],k,m);function f(p,u,A,D,v){const w=new d0(...p),k=new d0(...u),m=k.clone().sub(w),h=m.clone().cross(Math.abs(m.z)<m.length()*.8?new d0(0,0,1):new d0(0,1,0)).setLength(A),C=h.clone().cross(m).setLength(A);l(w.lerp(k,.5).toArray(),m.toArray(),h.toArray(),C.toArray(),D,v)}function g(p,u,A,D){for(let v=1;v<p.length;v++)f(p[v-1],p[v],u,A,D)}function x(p,u,A,D,v,w,k,m){const h=[];for(let C=-3;C<=3;C++){const I=C*Math.PI/6;h.push(Array.from({length:13},(N,M)=>[p+D*Math.cos(M*Tt/12)*Math.cos(I),u+v*Math.sin(I),A+w*Math.sin(M*Tt/12)*Math.cos(I)]))}a(h,k,m)}function z(){const p=new G0;return p.setAttribute("position",new b0(e,3)),p.setAttribute("tint",new St(n,3,!0)),p.setAttribute("finish",new St(i,1)),p.setAttribute("uv",new b0(t,2)),p.setIndex(c),p.computeVertexNormals(),p}return{grid:a,quad:d,block:l,box:r,rod:f,line:g,oval:x,label:s,finish:z}}function ho(){const e=document.createElement("canvas");e.width=512,e.height=1024;const n=e.getContext("2d");[["T A X I","#0d666c","#fcffef"],["沪A·D31826","#172c3c","#a2e7b3"],["81  陆家嘴","#ffb435","#0d1723"],["上 海 公 交","#eefcfb","#0e8097"],["浦 东 出 租","#fcffed","#008899"],["沪B·61826","#fcffff","#1851a5"],["沪D·08576","#172c3c","#ebbf4a"],["陆 家 嘴","#0d666c","#fcffef"]].forEach(([t,o,a],d)=>{n.fillStyle=a,n.fillRect(0,128*d,512,128),n.textAlign="center",n.textBaseline="middle",n.fillStyle=o,n.font=(d===1||d===5||d===6?"600 78px ":"bold 90px ")+' "PingFang SC","Microsoft Yahei",sans-serif',n.fillText(t,256,128*d+68,472)});const i=new Gt(e);return i.anisotropy=4,i}function ie(e){const{grid:n,box:c,rod:i,line:t,oval:o,label:a,finish:d}=Wt(),s=[[-2.36,.647,.86],[-2.325,.751,.934],[-2.225,.834,.985],[-2.04,.898,1.012],[-1.68,.926,1.027],[-1.38,.933,1.022],[-1,.914,1.005],[-.31,.906,.978],[.52,.911,.953],[1,.923,.927],[1.44,.934,.891],[1.83,.917,.842],[2.08,.878,.791],[2.265,.794,.729],[2.34,.676,.692],[2.36,.563,.665]];function l(u,A){const D=s.findIndex(k=>k[0]>=u);if(D<=0)return s[D===0?0:s.length-1][A];const v=s[D-1],w=s[D];return st.lerp(v[A],w[A],(u-v[0])/(w[0]-v[0]))}const r=1.427,f=u=>Math.abs(u)-r,g=s.map(u=>u[0]);for(const u of C0)for(let A=0;A<=18;A++)g.push(u*(r+.394*Math.cos(A*Math.PI/18)));g.sort((u,A)=>u-A);const x=u=>Math.abs(f(u))<.39401?.338+Math.sqrt(Math.max(.394**2-f(u)**2,0)):.176;for(const u of C0){const A=(v,w,k=0)=>[v,w,(l(v,1)+k)*u];n(g.map(v=>{const w=x(v),k=l(v,2);return[A(v,w,-.055),A(v,w+(k-w)*.078,-.024),A(v,w+(k-w)*.27,-.017),A(v,w+(k-w)*.59,-.019),A(v,w+(k-w)*.78),A(v,k-.033,-.012),A(v,k,-.044)]}),S0),n(g.map(v=>[A(v,x(v),-.055),[v,x(v),u*.64]]),h0);for(const v of C0){const w=Array.from({length:21},(m,h)=>h*Math.PI/20),k=(m,h,C)=>A(v*r+Math.cos(m)*h,.338+Math.sin(m)*h,C);n(w.map(m=>[k(m,.381,-.046),k(m,.393,.006),k(m,.414,.007),k(m,.436,-.006)]),S0),n(w.map(m=>[k(m,.375,-.045),k(m,.39,.003)]),h0)}c(0,.185,.85*u,2.066,.082,.105,h0),c(0,.236,.89*u,2.045,.025,.034,k0);const D=s.slice(2,-2).map(([v,w,k])=>[v,k-.145,u*(w+.002)]);t(D,.009,5862514);for(const v of[-.989,-.174,.916])t([A(v,.221,-.018),A(v,.393,-.012),A(v,.68,-.013),A(v,.834,.003),A(v,l(v,2)-.025,-.003)],.009,1581354);for(const v of[-.82,.003]){const w=l(v,2)-.157;o(v,w,u*(l(v,1)-.013),.115,.034,.022,3360599),c(v,w,u*(l(v,1)+.009),.159,.024,.028,k0)}}n(g.map(u=>{const A=l(u,1),D=l(u,2);return[[u,D,.044-A],[u,D+.012,-A*.82],[u,D+.018,-A*.62],[u,D+.033,0],[u,D+.018,A*.62],[u,D+.012,A*.82],[u,D,A-.044]]}),S0),c(0,.29,0,4.61,.226,1.263,h0);for(const u of[-2.359,2.358]){const A=l(u,2),D=l(u,1);n([[-D,-.005],[-D*.82,.012],[-D*.62,.018],[0,.033],[D*.62,.018],[D*.82,.012],[D,-.005]].map(([v,w])=>[[u,.175,v*.89],[u,.318,v*.981],[u,.56,v],[u,A+w,v*.95]]),S0),c(u*.989,.42,0,.055,.438,D*1.945,S0),c(u*.987,.19,0,.057,.055,D*1.73,h0)}const z=[[-1.831,1.048,.766],[-1.657,1.112,.754],[-1.25,1.337,.712],[-1.018,1.446,.674],[-.767,1.495,.662],[-.414,1.518,.661],[-.083,1.508,.662],[.151,1.467,.666],[.351,1.393,.698],[.685,1.177,.754],[.983,.95,.82]],p=([u,A,D])=>[-1,-.91,-.69,0,.69,.91,1].map(v=>[u,A+.046*(1-v*v),v*D]);n(z.slice(0,4).map(p),B0),n(z.slice(3,8).map(p),S0),n(z.slice(7).map(p),B0,7),t(p(z[10]),.022,h0);for(const u of[-.34,.331])i([.965,.991,u-.235],[.923,1.043,u+.17],.012,h0),i([.921,1.044,u-.248],[.914,1.046,u+.246],.009,h0);for(const u of C0){let k=function(m,h,C,I){n(m.map(([N,M,W])=>[[N,M,u*W],[N,M+h,u*W]]),C,I)};const A=z.map(([m])=>[m,l(m,2)+.002,u*(l(m,1)-.062)]),D=z.map(([m,h,C])=>[m,h,u*C]),v=z.map(([m,h,C],I)=>[m,h*.83+A[I][1]*.17,u*(C+.051)]);A[2]=[-1.538,1.025,u*.871],A[3]=[-1.379,1.022,u*.868],v[3]=[-1.078,1.369,u*.725];const w=z.map((m,h)=>[A[h],v[h],D[h]]);n(w.slice(0,4),S0),n(w.slice(3),B0,7),t(A,.026,k0),t(D,.043,S0),t(v.slice(3,10),.018,k0),t([A[3],v[3],D[3]],.043,h0);for(const m of[-.21,-.14])i([m,.986,u*.851],[m-.079,1.508,u*.682],.073,h0);i([.703,.999,.817*u],[.665,1.078,1.016*u],.043,h0),o(.673,1.114,u*1.013,.094,.059,.126,h0),o(.675,1.129,u*1.013,.096,.055,.128,S0),o(.601,1.116,u*1.027,.018,.044,.093,k0),c(.7,1.113,u*1.14,.075,.012,.009,16239220,4),k([[2.381,.508,.395],[2.355,.51,.676],[2.309,.532,.772],[2.267,.548,.81],[2.081,.621,.89]],.128,1780021),k([[2.387,.536,.426],[2.363,.542,.68],[2.317,.56,.775],[2.272,.574,.815],[2.088,.648,.896]],.046,13164270,4),k([[2.388,.604,.427],[2.364,.609,.68],[2.316,.625,.776],[2.272,.637,.816],[2.09,.705,.894]],.014,15465215,4),o(2.391,.565,.513*u,.012,.043,.048,k0),o(2.4,.565,.513*u,.016,.032,.037,12971007,4),o(2.389,.57,.608*u,.012,.027,.033,11523837,4),k([[2.18,.64,.86],[2.095,.678,.896]],.022,16756528);for(const m of C0)c(m*(r-.135),.338,.912*u,.051,.155,.012,11820594);t([[1.012,.973,.631*u],[1.373,.922,.649*u],[1.789,.873,.661*u],[2.066,.818,.673*u],[2.285,.732,.664*u]],.008,1781812),t([[1.012,.972,.639*u],[1.373,.921,.657*u],[1.789,.872,.668*u],[2.066,.817,.682*u],[2.285,.731,.675*u]],.011,S0),k([[-2.371,.71,.394],[-2.367,.709,.654],[-2.291,.725,.827],[-2.08,.812,.902]],.125,8654619),k([[-2.378,.79,.392],[-2.374,.782,.654],[-2.295,.789,.834],[-2.083,.867,.907]],.026,16325926,5),c(-2.366,.321,u*.497,.024,.048,.201,13512504,5),c(2.366,.351,u*.466,.038,.116,.14,h0),c(2.387,.39,u*.462,.016,.018,.133,k0),e&&(a([.376,.62,.907*u],[.475*u,0,0],.118,4),c(0,.329,u*.898,2.04,.064,.015,16055281),c(0,.39,u*.898,2.04,.018,.015,14860147))}c(2.369,.534,0,.036,.217,.814,h0),c(2.372,.652,0,.024,.017,.837,k0),c(2.371,.311,0,.032,.139,.747,528666);for(let u=0;u<5;u++)c(2.389,.465+.035*u,0,.021,.01,.785,k0);for(let u=-10;u<=10;u++)c(2.39,.311,u*.033,.014,.123,.006,2633786);c(2.392,.218,0,.034,.025,1.094,h0),o(2.41,.553,0,.022,.057,.06,k0),o(2.418,.553,0,.018,.043,.046,1455174),c(-2.366,.806,0,.015,.024,.86,13309991,5),c(-2.368,.684,0,.018,.024,.98,k0),c(-2.363,.246,0,.029,.087,1.21,h0),c(-2.38,.264,0,.009,.012,1.18,k0),c(-2.363,.369,0,.011,.014,1.12,h0),o(-2.381,.753,0,.017,.038,.049,k0),c(-2.167,1.012,0,.085,.027,1.476,S0);for(const u of C0){const A=u>0?2.42:-2.378,D=u>0?.403:.562;c(A,D,0,.025,.158,.511,h0),a([A+u*.014,D,0],[0,0,-u*.497],.135,e?1:5)}if(e){c(-.392,1.564,0,.304,.053,.746,h0),c(-.392,1.656,0,.207,.184,.662,16121836,4);for(const u of C0)a([-.392+u*.106,1.661,0],[0,0,-u*.61],.159,0),c(-.392,1.642,u*.345,.202,.159,.034,500883)}return d()}function po(){const{grid:e,box:n,rod:c,oval:i,label:t,finish:o}=Wt(),a=5.29,d=[[-a,.985],[-5.256,1.101],[-5.159,1.19],[-4.98,1.223],[4.98,1.223],[5.159,1.19],[5.256,1.101],[a,.985]];for(const s of C0){const l=(r,f,g)=>e(d.map(([x,z])=>[[x,r,z*s],[x,f,z*s]]),g);l(.35,1.165,S0),l(1.165,1.388,14477025),l(1.388,2.81,B0),l(2.81,2.953,13490907);for(const r of[-4.855,-3.67,-2.47,-1.27,-.07,1.13,2.33,3.53,4.73])n(r,2.091,1.225*s,.076,1.392,.028,h0);n(0,2.499,1.228*s,10.01,.034,.027,h0),n(0,1.045,1.231*s,10.008,.05,.022,7263680),n(0,1.404,1.227*s,10.001,.073,.025,h0);for(let r=0;r<6;r++)n(-4.496,.63+.057*r,1.236*s,.763,.031,.014,h0);for(const r of[-3.3,2.93])i(r,.542,s*1.227,.615,.615,.048,1188658);if(s===1)for(const r of[-.677,4.191]){n(r,1.537,1.248,1.194,2.487,.045,h0);for(const f of C0)n(r+f*.284,1.576,1.278,.493,2.285,.022,B0),n(r+f*.284,1.318,1.292,.495,.035,.011,15124313)}t([1.252,.78,1.242*s],[1.826*s,0,0],.423,3),n(5.222,1.02,.948*s,.167,.26,.336,1715508),n(5.318,1.06,.948*s,.031,.108,.32,14544383,4),n(-5.315,1.17,.994*s,.057,.669,.164,10164009),n(-5.35,1.18,.994*s,.018,.471,.091,16718372,5),c([5.19,2.544,1.054*s],[5.44,2.53,1.445*s],.052,h0),n(5.444,2.296,s*1.423,.125,.494,.194,h0),n(5.371,2.296,s*1.423,.021,.434,.145,k0),t([5.304*s,2.633,0],[0,0,-s*1.46],.293,2),t([5.306*s,.667,0],[0,0,-s*.451],.164,6)}n(0,.799,0,10.575,.936,1.995,S0),n(0,2.026,0,10.582,1.586,1.981,B0),n(0,2.926,0,10.471,.172,2.319,14674407),n(-.642,3.091,0,5.357,.21,1.92,10992581);for(let s=0;s<13;s++)n(-2.815+.235*s,3.199,0,.114,.032,1.5,5202280);n(5.302,1.255,0,.028,.078,1.984,11786699),n(5.298,.455,0,.047,.119,1.922,2246742),n(5.334,.485,0,.03,.017,1.906,k0),n(5.309,1.03,0,.034,.217,1.52,338490);for(let s=0;s<4;s++)n(5.331,.955+.049*s,0,.016,.013,1.489,4551553);i(5.335,1.024,0,.039,.078,.09,k0);for(const s of C0){n(5.306,.615,s*.948,.051,.108,.163,1054752),n(5.335,.654,s*.948,.031,.034,.144,16316375,4);for(let l=0;l<4;l++)n(5.343,.992,s*(.861+.051*l),.023,.039,.029,16760167);for(let l=0;l<5;l++)n(-4.1+l*2.076,.471,s*1.25,.126,.037,.035,16758053);n(5.307,1.941,s*.923,.027,1.295,.068,h0)}for(let s=0;s<7;s++)n(-5.308,1.434-.072*s,0,.026,.044,1.423,2375497);for(const s of[-.822,.019])c([5.304,1.32,s],[5.306,1.505,s+.717],.027,h0);return o()}function go(){const{grid:e,box:n,rod:c,finish:i}=Wt();function t(o,a){const d=Array.from({length:37},(s,l)=>{const r=l*Tt/36;return o.map(([f,g])=>[Math.cos(r)*f,Math.sin(r)*f,g])});e(d,a)}t([[.001,-.33],[.906,-.33],[.985,-.279],[1,-.19],[1,.214],[.982,.278],[.862,.337],[.702,.345],[.662,.31],[.661,.174]],h0),t([[.89,.332],[.872,.347],[.867,.335]],3422014),t([[.721,.33],[.697,.358],[.635,.358],[.61,.336],[.61,.275]],k0),t([[.65,.251],[.001,.246]],2370359),t([[.575,.261],[.502,.27],[.222,.27]],6121842),t([[.222,.287],[.209,.389],[.109,.413],[.09,.386]],k0),t([[.118,.401],[.001,.395]],h0);for(let o=0;o<8;o++){const a=o*Tt/8,d=(s,l,r)=>[Math.cos(a+l)*s,Math.sin(a+l)*s,r];for(const s of C0)c(d(.161,0,.342),d(.654,.113*s+.084,.331),.057,k0);n(...d(.161,0,.401),.042,.042,.025,h0)}return i()}function le(e){const{grid:n,box:c,finish:i}=Wt(),t=e?1.232:.915,o=e?5.26:2.335,a=e?1.32:.901;if(e)c(0,.764,0,2*o,1.091,2*t,S0),c(0,2.109,0,o*2,1.6,t*2,B0),c(0,2.94,0,o*2,.12,t*2,15199972);else{const d=[[-2.34,.856,.798],[-1.427,1.019,.928],[1.444,.88,.928],[2.341,.675,.749]];for(const s of C0)n(d.map(([r,f,g])=>[[r,.214,g*s],[r,f,g*s]]),S0),n([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([r,f,g])=>[[r,.869,s*.801],[r,f,s*g]]),B0);n(d.map(([s,l,r])=>[[s,l,r],[s,l,-r]]),S0),n([[-1.792,1.021,.79],[-.9,1.478,.659],[.133,1.48,.659],[1.033,.912,.816]].map(([s,l,r])=>[[s,l,r],[s,l,-r]]),B0),c(0,.464,0,4.652,.457,1.539,S0),c(-.379,1.493,0,1.16,.048,1.358,S0)}for(const d of C0)c(o+.012,.74*a,t*.634*d,.042,.108,t*.48,14609919,4),c(-o-.012,.781*a,t*.635*d,.042,.155,t*.456,16720435,5);return c(0,.179,0,o*1.672,.345,t*1.924,h0),i()}function mo(e){return new D0({uniforms:{...e,uLogos:{value:ho()}},side:_0,vertexShader:`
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
      }`,fragmentShader:ct+`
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
        gl_FragColor=vec4(aerial(result,meters),1.);
      }`})}function yo(e){return new D0({uniforms:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
      }`})}const fe=[42671,16052711,3492180,15462387,12663624,3689832,2437177,12173771,1404279,16250607,8753287];function wo(){const e=[];for(const[n,c]of tt.entries()){const i=n===0?[0,3.12]:[0];for(const t of i){const o=Math.floor(c.length/28);for(let a=0;a<o;a++){if(t&&a%3===2)continue;const d=c.offset+a*c.length/o-(t?13.5:0),s=t?a%7===0:n>0&&a%10===2,l=(a*7+n*4+(t?2:0))%fe.length,r=s?1281181:fe[l],f=n===0?We:n===1?10.2:9.15;e.push({road:c,lane:t,start:d,color:r,kind:s?2:l===0?1:0,speed:f})}}}return e}function bo(e,n,c=[]){const i=wo(),t=mo(n),o=[];function a(I,N,M,W=t,P=!1){const q=new at(N,W,M);return q.name=I,q.frustumCulled=!1,q.instanceMatrix.setUsage(vt),P&&(q.setColorAt(0,new ut),q.instanceColor.setUsage(vt)),o.push(q),e.add(q),q}const d=a("街巷 · 远车",le(!1),c.length+i.length,t,!0),s=a("环路 · 远车",le(!0),i.length,t,!0),l=[a("通勤 · 轿车",ie(!1),124,t,!0),a("通勤 · 出租",ie(!0),62,t,!0),a("通勤 · 公交",po(),16,t,!0)],r=a("车轮",go(),808),f=new ht(1,1).rotateX(-Math.PI/2),g=a("底盘遮蔽",f,1400,yo(n)),x=a("近光灯",f,i.length,new D0({uniforms:n,transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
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
      }`})),z=new d0,p=new d0,u=new N0,A=new N0,D=new N0,v=new ut,w=new d0,k=new Ve(z,12),m=new Oe,h=new N0;function C(I,N,M,W){const P=z.distanceToSquared(w);if(P>108**2&&!m.intersectsSphere(k))return;const q=I.kind===2,O=l[I.kind],s0=P<(q?74**2:50**2)&&O.count<O.instanceMatrix.count,e0=s0?O:q?s:d;if(u.makeRotationY(N).setPosition(z),W<1&&u.scale(p.setScalar(W)),e0.setMatrixAt(e0.count,u),e0.setColorAt(e0.count++,v.setHex(I.color,Xe)),s0){const l0=q?.506:.338;for(const a0 of C0)for(const f0 of C0){const u0=q?f0>0?2.93:-3.3:1.427*f0;A.makeRotationZ(-M/l0),A.scale(p.set(l0,l0,l0*a0)),A.setPosition(u0,l0,a0*(q?1.125:.815)),r.setMatrixAt(r.count++,D.multiplyMatrices(u,A))}}I.speed&&n.uNight.value>.001&&P<225**2&&(A.makeScale(8,1,q?9.5:6.6),A.setPosition(q?9.15:6.23,.025,0),x.setMatrixAt(x.count++,D.multiplyMatrices(u,A))),P<260**2&&g.count<g.instanceMatrix.count&&(A.makeScale(q?12.85:5.865,1,q?3.71:2.79),A.setPosition(0,.011,0),g.setMatrixAt(g.count++,D.multiplyMatrices(u,A)))}return(I,N)=>{w.copy(N.position),N.updateMatrixWorld(),m.setFromProjectionMatrix(h.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(const M of o)M.count=0;for(const M of i){const W=M.start+I*M.speed,P=Ht(M.road,W,M.lane,z,p),q=Math.min(1,Math.min(P,1-P)*M.road.length/14);q>.001&&C(M,Math.atan2(-p.z,p.x),W,q)}for(const M of c)z.set(M.x,M.y,M.z),z.distanceToSquared(w)<1200**2&&C(M,M.yaw,0,1);for(const M of o)if(M.visible=M.count>0,!!M.visible)for(const W of[M.instanceMatrix,M.instanceColor])W&&(W.clearUpdateRanges(),W.addUpdateRange(0,M.count*W.itemSize),W.needsUpdate=!0)}}const Mo=`attribute vec4 _surface;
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
`,zo=`uniform bool uMirror;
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
`,kt=[["ballglass",6,"247285","43586a",.707,.15],["ST",8,"628695","627987",.72,.123],["STbelt",9,"344b57","5a6d78",.63,.245],["STcap",2,"648795","5f7e8d",.75,.108],["JM",1,"365669","7d898d",.62,.146],["JMside",3,"334f5e","888e91",.51,.18],["SWfront",2,"47738c","607788",.77,.104],["SWside",0,"336180","446780",.71,.11],["opglass",8,"142b42","38454c",.79,.115],["ruby",6,"cc2657","7a5362",.56,.151],["IFC",2,"618ca0","638594",.68,.123],["aurora",0,"c7994a","b08536",.81,.117],["blue",1,"2b5471","436780",.63,.13],["hotel",3,"426077","ddd4bd",.67,.183],["ice",8,"77a0a8","7394a1",.58,.14],["podium",3,"293e4b","a29c94",.55,.21],["office",0,"36526b","576771",.62,.16],["silica",2,"738694","88979a",.65,.14],["smoke",1,"424946","817b72",.52,.181],["grid",3,"405265","9d9f9b",.6,.172],["steelglass",1,"3a5e64","7a8481",.53,.188],["sand",4,"354e5b","c7b69a",.37,.213],["masonry",4,"314452","a79886",.38,.202],["res",5,"445563","c9c8bd",.32,.24],["apartment",5,"2c4858","a1998f",.37,.25],["brick",4,"304953","8f5440",.3,.215],["whitewall",4,"3e5055","deded5",.34,.234],["store",1,"2a4750","8f8b89",.55,.21],["silk",-1,"c6c7c6","c6c7c6",.34,.27],["trim",-1,"bfc5c9","bfc5c9",.56,.25],["rib",-1,"637784","637784",.51,.31],["alloy",-1,"a4b0b5","a4b0b5",.62,.31],["lip",-1,"e2e4e0","e2e4e0",.44,.246],["stainless",-1,"838d91","838d91",.68,.29],["silver",-1,"bfbdb2","bfbdb2",.52,.336],["alum",-1,"d4d0c8","d4d0c8",.47,.39],["seam",-1,"203f50","203f50",.42,.24],["white",-1,"f3f2e9","f3f2e9",.05,.32],["red",-1,"b8202c","b8202c",.22,.317],["brass",-1,"c9954a","c9954a",.71,.28],["roof",-1,"807d7a","807d7a",.024,.65],["steel",-1,"595f63","595f63",.55,.43],["charcoal",-1,"192638","192638",.26,.31],["lite",-1,"c7c4bd","c7c4bd",.13,.59],["concrete",-1,"a5a196","a5a196",.08,.65],["dust",-1,"938b83","938b83",.02,.75],["cap",-1,"827e78","827e78",.18,.59],["clay",-1,"a25e43","a25e43",.03,.72],["land",-1,"615f54","615f54",.005,.76],["wall",-1,"787368","787368",.02,.72],["river",-1,"42534e","42534e",0,.081],["grass",-1,"597a36","597a36",.014,.84],["road",-1,"414448","414448",.04,.57],["walk",-1,"afa597","afa597",.026,.57],["paint",-1,"ded5bd","ded5bd",.07,.52],["kerb",-1,"a8a193","a8a193",.02,.74],["black",-1,"181d22","181d22",.36,.29],["cab",-1,"4aaab8","4aaab8",.36,.246],["smokeCar",-1,"476876","476876",.53,.24],["auto",-1,"153345","153345",.71,.146],["fleet",-1,"d1bb73","d1bb73",.23,.26],["treebark",-1,"4b4032","4b4032",0,.79],["pine",-1,"264521","264521",.02,.72],["leaf",-1,"4d7227","4d7227",.025,.57],["plant",-1,"315b28","315b28",.01,.62],["summer",-1,"668234","668234",.025,.56],["willow",-1,"577836","577836",.015,.63],["stone",-1,"dbdcd6","dbdcd6",.15,.45],["foam",-1,"c5d7d5","c5d7d5",0,.5],["navy",-1,"152f47","152f47",.28,.27],["signal",-1,"ef5420","ef5420",.17,.32],["wood",-1,"926840","926840",.06,.58],["deck",-1,"bc9872","bc9872",.08,.51],["shade",-1,"496068","496068",0,.5],["spray",-1,"aabdbe","aabdbe",0,.5],["swell",-1,"899b9d","899b9d",0,.5],["sole",-1,"303743","303743",0,.5],["胡桃木",-1,"824427","824427",.05,.238],["暖白石",-1,"e8dfce","e8dfce",.039,.205],["黑钛",-1,"27272a","27272a",.711,.275],["拉丝黄铜",-1,"cf9758","cf9758",.8,.22],["香槟色",-1,"f1d59d","f1d59d",.13,.35],["窗纱",-1,"ded3c1","ded3c1",0,.69],["绒毯",-1,"b4aa9d","b4aa9d",0,.85],["蜜蜡皮革",-1,"ae5930","ae5930",0,.32],["滚边",-1,"e3b382","e3b382",0,.42],["软包",-1,"e2d5b8","e2d5b8",0,.84],["茶杯",-1,"f4f3e7","f4f3e7",0,.106],["美式",-1,"442113","442113",0,.084],["湖蓝",-1,"216272","216272",.18,.215],["宣纸",-1,"ece9df","ece9df",0,.47],["书封",-1,"c24d29","c24d29",0,.49]],L0=e=>({value:e}),lt=matchMedia("(pointer:coarse)").matches||innerWidth<780;function ko(){const e=new Uint8Array(kt.length*8);kt.forEach(([,c,,i,t,o],a)=>{e.set([Math.max(0,c),t*255,o*255,255],4*a),e.set([0,2,4].map(d=>parseInt(i.slice(d,d+2),16)),4*(a+kt.length))});const n=new Vt(e,kt.length,2);return n.needsUpdate=!0,n}function Ie(e){const n=document.createElement("canvas");n.width=e.width,n.height=e.height;const c=n.getContext("2d",{willReadFrequently:!0});return c.drawImage(e,0,0),e.close(),{cv:n,ctx:c}}function So(e){const{cv:n,ctx:c}=Ie(e),i=n.width,t=new Uint16Array(i*i);for(let o=0;o<i;o+=128){const a=c.getImageData(0,o,i,128).data;for(let d=0;d<a.length;d+=4)t[o*i+d/4]=a[d]*256+a[d+1]}return n.width=n.height=1,(o,a)=>t[Math.floor(a+i/2)*i+Math.floor(o+i/2)]*.1}function Ao(e){const{cv:n,ctx:c}=Ie(e),i=n.width/5,t=n.height/2,o=new Uint8Array(i*t*4*10);for(let d=0;d<10;d++)o.set(c.getImageData(d%5*i,Math.floor(d/5)*t,i,t).data,d*i*t*4);n.width=n.height=1;const a=new Je(o,i,t,10);return a.wrapS=a.wrapT=At,a.generateMipmaps=!0,a.magFilter=pe,a.minFilter=he,a.anisotropy=4,a.needsUpdate=!0,a}async function To(e,n,c=!1){const i=new Ye({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=new be,o=new xe(45,1,1.25,24e3);i.setClearColor(12440806);const a=new t1().setMeshoptDecoder(e1);let d=0;async function s(b){const E=b==="towers.glb"||b==="env.webp"?"?v=north21":"",o0=await fetch("./world/"+b+E);if(!o0.ok)throw Error(b+" "+o0.status);const X=await o0.arrayBuffer();return d+=X.byteLength,n(Math.min(.91,d/202e5)),X}async function l(b){return createImageBitmap(new Blob([await s(b)],{type:b.endsWith("png")?"image/png":"image/webp"}),{colorSpaceConversion:"none"})}async function r(b){const E=new $e(await l(b+".webp"));return E.flipY=!1,E.wrapS=At,E.wrapT=b==="sky"||b==="env"?Ke:At,E.needsUpdate=!0,E}const[f,g,x,z,p,u,A,D,v,...w]=await Promise.all([...["sky","land","wood","stone","env"].map(r),l("panels.webp").then(Ao),l("height.png").then(So),s("leaves.bin"),s("lamps.bin"),...["towers","downtown","horizon","embankment","lounge","river"].map(async b=>(await a.parseAsync(await s(b+".glb"),"")).scene)]),k=Math.min(i.capabilities.maxTextureSize,lt?2048:4096),m=new ge(k,k,me),h=new Xt(k,k,{depthTexture:m}),C=new ye(-1300,1300,1300,-1300,1,4400),I=new d0(-80,134,-70);C.position.copy(I).addScaledVector(new d0(-.6392,.7042,.3077),2200),C.lookAt(I),C.updateMatrixWorld();const N=new N0().multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),M={uHeight:L0(900),uSky:L0(f),uLand:L0(g),uWood:L0(x),uStone:L0(z),uEnv:L0(p),uPalette:L0(ko()),uPanels:L0(u),uNight:L0(0),uTime:L0(0),uMirror:L0(!1),uDepth:L0(m),uSunMatrix:L0(N),uTexel:L0(1/k)},W=new D0({uniforms:M,vertexShader:Mo,fragmentShader:ct+a1+zo,side:_0,vertexColors:!0}),P={};w.forEach((b,E)=>{b.traverse(o0=>{if(o0.isMesh){if(!o0.geometry.getAttribute("_surface"))throw Error("Material table missing");o0.material.dispose(),o0.material=W,P[o0.name]=o0}}),E!==w.length-1&&t.add(b)}),s1(P),P.Lounge.visible=!1,t.add(J1(P));const q=vo(P.Roads),O=C1(t,M,P),s0=new we({side:_0});t.overrideMaterial=s0,i.setRenderTarget(h),i.render(t,C),i.setRenderTarget(null),t.overrideMaterial=null,s0.dispose();const e0=new He(15070207,14271920,1.97),l0=new Ze(16773599,2.05);l0.position.set(-.6392,.7042,.3077);const a0=new Pt;t.add(e0,l0,a0);const f0=bo(a0,M,q),u0=B1(t,M),K=[],J=to(a0,M,K),G=eo(c?3072:lt?1024:2048,M,a0),Q=H1(t,P,M),Z=$1(t,M);O1(t,M),T1(t,M,D,P,K),Z1(t,M,v);const T=r1(t,M),S=Y1(t,M),y=matchMedia("(prefers-reduced-motion: reduce)");let F=1,_=!0,$=!1;function Y(){const b=e.clientWidth||innerWidth,E=e.clientHeight||innerHeight,X=c?1:Math.min(devicePixelRatio,Math.sqrt((lt?112e4:285e4)/(b*E)),lt?2:1.65)*F,n0=Math.max(2,Math.round(b*X)),i0=Math.max(2,Math.round(E*X));i.setSize(n0,i0,!1),M.uHeight.value=i0,o.aspect=b/E,o.updateProjectionMatrix(),S.resize(Math.ceil(n0*.52),Math.ceil(i0*.52)),_=!0}Y();const j=new N0;let L=-100,V=0,B=0;const t0=je()[0],H=new pt;function U(b,E){const o0=y.matches?0:E;if(b==="ferry")return Ce(H,t0,o0,0),{target:H.position.clone().setY(5.31)};if(b==="taxi"){const X=st.clamp(o0-4,0,2);return fo(Math.min(o0,4)+X-.25*X*X)}return null}function R(b,E=!1,o0=b){const X=y.matches&&!c?0:o0;M.uTime.value=X;const n0=$?1:0,i0=M.uNight.value;M.uNight.value=y.matches||c?n0:st.clamp(n0,i0-1.45*(b-B),i0+1.45*(b-B)),B=b,e0.intensity=1.97-1.47*M.uNight.value,l0.intensity=2.05-1.73*M.uNight.value,O(X,o),u0(X,o),f0(X,o),J(X,o),G(i,o),a0.parent!==t&&t.add(a0),Q(X),Z(X),T();const v0=o.userData.inside;P.Lounge.visible=!!v0,o.updateMatrixWorld();const r0=!o.matrixWorld.equals(j)||V!==o.fov;if(E||_||r0||b-L>(lt?.38:.18)||i0!==n0){const c0=["Lounge","Trunks","Groves","Green","Outer","Outline","Roads"];for(const g0 of c0)P[g0].visible=!1;a0.visible=!1,S.reflect(i,o),a0.visible=!0;for(const g0 of c0)P[g0].visible=!0;P.Lounge.visible=!!v0,L=b,_=!1}i.render(t,o),j.copy(o.matrixWorld),V=o.fov}if(n(.955),await i.compileAsync(t,o),i.getContext().isContextLost())throw Error("WebGL context lost");return{camera:o,resize:Y,heightAt:A,draw:R,track:U,setNight(b){$=b},setScale(b){b!==F&&(F=b,Y())},stats:()=>({...i.info.render,width:e.width,height:e.height,scale:F})}}export{To as createView};
