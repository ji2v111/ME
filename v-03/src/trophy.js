// الدرع ثلاثي الأبعاد: أكريليك أسود مطبوع، حافة شفافة، وقاعدة لامعة
import * as T from 'three';
window.Trophy=(canvas,img,OL)=>{
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.setClearColor(0,0);
 const s=new T.Scene,cam=new T.PerspectiveCamera(24,1,.1,50),k=.00148,to=p=>new T.Vector2((p[0]-727)*k,(1500-p[1])*k-1.24);
 // studio: soft boxes baked into an environment map
 const e=new T.Scene;e.background=new T.Color(.035,.05,.06);const box=(w,h,x,y,z,i,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 box(3,7,-6,3,4,7);box(1.2,8,6.5,1,3,9,0xfff0dc);box(8,2,0,7,1,4);box(5,3,1,-1,-7,3,0xbfe6ea);box(.5,8,2.5,2,7,3.4);
 const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(e,.012).texture;
 const t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=r.capabilities.getMaxAnisotropy();t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;
 const P=OL.map(to),n=P.length,area=T.ShapeUtils.area(P),grow=d=>P.map((p,i)=>{const a=P[(i-3+n)%n],b=P[(i+3)%n],x=b.y-a.y,y=a.x-b.x,l=Math.hypot(x,y)||1,g=area>0?1:-1;return new T.Vector2(p.x+x/l*d*g,p.y+y/l*d*g)});
 const G=new T.Group;s.add(G);
 const face=new T.ShapeGeometry(new T.Shape(P)),pos=face.attributes.position,uv=face.attributes.uv;for(let i=0;i<pos.count;i++){const x=pos.getX(i)/k+727,y=1500-(pos.getY(i)+1.24)/k;uv.setXY(i,(x+80)/1600,1-(y+290)/1800)}
 const print=new T.MeshPhysicalMaterial({map:t,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75});const f=new T.Mesh(face,print);f.position.z=.0665;G.add(f);
 const bk=new T.Mesh(face,new T.MeshPhysicalMaterial({color:0x07090a,roughness:.25,clearcoat:1,clearcoatRoughness:.04,side:T.BackSide}));bk.position.z=.062;G.add(bk);
 const rim=new T.Mesh(new T.ExtrudeGeometry(new T.Shape(grow(.017)),{depth:.106,bevelEnabled:true,bevelThickness:.012,bevelSize:.007,bevelSegments:3,curveSegments:1}),new T.MeshPhysicalMaterial({color:0xe9fff8,roughness:.02,metalness:0,transparent:true,opacity:.34,clearcoat:1,envMapIntensity:1.7,side:2,depthWrite:false}));rim.position.z=-.054;G.add(rim);
 const R=(w,h,q)=>{const a=new T.Shape,x=-w/2,y=-h/2;a.moveTo(x+q,y);a.lineTo(-x-q,y);a.quadraticCurveTo(-x,y,-x,y+q);a.lineTo(-x,-y-q);a.quadraticCurveTo(-x,-y,-x-q,-y);a.lineTo(x+q,-y);a.quadraticCurveTo(x,-y,x,-y-q);a.lineTo(x,y+q);a.quadraticCurveTo(x,y,x+q,y);return a};
 const base=new T.Mesh(new T.ExtrudeGeometry(R(2.66,.6,.02),{depth:.1,bevelEnabled:true,bevelThickness:.014,bevelSize:.014,bevelSegments:4}),new T.MeshPhysicalMaterial({color:0x050607,roughness:.14,clearcoat:1,clearcoatRoughness:.02}));base.rotation.x=-Math.PI/2;base.position.y=-1.24-.114;G.add(base);
 const sh=document.createElement('canvas');sh.width=256;sh.height=128;const x=sh.getContext('2d'),g=x.createRadialGradient(128,64,6,128,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.6,'rgba(0,0,0,.22)');g.addColorStop(1,'rgba(0,0,0,0)');x.setTransform(2,0,0,1,-128,0);x.fillStyle=g;x.fillRect(0,0,256,128);
 const fl=new T.Mesh(new T.PlaneGeometry(4.1,1.9),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.y=-1.37;s.add(fl);
 let W=0,H=0;return{draw(yaw,pitch=0){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;if(w!=W||h!=H){W=w;H=h;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h}
  const d=Math.max(3.35,3.15/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360))+.3;cam.position.set(0,.5+d*Math.sin(.07+pitch),d*Math.cos(.07+pitch));cam.lookAt(0,-.1,0);cam.updateProjectionMatrix();G.rotation.y=yaw;fl.rotation.z=yaw;r.render(s,cam)}}
};
