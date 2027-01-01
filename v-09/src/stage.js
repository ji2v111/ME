// رفوف المشاريع: مشاهد ثلاثية الأبعاد ترسمها بطاقة الرسوم، وكل حركة فيها دالة في موضع السكرول وحده
// npx esbuild src/stage.js --bundle --minify --format=iife --outfile=src/stage.min.js
import * as T from 'three';
import{toCreasedNormals}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,rad=Math.PI/180;
// مقطع من السكرول بتسارع وتباطؤ
const seg=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*t*(t*(6*t-15)+10)};
window.Stage=(A)=>{
 const cv=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;const an=r.capabilities.getMaxAnisotropy();
 const tex=(im,o={})=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return Object.assign(t,o)},M=T.MirroredRepeatWrapping;
 const tw=tex(A.wall,{wrapS:M,wrapT:M}),tq=tex(A.wood,{wrapS:M,wrapT:M});
 // استوديو الانعكاسات: نافذة يسار، شريط دافئ يمين، وخشب من تحت
 const env=(()=>{const e=new T.Scene;e.background=new T.Color(.05,.075,.085);const b=(w,h,x,y,z,i,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
  b(5,7,-7,4,4,6.5,0xfff3e2);b(1.4,9,7,2,3,5,0xffdcb0);b(9,3,0,8,2,3,0xe6f0f2);b(7,5,2,1,10,.55,0xbfd6d8);b(14,8,0,-6,2,.35,0x8a5a34);b(.6,8,3.4,3,8,2.6,0xffffff);
  const p=new T.PMREMGenerator(r),t=p.fromScene(e,.018).texture;return t})();
 // ---- أدوات المجسمات
 const rr=(w,h,q)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.absarc(x-q,-y+q,q,-Math.PI/2,0);s.lineTo(x,y-q);s.absarc(x-q,y-q,q,0,Math.PI/2);s.lineTo(-x+q,y);s.absarc(-x+q,y-q,q,Math.PI/2,Math.PI);s.lineTo(-x,-y+q);s.absarc(-x+q,-y+q,q,Math.PI,1.5*Math.PI);return s};
 const slab=(w,h,q,d,b,n=20)=>{const g=new T.ExtrudeGeometry(rr(w-2*b,h-2*b,Math.max(.001,q-b)),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:n});g.translate(0,0,-d/2+b);return toCreasedNormals(g,.7)};
 const face=(w,h,q)=>{const g=new T.ShapeGeometry(rr(w,h,q),20),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
 const std=(c,o={})=>new T.MeshPhysicalMaterial({color:c,...o}),mesh=(g,m,x=0,y=0,z=0,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=!!sh;return o},grp=(...c)=>{const g=new T.Group;g.add(...c);return g};
 // شاشة: طبقة أولى، وطبقة ثانية تنزلق فوقها، وإطار تركيز
 const SV='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',SF=`varying vec2 v;uniform sampler2D a,b,c;uniform vec4 oa,ob,oc;uniform float on,cam,fr,fs,asp,dim;
 vec4 tx(sampler2D t,vec4 o){vec2 u=(v-o.xy)/o.zw,f=fwidth(v)/abs(o.zw)*1.2,e=smoothstep(vec2(0.),f,u)*smoothstep(vec2(0.),f,1.-u);vec4 c=texture2D(t,clamp(u,0.,1.));c.a*=e.x*e.y;return c;}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec4 x=tx(a,oa);vec3 q=mix(vec3(.012,.016,.02),cam>.5?aces(x.rgb*.8):x.rgb,x.a);
 vec2 d=abs(v-vec2(.5,.56))*vec2(1.,1./asp);float h=.33*fs,e=max(d.x,d.y),L=.075,w=.0065;float g=fwidth(v.x);float k=smoothstep(w+g,w-g,abs(e-h))*smoothstep(h-L-g,h-L+g,min(d.x,d.y));q=mix(q,vec3(1.),k*fr);
 q*=1.-dim;vec4 y=tx(b,ob);q=mix(q,y.rgb,y.a);vec4 z=tx(c,oc);q=mix(q,z.rgb,z.a);gl_FragColor=vec4(q*on,1.);
 #include <colorspace_fragment>
 }`;
 const blank=new T.DataTexture(new Uint8Array([0,0,0,0]),1,1);blank.needsUpdate=true;
 const scr=(w,h)=>new T.ShaderMaterial({vertexShader:SV,fragmentShader:SF,toneMapped:false,uniforms:{a:{value:blank},b:{value:blank},c:{value:blank},oa:{value:new T.Vector4(0,0,1,1)},ob:{value:new T.Vector4(0,-2,1,1)},oc:{value:new T.Vector4(0,-2,1,1)},on:{value:1},cam:{value:0},fr:{value:0},fs:{value:1},asp:{value:w/h},dim:{value:0}}});
 const glass=(i=.32)=>new T.MeshPhysicalMaterial({color:0,roughness:.06,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:i});
 function phone(gi){const w=.93,h=1.98,q=.15,d=.098,m=scr(w-.05,h-.05),b=mesh(slab(w,h,q,d,.02),std(0x3a3c40,{metalness:1,roughness:.3})),f=mesh(face(w-.018,h-.018,q-.009),std(0x020203,{roughness:.08,clearcoat:1}),0,0,d/2+.0006,0),s=mesh(face(w-.05,h-.05,q-.024),m,0,0,d/2+.0012,0),g=mesh(face(w-.018,h-.018,q-.009),glass(gi),0,0,d/2+.0024,0),i=mesh(face(.235,.066,.033),new T.MeshBasicMaterial({color:0x000000}),0,h/2-.092,d/2+.0018,0);
  const k=std(0x3a3c40,{metalness:1,roughness:.35}),bt=(y,l,x)=>mesh(slab(.02,l,.009,.034,.006,4),k,x,y,0);g.visible=!(gi<.05);const o=grp(b,f,s,g,i,bt(.32,.2,w/2+.003),bt(.42,.12,-w/2-.003),bt(.22,.12,-w/2-.003));o.m=m.uniforms;o.h=h;return o}
 function laptop(){const w=3.02,dp=1.84,h=1.93,al=std(0xd3d5d8,{metalness:.92,roughness:.42}),kc=std(0x0b0b0d,{roughness:.6}),flat=(a,b,q,t,bv,m,y,z)=>{const o=mesh(slab(a,b,q,t,bv,m==kc?4:16),m,0,y,z);o.rotation.x=-Math.PI/2;return o};
  const o=grp(flat(w,dp,.13,.075,.02,al,.05,dp/2),flat(w*.9,.86,.05,.004,.0015,std(0x101114,{roughness:.7}),.0885,.64),flat(1.12,.68,.05,.004,.0015,std(0x94979b,{metalness:1,roughness:.28}),.0885,1.48));
  const rows=[[14,.1],[14,.135],[14,.135],[13,.135],[12,.135],[9,.135]],L=[];let z=.27;rows.forEach(([n,hh],j)=>{const kw=w*.88/n;for(let i=0;i<n;i++){if(j==5&&(i==3||i==5))continue;L.push([-w*.44+kw*(i+.5),z+hh/2,(j==5&&i==4?kw*3:kw)-.02,hh-.02])}z+=hh+.004});
  const im=new T.InstancedMesh(slab(1,1,.12,.08,.03,3),kc,L.length),mt=new T.Matrix4,qt=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0));L.forEach((k,i)=>im.setMatrixAt(i,mt.compose(new T.Vector3(k[0],.093,k[1]),qt,new T.Vector3(k[2],k[3],.14))));o.add(im);
  const sw=w-.13,sh=sw*.625,m=scr(sw,sh),lid=grp(mesh(slab(w,h,.13,.045,.012),al,0,h/2,0),mesh(face(w-.03,h-.03,.115),std(0x020203,{roughness:.1,clearcoat:1}),0,h/2,.0232,0),mesh(face(sw,sh,.05),m,0,h/2+.012,.0238,0),mesh(face(w-.03,h-.03,.115),glass(),0,h/2,.0246,0));lid.position.set(0,.11,.0);
  const hg=mesh(slab(w*.72,.055,.02,.055,.012,6),std(0x17181a,{roughness:.45}),0,.095,.02);o.add(lid,hg);o.lid=lid;o.m=m.uniforms;return o}
 function card(){const w=1.32,h=.83,b=mesh(slab(w,h,.055,.028,.007),std(0x22313a,{roughness:.45}),0,h/2+.09,0),t=tex(A.card),f=mesh(face(w-.014,h-.014,.05),std(0xffffff,{map:t,roughness:.42,clearcoat:.25,clearcoatRoughness:.3}),0,h/2+.09,.0146),s=mesh(slab(1.05,.17,.035,.36,.02,8),wood(1),0,.085,.02);const c=grp(b,f);c.rotation.x=-9*rad;const o=grp(c,s);o.c=c;return o}
 // لوحة الأسبوع: خمسة أقواس كأقواس موقع جدول، والمقررات قطع تنتقل بينها حتى يختفي التعارض
 function board(){const bw=3.5,bh=2.82,dp=.34,cw=.575,gp=.085,y0=.34,top=2.5,R=cw/2,X=i=>(i-2)*(cw+gp)*(A.rtl?-1:1),th=.455,tw=.5,Y=r=>top-.2-th*(r+.5)-.012*r,o=new T.Group;
  const sh=rr(bw,bh,.1);for(let i=0;i<5;i++){const h=new T.Path,x=X(i),y=y0-bh/2,t=top-bh/2-R;h.moveTo(x-R,y);h.lineTo(x+R,y);h.lineTo(x+R,t);h.absarc(x,t,R,0,Math.PI);h.lineTo(x-R,y);sh.holes.push(h)}
  const g=new T.ExtrudeGeometry(sh,{depth:dp-.03,bevelEnabled:true,bevelThickness:.015,bevelSize:.012,bevelOffset:-.012,bevelSegments:3,curveSegments:28}),gr=std(0x1f5a45,{roughness:.48,clearcoat:.35,clearcoatRoughness:.35});
  o.add(mesh(toCreasedNormals(g,.6),gr,0,bh/2,0));
  const off=[1,3].map(i=>{const t=tex(A.off),m=new T.MeshBasicMaterial({map:t,transparent:true,opacity:0,toneMapped:false}),f=mesh(new T.PlaneGeometry(cw+.04,top-y0+.03),m,X(i),(top+y0)/2,.034,0);o.add(f);return m});
  o.add(mesh(new T.PlaneGeometry(bw-.1,bh-.1),std(0x0f2f25,{roughness:.8}),0,bh/2,.03));
  const lb=(c,w,h,y)=>{const m=new T.MeshStandardMaterial({map:tex(c),transparent:true,roughness:.6});const f=mesh(new T.PlaneGeometry(w,h),m,0,y,dp+.002,0);f.receiveShadow=true;o.add(f);return m.map};lb(A.days,bw,.28,top+.16);const ct=lb(A.count.c,bw,.28,.18);
  const ok=new T.Color(1,1,1),bad=new T.Color(1,.36,.25),TI=[0xffffff,0xc9dfcf,0xffffff,0xc9dfcf,0xffffff,0xc9dfcf,0xffffff,0xc9dfcf].map(c=>new T.Color(c));
  const t=A.tiles.map((c,i)=>{const e=std(0xffffff,{roughness:.55}),ft=tex(c),f=std(0xffffff,{map:ft,roughness:.5,emissiveMap:ft,emissive:0xffffff,emissiveIntensity:.16}),q=grp(mesh(slab(tw,th-.03,.05,.13,.014,8),e),mesh(face(tw-.03,th-.06,.04),f,0,0,.0656));o.add(q);q.userData=[e,f];return q});
  // يوم ووقت لكل مقرر في كل محاولة، والأخيرة ثلاثة أيام بلا تعارض
  const S=['0011304011133320','0011304021133320','0011404021134120','0011224021134142','0020224021014142'].map(r=>[...Array(8)].map((_,k)=>[+r[k*2],+r[k*2+1]])),N=S.length-1,cl2=S.map(s=>s.map((a,k)=>s.some((b,j)=>j<k&&a[0]==b[0]&&a[1]==b[1])||(0)));cl2[2]=S[2].map((a,k)=>k==2);
  const cn=[1184,412306,1870334,4415061,6842880];let was='';
  o.position.z=.5;o.at=(p,m)=>{const u=cl((p-.1)/.4)*N,i=Math.min(N-1,Math.floor(u)),f=cl((u-i-.16)/.72),c=new T.Color;let nb=0;
   t.forEach((q,k)=>{const a=S[i][k],b=S[i+1][k],mv=a[0]!=b[0]||a[1]!=b[1],e=mv?f*f*f*(f*(6*f-15)+10):0,pop=(j,w)=>cl2[j][k]?w:0,ca=pop(i,1)*(mv||!cl2[i+1][k]?1-e:1),cb=pop(i+1,1)*(mv?e:1),h=Math.max(ca,cb),r=Math.sin(Math.PI*e);
    q.position.set(mix(X(a[0]),X(b[0]),e)+h*.05,mix(Y(a[1]),Y(b[1]),e)+r*.1-h*.05,.105+h*.24+r*.42);q.rotation.set(-r*.12,r*.25*Math.sign(X(b[0])-X(a[0])),h*-.11+r*.05);c.copy(TI[k]).lerp(bad,Math.min(1,h*1.1));q.userData.forEach(z=>z.color.copy(c));if(h>.5)nb=1});
   const g=seg(p,.48,.56);off.forEach(z=>z.opacity=g);const n=Math.round(mix(cn[i],cn[i+1],f)/1)|0,key=n+'/'+nb;if(key!=was){was=key;A.count.draw(n,nb);ct.needsUpdate=true}};return o}
 function wood(k){const m=std(0xe3e8ec,{map:tq,roughness:.46,clearcoat:.22,clearcoatRoughness:.3});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=vec2(position.x/8.+'+(k*.37).toFixed(2)+',(position.z+position.y)/2.9);')};m.customProgramCacheKey=()=>'wood'+k;return m}
 function plank(){const g=slab(60,.3,.04,2.6,.028,8);const o=mesh(g,wood(0),0,-.15,1.3);return o}
 function apple(){const n=72,mm=56,V=[],U=[],F=[];for(let j=0;j<=mm;j++){const t=Math.PI*j/mm,e=x=>Math.exp(-x*x),R=Math.sin(t)*(1+.16*Math.cos(t)+.03*Math.cos(2*t)),z=Math.cos(t)*.93-.40*e(t/.27)-.10*e(t/.6)+.24*e((Math.PI-t)/.36);for(let i=0;i<=n;i++){const a=2*Math.PI*i/n,c=Math.cos(t),l=1+.030*Math.cos(5*a+.4)*Math.max(0,-c)**1.4+.012*Math.cos(5*a)*Math.max(0,c)**2+.018*Math.cos(a-1);V.push(R*l*Math.cos(a),z+.02*Math.cos(a+.7)*R,-R*l*Math.sin(a));U.push(i/n,1-j/mm)}}
  for(let j=0;j<mm;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;F.push(a,b,b+1,a,b+1,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(F);g.computeVertexNormals();
  const N=g.attributes.normal;for(let j=0;j<=mm;j++){const a=j*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}
  const c=new T.CatmullRomCurve3([[0,.34,0],[.01,.55,0],[.05,.8,-.02],[.13,1,-.03],[.17,1.08,-.035]].map(p=>new T.Vector3(...p)));const o=grp(mesh(g,std(0xffffff,{map:tex(A.apple,{wrapS:T.RepeatWrapping}),roughness:.34,clearcoat:.55,clearcoatRoughness:.16})),mesh(new T.TubeGeometry(c,20,.034,10),std(0x4b321d,{roughness:.85})));const q=grp(o);o.position.y=.86;q.scale.setScalar(.44);return q}
 function trophy(){const OL=A.OL,k=.00148,to=p=>new T.Vector2((p[0]-727)*k,(1500-p[1])*k),P=OL.map(to),n=P.length,area=T.ShapeUtils.area(P),grow=d=>P.map((p,i)=>{const a=P[(i-3+n)%n],b=P[(i+3)%n],x=b.y-a.y,y=a.x-b.x,l=Math.hypot(x,y)||1,g=area>0?1:-1;return new T.Vector2(p.x+x/l*d*g,p.y+y/l*d*g)});
  const f=new T.ShapeGeometry(new T.Shape(P)),pos=f.attributes.position,uv=f.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)/k+727+80)/1600,1-(1500-pos.getY(i)/k+290)/1800);
  const pr=mesh(f,std(0xffffff,{map:tex(A.plaque),roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.8}),0,.13,.0665),bk=mesh(f,std(0x07090a,{roughness:.25,clearcoat:1,side:T.BackSide}),0,.13,.062),rim=mesh(new T.ExtrudeGeometry(new T.Shape(grow(.017)),{depth:.106,bevelEnabled:true,bevelThickness:.012,bevelSize:.007,bevelSegments:3,curveSegments:1}),std(0xe9fff8,{roughness:.02,transparent:true,opacity:.32,clearcoat:1,envMapIntensity:1.6,side:2,depthWrite:false}),0,.13,-.054,0);
  const bs=mesh(slab(2.7,.62,.02,.13,.014,4),std(0x050607,{roughness:.12,clearcoat:1,clearcoatRoughness:.02}),0,.065,0);bs.rotation.x=-Math.PI/2;return grp(pr,bk,rim,bs)}
 // ---- الجدار: نفس الجص متصل بين المشاهد، ولون الضوء يتدرج من النهار إلى الغروب
 const wallM=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:tw},o:{value:new T.Vector3},s:{value:new T.Vector2},a:{value:new T.Color},b:{value:new T.Color},e:{value:new T.Vector3},g:{value:new T.Vector3}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec3 o,e,g;uniform vec2 s;uniform vec3 a,b;float n2(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  float pane(vec2 q){vec2 w=vec2(.25,.2);vec2 i=abs(mod(q,w)-w*.5),f=smoothstep(w*.5-.012,w*.5-.03,i);vec2 k=step(vec2(0.),q)*step(q,w*vec2(2.,3.));return f.x*f.y*k.x*k.y;}
  void main(){vec2 p=vec2(v.x*s.x,(1.-v.y)*s.y);vec3 c=texture2D(t,vec2((p.x+o.x)/o.z+.03,-(p.y+o.y)/o.z)).rgb;vec3 mn=vec3(.063,.117,.13);c=max(vec3(0.),mn+(c-mn)*g.z);c*=1.+.05*(n2(floor(p))-.5);c*=mix(a,b,smoothstep(0.,1.,1.-v.y));
  vec2 q=vec2((p.x+o.x)/s.y-g.x,p.y/s.y-.06);q.x-=q.y*.42;q.y-=q.x*.16;c*=1.+g.y*vec3(1.05,.93,.74)*pane(q)*smoothstep(0.,.07,1.-v.y);
  float y=(p.y-e.x)/e.y;float k=y>0.?.34*exp(-y*1.1)*smoothstep(0.,.35,v.y):.10*exp(y*1.6);c*=1.-k;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`});
 const wall=new T.Mesh(new T.PlaneGeometry(2,2),wallM);wall.frustumCulled=false;wall.renderOrder=-10;
 const shU={h:{value:1}};
 function scene(sun,si,ei,build){const s=new T.Scene;s.environment=env;s.environmentIntensity=ei;s.add(wall.clone());
  const l=new T.DirectionalLight(sun,si);l.position.set(-8,8.2,9.4);l.target.position.set(0,.6,.8);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:2,far:30});l.shadow.radius=4;l.shadow.bias=-.0006;l.shadow.normalBias=.012;s.add(l,l.target);
  const sm=new T.ShadowMaterial({opacity:.46,color:0x04100f});sm.onBeforeCompile=q=>{q.uniforms.uh=shU.h;q.vertexShader='varying float wy;\n'+q.vertexShader.replace(/}\s*$/,'wy=(modelMatrix*vec4(position,1.)).y;}');q.fragmentShader='uniform float uh;varying float wy;\n'+q.fragmentShader.replace(/}\s*$/,'gl_FragColor.a*=smoothstep(0.,.2,gl_FragCoord.y/uh)*(wy>-.3?1.:smoothstep(-2.2,-.3,wy)*.9);}')};const w=new T.Mesh(new T.PlaneGeometry(80,40),sm);w.receiveShadow=true;w.renderOrder=-5;s.add(w,plank());
  const o=build(s);o.s=s;o.l=l;return o}
 const rt=new T.WebGLRenderTarget(420,900,{samples:4,type:T.HalfFloatType}),vf=new T.PerspectiveCamera(34,420/900,.1,30);
 const sheet=(()=>{const c=document.createElement('canvas');c.width=880;c.height=640;const t=tex(c);return{c,t}})();
 const S={
  smart:scene(0xffe6c6,3.1,.62,s=>{const ap=apple(),ph=phone();s.add(ap,ph);ph.m.cam.value=1;ph.m.b.value=sheet.t;const lock=tex(A.smart);
   return{at(p,m,W){const a=seg(p,.06,.4);ap.position.set((V?-.6:-.42)*m,0,1.35);ap.rotation.y=.5+.25*p;
     // من وقفته على الرف إلى يدك أمام التفاحة
     ph.position.set(mix(V?.43:1.02,V?-.04:.02,a)*m,mix(.985,1.16,a)+.32*Math.sin(Math.PI*a),mix(.5,2.75,a));ph.rotation.set(mix(-10,-3,a)*rad,mix(-3,-9*1,a)*m*rad+.5*Math.sin(Math.PI*a)*m*-.55,mix(0,-2.5,a)*m*rad);
     const u=ph.m,k=seg(p,.14,.3),b=seg(p,.36,.48),c=seg(p,.5,.68);
     // الكاميرا الخلفية ترى التفاحة نفسها
     vf.position.set(ph.position.x*.5+ap.position.x*.5,mix(1.1,.72,a),mix(5.4,4.35,a));vf.lookAt(ap.position.x,.47,1.35);
     u.a.value=k<.5?lock:rt.texture;u.cam.value=k<.5?0:1;u.on.value=k<.5?1-k*2*.98:mix(.02,1,k*2-1);u.fr.value=b*(1-c*.65);u.fs.value=mix(1.28,1,b);u.dim.value=.28*c;u.ob.value.set(.045,mix(-.42,.03,c),.91,.91*(640/880)*(.88/1.93));this.vf=k>=.5},pre(){if(!this.vf)return;ph.visible=false;r.setRenderTarget(rt);r.render(s,vf);r.setRenderTarget(null);ph.visible=true},rest:ph}}),
  award:scene(0xffdcae,3.2,.6,s=>{const t=trophy();s.add(t);t.scale.setScalar(.98);return{at(p,m,W,yaw){t.position.set(0,0,1.3);t.rotation.y=mix(-62,8,seg(p,0,.72))*m*rad+(yaw||0)}}}),
  jadwal:scene(0xffe2c0,3.0,.66,s=>{const b=board(),l=laptop();s.add(b,l);l.m.a.value=tex(A.jadwal);l.m.b.value=tex(A.jres);const k=.625*1194/1500*1.6*1.6;
   return{at(p,m){const g=seg(p,.58,.75),x=this.px*m;b.at(p,m);b.visible=g<1;l.visible=g>0;l.position.set(x,0,.72);l.rotation.y=mix(16,7,seg(p,.6,.86))*m*rad;l.lid.rotation.x=mix(89.2,-14,seg(p,.62,.8))*rad;l.m.on.value=seg(p,.68,.78);
     const c=seg(p,.88,.97);l.m.ob.value.set(0,mix(-k-.02,1-k,c),1,k);this.l.position.x=-8+x*g;this.l.target.position.x=x*g}}}),
  lamsa:scene(0xffeedd,2.0,.62,s=>{const c=card(),ph=phone(.012);s.add(c,ph);const w=new T.PointLight(0xffb67c,7,9,1.6);w.position.set(3.4,2.6,2.2);s.add(w);const U=ph.m;U.a.value=tex(A.lock);U.b.value=tex(A.lcard);U.c.value=tex(A.lform);
   const rg=[0,1].map(()=>{const m=new T.Mesh(new T.RingGeometry(.94,1,72),new T.MeshBasicMaterial({color:0xffe2bd,transparent:true,depthWrite:false,toneMapped:false}));c.c.add(m);m.position.set(.45*(A.rtl?-1:1),.31,.02);return m});
   return{at(p,m){const a=seg(p,.05,.36),b=seg(p,.44,.66),k=seg(p,.38,.54),f=seg(p,.72,.88);c.position.set(-.62*m,0,1.15);c.rotation.y=8*m*rad;c.scale.setScalar(1.18);
     const X=mix(mix(3.1,.12,a),.98,b),Y=mix(mix(2.75,1.62,a),1.32,b),Z=mix(mix(2.9,2.02,a),2.45,b);ph.position.set(X*m,Y,Z);ph.rotation.set(mix(mix(-6,-24,a),-3,b)*rad,mix(mix(-34,-20,a),-9,b)*m*rad,mix(mix(-26,30,a),-2,b)*m*rad);
     U.ob.value.set(0,mix(-1.02,0,k),1,1);U.oc.value.set(mix(1.02,0,f)*(A.rtl?-1:1),0,1,1);rg.forEach((q,i)=>{const t=cl((p-.32-i*.05)/.24);q.scale.setScalar(.06+.4*t);q.material.opacity=t>0&&t<1?.75*Math.sin(Math.PI*Math.min(1,t*1.15))**.7*(1-t):0})}}})};
 let W=0,H=0,D=1,V=0;const cam=new T.PerspectiveCamera(20,1,.1,100),dist=17,zf=1.35,ch=1.95;
 function layout(w,h,sv,m,k){const v=w/h<.82;// موضع المشهد على الشاشة بالبكسل
  return v?{x:w*(k=='jadwal'?.5-.012*m:.5),y:sv*.525,s:Math.min(w/(k=='jadwal'?3.72:k=='lamsa'?3.25:3.05),sv/(k=='award'?6.3:5.3))}:{x:w*(.5+m*(k=='jadwal'?.215:.19)),y:h*.8,s:Math.min(h/(k=='award'?3.6:3.1),w*.56/(k=='lamsa'?3.3:2.85))}}
 const mixL=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),s:a.s*Math.pow(b.s/a.s,t)});
 // جدول: الكاميرا تمشي على الرف من اللوحة إلى اللابتوب
 function shelf(w,h,sv,m,t){const v=w/h<.82,a=v?{x:w*.5,y:sv*.535,s:Math.min(w/3.72,sv/5.9)}:{x:w*(.5+m*.225),y:h*.82,s:Math.min(h/3.95,w*.5/3.5)},b=v?{x:w*(.5-.012*m),y:sv*.525,s:w/3.72}:{x:w*(.5-m*.2),y:h*.8,s:Math.min(h/3.1,w*.53/3.3)},P=Math.max((m>0?w-a.x:a.x)/a.s+1.95,(m>0?b.x:w-b.x)/b.s+1.95);const L=mixL(a,b,t);L.x-=m*P*L.s*t;L.P=P;L.o=m*(P*L.s*t)*.9;return L}
 function view(L,w,h){const n=.5,k=n/dist;cam.position.set(0,ch,dist+zf);cam.rotation.set(0,0,0);cam.near=n;cam.far=60;cam.projectionMatrix.makePerspective(-L.x/L.s*k,(w-L.x)/L.s*k,(L.y/L.s-ch)*k,((L.y-h)/L.s-ch)*k,n,60);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld()}
 return{S,layout,sheet,flat:tex,
  dispose(){r.dispose();r.forceContextLoss()},
  size(w,h,d){if(w==W&&h==H&&d==D)return;W=w;H=h;D=d;V=w/h<.82;r.setPixelRatio(d);r.setSize(w,h,false)},
  // مستطيل الجوال وهو واقف على الرف، ليتطابق مع الغرفة عند الانتقال
  rest(sv,m){const o=S.smart;view(layout(W,H,sv,m,'smart'),W,H);o.at(0,m,W);o.rest.updateMatrixWorld(true);const P=[[-.465,.99],[.465,.99],[.465,-.99],[-.465,-.99]].map(([x,y])=>{const v=new T.Vector3(x,y,.05).applyMatrix4(o.rest.matrixWorld).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]});return P},
  draw(k,out,p,{sv,m,off,a,b,yaw}){const o=S[k],L=k=='jadwal'?shelf(W,H,sv,m,seg(p,.58,.75)):layout(W,H,sv,m,k);o.px=L.P;view(L,W,H);o.at(p,m,W,yaw);const u=wallM.uniforms;u.o.value.set(L.o||0,off,Math.max(H*1.25,W*1.12));u.s.value.set(W,H);u.a.value.setRGB(...a);u.b.value.setRGB(...b);u.e.value.set(L.y,L.s,0);u.g.value.set(V?0:(W/H)*(m>0?.5:.06)+(k=='jadwal'?-.08:0),V?0:.3,V?1.15:1.5);shU.h.value=H*D;o.pre?.();r.render(o.s,cam);const c=out;if(c.width!=cv.width||c.height!=cv.height){c.width=cv.width;c.height=cv.height}(c.x2||=c.getContext('2d',{alpha:false})).drawImage(cv,0,0)}}
};
