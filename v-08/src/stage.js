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
 vec4 tx(sampler2D t,vec4 o){vec2 u=(v-o.xy)/o.zw;return u.x<0.||u.y<0.||u.x>1.||u.y>1.?vec4(0.):texture2D(t,u);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec4 x=tx(a,oa);vec3 q=mix(vec3(.012,.016,.02),cam>.5?aces(x.rgb*.8):x.rgb,x.a);
 vec2 d=abs(v-vec2(.5,.56))*vec2(1.,1./asp);float h=.33*fs,e=max(d.x,d.y),L=.075,w=.0065;float k=step(abs(e-h),w)*step(h-L,min(d.x,d.y))*step(max(d.x,d.y),h+w);q=mix(q,vec3(1.),k*fr);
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
 const wallM=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:tw},o:{value:new T.Vector3},s:{value:new T.Vector2},a:{value:new T.Color},b:{value:new T.Color},e:{value:new T.Vector3}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec3 o,e;uniform vec2 s;uniform vec3 a,b;void main(){vec2 p=vec2(v.x*s.x,(1.-v.y)*s.y);vec3 c=texture2D(t,vec2(p.x/o.z+.03,-(p.y+o.y)/o.z)).rgb;c*=mix(a,b,smoothstep(0.,1.,1.-v.y));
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
  jadwal:scene(0xffe2c0,3.0,.66,s=>{const l=laptop();s.add(l);const t=A.week.map(c=>tex(c)),h=tex(A.jadwal);l.m.b.value=h;
   return{at(p,m){const a=seg(p,.04,.38),c=seg(p,.74,.9);l.position.set(0,0,.72);l.rotation.y=mix(-13,-7,seg(p,.04,.6))*m*rad;l.lid.rotation.x=mix(89.2,-16,a)*rad;const i=Math.min(t.length-1,Math.floor(cl((p-.34)/.32)*(t.length-.01)));l.m.a.value=t[i];l.m.on.value=seg(p,.12,.26);l.m.ob.value.set(0,mix(-1.02,0,c),1,1)}}}),
  lamsa:scene(0xffeedd,2.0,.62,s=>{const c=card(),ph=phone(.012);s.add(c,ph);const w=new T.PointLight(0xffb67c,7,9,1.6);w.position.set(3.4,2.6,2.2);s.add(w);const U=ph.m;U.a.value=tex(A.lock);U.b.value=tex(A.lcard);U.c.value=tex(A.lform);
   const rg=[0,1].map(()=>{const m=new T.Mesh(new T.RingGeometry(.94,1,72),new T.MeshBasicMaterial({color:0xffe2bd,transparent:true,depthWrite:false,toneMapped:false}));c.c.add(m);m.position.set(.45*(A.rtl?-1:1),.31,.02);return m});
   return{at(p,m){const a=seg(p,.05,.36),b=seg(p,.44,.66),k=seg(p,.38,.54),f=seg(p,.72,.88);c.position.set(-.62*m,0,1.15);c.rotation.y=8*m*rad;c.scale.setScalar(1.18);
     const X=mix(mix(3.1,.12,a),.98,b),Y=mix(mix(2.75,1.62,a),1.32,b),Z=mix(mix(2.9,2.02,a),2.45,b);ph.position.set(X*m,Y,Z);ph.rotation.set(mix(mix(-6,-24,a),-3,b)*rad,mix(mix(-34,-20,a),-9,b)*m*rad,mix(mix(-26,30,a),-2,b)*m*rad);
     U.ob.value.set(0,mix(-1.02,0,k),1,1);U.oc.value.set(mix(1.02,0,f)*(A.rtl?-1:1),0,1,1);rg.forEach((q,i)=>{const t=cl((p-.32-i*.05)/.24);q.scale.setScalar(.06+.4*t);q.material.opacity=t>0&&t<1?.75*Math.sin(Math.PI*Math.min(1,t*1.15))**.7*(1-t):0})}}})};
 let W=0,H=0,D=1,V=0;const cam=new T.PerspectiveCamera(20,1,.1,100),dist=17,zf=1.35,ch=1.95;
 function layout(w,h,sv,m,k){const v=w/h<.82;// موضع المشهد على الشاشة بالبكسل
  return v?{x:w*(k=='jadwal'?.5-.012*m:.5),y:sv*.525,s:Math.min(w/(k=='jadwal'?3.72:k=='lamsa'?3.25:3.05),sv/(k=='award'?6.3:5.3))}:{x:w*(.5+m*(k=='jadwal'?.215:.19)),y:h*.8,s:Math.min(h/(k=='award'?3.75:3.15),w*.56/(k=='jadwal'?3.8:k=='lamsa'?3.3:2.85))}}
 function view(L,w,h){const n=.5,k=n/dist;cam.position.set(0,ch,dist+zf);cam.rotation.set(0,0,0);cam.near=n;cam.far=60;cam.projectionMatrix.makePerspective(-L.x/L.s*k,(w-L.x)/L.s*k,(L.y/L.s-ch)*k,((L.y-h)/L.s-ch)*k,n,60);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld()}
 return{S,layout,sheet,flat:tex,
  dispose(){r.dispose();r.forceContextLoss()},
  size(w,h,d){if(w==W&&h==H&&d==D)return;W=w;H=h;D=d;V=w/h<.82;r.setPixelRatio(d);r.setSize(w,h,false)},
  // مستطيل الجوال وهو واقف على الرف، ليتطابق مع الغرفة عند الانتقال
  rest(sv,m){const o=S.smart;view(layout(W,H,sv,m,'smart'),W,H);o.at(0,m,W);o.rest.updateMatrixWorld(true);const P=[[-.465,.99],[.465,.99],[.465,-.99],[-.465,-.99]].map(([x,y])=>{const v=new T.Vector3(x,y,.05).applyMatrix4(o.rest.matrixWorld).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]});return P},
  draw(k,out,p,{sv,m,off,a,b,yaw}){const o=S[k],L=layout(W,H,sv,m,k);view(L,W,H);o.at(p,m,W,yaw);const u=wallM.uniforms;u.o.value.set(0,off,Math.max(H*1.25,W*1.12));u.s.value.set(W,H);u.a.value.setRGB(...a);u.b.value.setRGB(...b);u.e.value.set(L.y,L.s,0);shU.h.value=H*D;o.pre?.();r.render(o.s,cam);const c=out;if(c.width!=cv.width||c.height!=cv.height){c.width=cv.width;c.height=cv.height}(c.x2||=c.getContext('2d',{alpha:false})).drawImage(cv,0,0)}}
};
