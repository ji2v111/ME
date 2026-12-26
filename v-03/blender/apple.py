import os,sys;HERE=os.path.dirname(os.path.abspath(__file__))
import bpy,math,random
from mathutils import Vector,noise as nz
yaw,out,R,S=float(sys.argv[1]),sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);random.seed(2)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
def lin(h): return tuple((((c+.055)/1.055)**2.4 if c>.04 else c/12.92) for c in(int(h[i:i+2],16)/255 for i in(0,2,4)))+(1,)
# body: apple profile, five soft lobes at the bottom
V=[];F=[];n,mm=192,120
for j in range(mm+1):
    t=math.pi*j/mm;r=math.sin(t)*(1+.16*math.cos(t)+.03*math.cos(2*t));z=math.cos(t)*.93-.40*math.exp(-(t/.27)**2)-.10*math.exp(-(t/.6)**2)+.24*math.exp(-((math.pi-t)/.36)**2)
    for i in range(n):
        a=2*math.pi*i/n;lobe=1+.030*math.cos(5*a+.4)*max(0,-math.cos(t))**1.4+.012*math.cos(5*a)*max(0,math.cos(t))**2+.018*math.cos(a-1)
        V.append((r*lobe*math.cos(a),r*lobe*math.sin(a),z+.02*math.cos(a+.7)*r))
for j in range(mm): F+=[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for i in range(n)]
me=bpy.data.meshes.new('a');me.from_pydata(V,[],F);o=bpy.data.objects.new('a',me);col.objects.link(o)
for p in me.polygons:p.use_smooth=True
m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];me.materials.append(m)
N=lambda k,**kw:[t.nodes.new(k),][0];L=t.links.new
g=N('ShaderNodeTexCoord');sep=N('ShaderNodeSeparateXYZ');L(g.outputs['Object'],sep.inputs[0])
at=N('ShaderNodeMath');at.operation='ARCTAN2';L(sep.outputs[1],at.inputs[0]);L(sep.outputs[0],at.inputs[1])
cs=N('ShaderNodeMath');cs.operation='COSINE';sn=N('ShaderNodeMath');sn.operation='SINE';L(at.outputs[0],cs.inputs[0]);L(at.outputs[0],sn.inputs[0])
zz=N('ShaderNodeMath');zz.operation='MULTIPLY';zz.inputs[1].default_value=.13;L(sep.outputs[2],zz.inputs[0]);cb=N('ShaderNodeCombineXYZ');L(cs.outputs[0],cb.inputs[0]);L(sn.outputs[0],cb.inputs[1]);L(zz.outputs[0],cb.inputs[2])
def tex(v,s,d,r): x=N('ShaderNodeTexNoise');x.inputs['Scale'].default_value=s;x.inputs['Detail'].default_value=d;x.inputs['Roughness'].default_value=r;L(v,x.inputs['Vector']);return x.outputs[0]
def ramp(f,st):
    r=N('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st): e.new(.5)
    for q,(p,c) in zip(e,st): q.position=p;q.color=c
    L(f,r.inputs[0]);return r.outputs[0]
def mix(f,a,bb):
    x=N('ShaderNodeMix');x.data_type='RGBA'
    for s,v in((0,f),(6,a),(7,bb)):
        if isinstance(v,(tuple,float)): x.inputs[s].default_value=v
        else: L(v,x.inputs[s])
    return x.outputs[2]
fine=tex(cb.outputs[0],11,8,.72);blot=tex(g.outputs['Object'],1.1,4,.5)
red=ramp(fine,[(.30,lin('6d0d12')),(.5,lin('b0181c')),(.70,lin('d8452c')),(.86,lin('eba04a'))])
yel=ramp(fine,[(.3,lin('c9973a')),(.7,lin('e6cf6a'))])
side=N('ShaderNodeVectorMath');side.operation='DOT_PRODUCT';side.inputs[1].default_value=(.75,.45,.35);L(g.outputs['Object'],side.inputs[0])
ad=N('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.55;L(side.outputs['Value'],ad.inputs[0]);L(blot,ad.inputs[2])
c1=mix(ramp(ad.outputs[0],[(.74,(0,0,0,1)),(1,(.85,.85,.85,1))]),red,yel)
# greenish-yellow at stem and calyx
rad=N('ShaderNodeVectorMath');rad.operation='LENGTH';sx=N('ShaderNodeCombineXYZ');L(sep.outputs[0],sx.inputs[0]);L(sep.outputs[1],sx.inputs[1]);L(sx.outputs[0],rad.inputs[0])
c2=mix(ramp(rad.outputs['Value'],[(.10,(1,1,1,1)),(.42,(0,0,0,1))]),c1,lin('a99a3c'))
vo=N('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=11;L(g.outputs['Object'],vo.inputs['Vector']);c3=mix(ramp(vo.outputs['Distance'],[(.035,(.75,.75,.75,1)),(.075,(0,0,0,1))]),c2,lin('eac98a'));L(c3,b.inputs['Base Color'])
b.inputs['Roughness'].default_value=.33;b.inputs['Coat Weight'].default_value=.4;b.inputs['Coat Roughness'].default_value=.12;b.inputs['Subsurface Weight'].default_value=.08;b.inputs['Subsurface Radius'].default_value=(.3,.08,.04)
bu=N('ShaderNodeBump');bu.inputs['Strength'].default_value=.05;bu.inputs['Distance'].default_value=.02;L(tex(g.outputs['Object'],26,6,.7),bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal'])
cu=bpy.data.curves.new('s','CURVE');cu.dimensions='3D';cu.bevel_depth=.036;cu.bevel_resolution=8;cu.use_fill_caps=True;s=cu.splines.new('NURBS');P=[(0,0,.36,1),(.01,.0,.55,.8),(.05,.02,.8,.75),(.13,.03,1.0,.95),(.17,.035,1.08,1.4)];s.points.add(4)
for q,p in zip(s.points,P): q.co=(*p[:3],1);q.radius=p[3]
s.use_endpoint_u=True;so=bpy.data.objects.new('s',cu);col.objects.link(so);sm=bpy.data.materials.new('s');sm.use_nodes=True;q=sm.node_tree.nodes['Principled BSDF'];q.inputs['Base Color'].default_value=lin('4b321d');q.inputs['Roughness'].default_value=.8;cu.materials.append(sm)
e=bpy.data.objects.new('e',None);col.objects.link(e);o.parent=e;so.parent=e;e.rotation_euler=(math.radians(9),math.radians(-6),math.radians(yaw))
cam=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cam);col.objects.link(c);sc.camera=c;c.location=(0,-9.1,1.05);c.rotation_euler=(Vector((0,0,.08))-c.location).to_track_quat('-Z','Y').to_euler();cam.lens=36*9.15/2.5
def area(loc,s1,s2,en,cl):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=s1;l.size_y=s2;l.energy=en;l.color=cl;k=bpy.data.objects.new('a',l);k.location=loc;k.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();col.objects.link(k)
area((-4,-4.5,5),2.6,3.6,560,(1,.96,.9));area((5,-1,2.5),1.2,4,240,(1,.9,.78));area((0,5,2.5),4,2,60,(.9,.95,1))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.97,.92,1);w.node_tree.nodes['Background'].inputs[1].default_value=.32
sc.render.film_transparent=True;sc.render.engine='CYCLES';sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.render.resolution_x=sc.render.resolution_y=R;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=out;bpy.ops.render.render(write_still=True)
