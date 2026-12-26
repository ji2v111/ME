import bpy,sys,math,json
from mathutils import Vector
mode,out,W,H,S=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:6]);col=sys.argv[6];T=float(sys.argv[7]);frames=int(sys.argv[8]) if len(sys.argv)>8 else 0;first=int(sys.argv[9]) if len(sys.argv)>9 else 0;step=int(sys.argv[10]) if len(sys.argv)>10 else 1
P=mode=='p'
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def lin(h): 
    r=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(((c+.055)/1.055)**2.4 if c>.04 else c/12.92 for c in r)+(1,)
def mat(c,rough=.6,img=None,em=0,bump=0,**k):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    if img:
        t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img)
        
        if not em: n.links.new(t.outputs[0],b.inputs['Base Color'])
        else: n.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=em
    if bump:
        x=n.nodes.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=9;x.inputs['Detail'].default_value=9;q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.02;c2=n.nodes.new('ShaderNodeTexCoord');n.links.new(c2.outputs['Object'],x.inputs['Vector']);n.links.new(x.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
def add(o,m): sc.collection.objects.link(o) if o.name not in sc.collection.objects else 0; o.data.materials.append(m); return o
def box(w,d,h,m,r=.02,seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(w,d,h);bpy.ops.object.transform_apply(scale=True,location=False,rotation=False)
    if r: b=o.modifiers.new('b','BEVEL');b.width=r;b.segments=seg;bpy.ops.object.shade_smooth_by_angle() if hasattr(bpy.ops.object,'shade_smooth_by_angle') else 0
    o.data.materials.append(m);return o
def slab(w,h,r,d,bev,m): # rounded rect in xz, centre bottom at 0, front at y=-d
    cu=bpy.data.curves.new('s','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';s=cu.splines.new('POLY');pts=[]
    for cx,cy,a0 in((w/2-r,h-r,0),(-w/2+r,h-r,90),(-w/2+r,r,180),(w/2-r,r,270)):
        for i in range(13): a=math.radians(a0+i*7.5);pts.append((cx+r*math.cos(a),cy+r*math.sin(a),0,1))
    s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=q
    s.use_cyclic_u=True;cu.extrude=d/2-bev;cu.bevel_depth=bev;cu.bevel_resolution=4;cu.offset=-bev
    o=bpy.data.objects.new('s',cu);o.rotation_euler=(math.pi/2,0,0);o.location=(0,-d/2,0);return add(o,m)
def face(w,h,r,m,y): # uv mapped rounded rect
    V=[];
    for cx,cz,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(13): a=math.radians(a0+i*7.5);V.append((cx+r*math.cos(a),y,cz+r*math.sin(a)))
    me=bpy.data.meshes.new('f');me.from_pydata(V,[],[list(range(len(V)))[::1]]);uv=me.uv_layers.new()
    for l in me.loops: v=V[l.vertex_index];uv.data[l.index].uv=(v[0]/w+.5,v[2]/h+.5)
    o=bpy.data.objects.new('f',me);return add(o,m)
GR=[]
def group(objs,loc,lean=0,yaw=0):
    GR.append(objs)
    e=bpy.data.objects.new('e',None);sc.collection.objects.link(e)
    for o in objs: o.parent=e
    e.location=loc;e.rotation_euler=(-math.radians(lean),0,math.radians(yaw));return e
c=lin(col);wall=mat(c,.82,bump=.25);same=mat(c,.55);
box(60,.2,40,wall,0).location=(0,.1,6);sw=7.6 if not P else 4.5;box(sw,1.25,.16,same,.03).location=(0,-.625,-.08)
N=json.load(open('names.json'));ink=mat(lin('f6f6f3'),.5)
def word(k,width,z0,scale=None):
    w,y0,y1,ps=N[k];s=scale or width/w;cu=bpy.data.curves.new('n','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH'
    for e,ii in ps:
        for r in[e,*ii]:
            sp=cu.splines.new('POLY');sp.points.add(len(r)-1);sp.use_cyclic_u=True
            for p,q in zip(sp.points,r): p.co=(q[0]*s,q[1]*s,0,1)
    cu.extrude=.1;cu.bevel_depth=.008;cu.bevel_resolution=3;cu.offset=-.006
    o=bpy.data.objects.new('n',cu);o.rotation_euler=(math.pi/2,0,0);o.location=(0,-.16,z0-y0*s);add(o,ink);return s,(y1-y0)*s
if P: s,h=word('b',0,2.35,scale=3.7/N['a'][0]);word('a',3.7,2.35+h+.12)
else: word('full',6.7,2.28)
def phone(img,loc,lean,yaw,k=1):
    w,h=.76*k,1.6*k;al=mat((.02,.02,.022,1),.28,Metallic=.9);b=slab(w,h,.115*k,.085*k,.018,al);f=face(w-.05*k,h-.05*k,.095*k,mat((0,0,0,1),.12,img=img,em=1.3,Coat_Weight=1),-.0865*k);f.location=(0,0,h/2);return group([b,f],loc,lean,yaw)
def tablet(img,loc,lean,yaw):
    w,h=2.36,1.5;b=slab(w,h,.09,.07,.016,mat((.55,.56,.58,1),.3,Metallic=1));g=face(w-.03,h-.03,.08,mat((.004,.004,.004,1),.1),-.0705);g.location=(0,0,h/2);f=face(w-.15,(w-.15)*938/1500,.03,mat((0,0,0,1),.12,img=img,em=1.3,Coat_Weight=1),-.0715);f.location=(0,0,h/2);return group([b,g,f],loc,lean,yaw)
def sheet(img,loc,lean,yaw):
    w,h=1.05,1.485;b=slab(w,h,.012,.035,.004,mat((.9,.9,.89,1),.8));f=face(w-.01,h-.01,.01,mat((1,1,1,1),.75,img=img),-.0355);f.location=(0,0,h/2);return group([b,f],loc,lean,yaw)
def card(loc,yaw):
    w,h=.86,.55;b=slab(w,h,.045,.03,.006,mat(lin('14463a'),.4));b.location.z=.05;f=face(w-.012,h-.012,.04,mat((1,1,1,1),.35,img='tex_k.png'),-.0305);f.location=(0,0,h/2+.05);o=box(.62,.2,.1,mat((.8,.8,.8,1),.25,Metallic=1),.015);o.location=(0,-.02,.05);return group([b,f,o],loc,8,yaw)
if P:
    phone('jadwal-results-phone-ar.png',(1.3,-.36,0),11,-4,1.05);phone('smart-dark-ar.png',(.22,-.36,0),11,5,1.05);sheet('tex_p.png',(-1.2,-.3,0),10,3);card((-.72,-.86,0),10)
else:
    tablet('jadwal-home-ar.png',(2.05,-.3,0),10,-3);phone('jadwal-results-phone-ar.png',(.62,-.42,0),11,-7);phone('smart-dark-ar.png',(-.62,-.36,0),11,5);sheet('tex_p.png',(-2.55,-.3,0),10,4);card((-1.72,-.82,0),12)
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[0].default_value=(.75,.85,1,1);bg.inputs[1].default_value=.55
su=bpy.data.lights.new('s','SUN');su.energy=4.2;su.angle=.02;su.color=(1,.93,.82);so=bpy.data.objects.new('s',su);sc.collection.objects.link(so)
# window gobo, travels with the sun
gm=mat((0,0,0,1),1);G=bpy.data.objects.new('g',None);sc.collection.objects.link(G)
bars=[(0,9.6,30,8),(0,-9.6,30,8),(-11.5,0,8,30),(11.5,0,8,30),(-2.55,0,.42,14),(2.55,0,.42,14),(0,1.5,18,.42)]
for x,y,w,h in bars:
    o=box(w,h,.05,gm,0);o.parent=G;o.location=(x,y,0);o.visible_camera=False;o.visible_glossy=False;o.visible_diffuse=False
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.lens=106 if P else 57;cam.sensor_fit='HORIZONTAL'
cen=Vector((0,-.2,1.55 if P else 1.72))
def pose(t): # t -1..1
    d=Vector((-.62-.42*t,.62-.0*t,-.62)).normalized();d=Vector((.55*t+.42,1,-.62)).normalized();so.rotation_euler=d.to_track_quat('-Z','Y').to_euler();G.location=cen-d*16;G.rotation_euler=so.rotation_euler
    co.location=(1.25*t,-14.6 if not P else -14.4,2.7);co.rotation_euler=(cen-co.location).to_track_quat('-Z','Y').to_euler()
sc.render.engine='CYCLES';sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.render.use_persistent_data=True;sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
if not frames: pose(T);sc.render.filepath=out;bpy.ops.render.render(write_still=True)
else:
    from bpy_extras.object_utils import world_to_camera_view as wc
    B=[]
    for i in range(frames):
        pose(-1+2*i/(frames-1));bpy.context.view_layer.update();r=[]
        for g in GR:
            q=[wc(sc,co,o.matrix_world@Vector(v)) for o in g for v in o.bound_box];x=[a.x for a in q];y=[1-a.y for a in q];r.append([round(v,4) for v in(min(x),min(y),max(x),max(y))])
        B.append(r)
    json.dump(B,open(out+'.json','w'))
    for i in range(first,frames,step): pose(-1+2*i/(frames-1));sc.render.filepath=f'{out}/{i:03d}.png';bpy.ops.render.render(write_still=True)
