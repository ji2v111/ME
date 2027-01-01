// الغرفة: طبقات ضوء من بلندر، والكتابة على الأشياء من ملفاتها الأصلية فتبقى حادة عند التقريب
const VS='#version 300 es\nin vec2 p;out vec2 v;uniform vec4 C;void main(){v=p;vec2 q=(p-C.xy)/C.zw*2.;gl_Position=vec4(q.x,-q.y,0,1);}';
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D a,b,c,d,m,t;uniform vec4 M;uniform float N,E,S;uniform vec3 K;uniform mat3 H;
vec3 s(sampler2D q,float k){vec3 x=texture(q,vec2(v.x,min(v.y,.995))).rgb;float e=smoothstep(.955,.995,v.y);if(e>0.)x=mix(x,textureLod(q,vec2(v.x,.985),5.).rgb*mix(1.,.8,clamp((v.y-1.)*4.,0.,1.)),e);return x*x*k;}
vec3 tm(vec3 x){vec3 y=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return mix(y*12.92,1.055*pow(max(y,1e-6),vec3(1./2.4))-.055,step(.0031308,y));}
void main(){vec3 l=mix(vec3(.62),.12*vec3(.62,.8,1.2),N)*s(a,M.x)+(.62*(1.-N))*s(b,M.y)+(.85*N)*s(c,M.z),z=s(d,M.w)*mix(.62,.42,N);
if(E>=0.){vec3 h=H*vec3(v,1);vec2 u=h.xy/h.z;float w=dot(texture(m,v).rgb,K);if(w<.004)discard;vec3 x=pow(texture(t,clamp(u,0.,1.)).rgb,vec3(2.2));
 if(E>.5)l=mix(l+z,l*.35+x*mix(.62,.42,N),w);else{l=l+z;vec3 g=l*x;if(E>.2)g+=(.05+.09*exp(-pow((u.x+u.y*.35-S)*4.5,2.)))*vec3(.8,.95,1.)*mix(1.,.25,N)*l*.5;l=mix(l,g,w);}}
else l+=z;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);o=vec4(tm(l)+(n-.5)/255.,1);}`;
const CH={award:[1,0,0],docs:[1,0,0],jadwal:[1,0,0],paper:[0,1,0],lamsa:[0,1,0],smart:[0,0,1]},TX={award:'plaque',docs:'cv',jadwal:'jadwal',paper:'paper',lamsa:'card',smart:'smart'};
function inv(q){ // image quad -> unit square homography
 const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,A=[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1],[a,b,c,d,e,f,i,j,k]=A;
 const m=[e*k-f*j,c*j-b*k,b*f-c*e,f*i-d*k,a*k-c*i,c*d-a*f,d*j-e*i,b*i-a*j,a*e-b*d];return[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]]}
function Room(cv,set,img){
 const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
 const U=n=>g.getUniformLocation(p,n),u=Object.fromEntries('C,M,N,E,S,K,H,a,b,c,d,m,t'.split(',').map(n=>[n,U(n)])),an=g.getExtension('EXT_texture_filter_anisotropic');
 const tex=(im,mip)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);if(mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t};
 const L=['sky','sun','lamp','scr','mask'].map((k,i)=>{const t=tex(img[k],1);g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u['abcdm'[i]],i);g.activeTexture(g.TEXTURE7);return t});
 g.activeTexture(g.TEXTURE5);g.uniform1i(u.t,5);const F=Object.keys(set.q).filter(k=>CH[k]).map(k=>({k,t:tex(img[TX[k]],1),H:inv(set.q[k]),e:k=='smart'||k=='jadwal'?1:k=='award'?.4:0}));
 const quad=(x0,y0,x1,y1)=>[x0,y0,x1,y0,x0,y1,x0,y1,x1,y0,x1,y1],V=[-1,-1,2,-1,-1,2,-1,2,2,-1,2,2];F.forEach(f=>{const q=set.q[f.k],x=q.map(a=>a[0]),y=q.map(a=>a[1]),e=.004;V.push(...quad(Math.min(...x)-e,Math.min(...y)-e,Math.max(...x)+e,Math.max(...y)+e))});
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);const l=g.getAttribLocation(p,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);g.uniform4f(u.M,set.M.sky,set.M.sun,set.M.lamp,set.M.scr);
 return{draw(x,y,w,h,N,S){g.viewport(0,0,cv.width,cv.height);g.uniform4f(u.C,x,y,w,h);g.uniform1f(u.N,N);g.uniform1f(u.S,S);g.uniform1f(u.E,-1);g.drawArrays(g.TRIANGLES,0,6);F.forEach((f,i)=>{g.bindTexture(g.TEXTURE_2D,f.t);g.uniform1f(u.E,f.e);g.uniform3fv(u.K,CH[f.k]);g.uniformMatrix3fv(u.H,false,f.H);g.drawArrays(g.TRIANGLES,6+i*6,6)})}}
}
