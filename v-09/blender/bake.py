# bake.py out_dir : wall, wood and apple textures for the live 3D scenes
import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));OUT=sys.argv[1]
src=open(HERE+'/room_en.py').read().split('\n')
a=next(i for i,l in enumerate(src) if l.startswith('bpy.ops.wm.read'));b=next(i for i,l in enumerate(src) if l.startswith('def smooth'))
import bpy,math,random
from mathutils import Vector
light='sky';exec('\n'.join(src[a:b]))
def shot(name,w,h,rx,ry,samples,albedo):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=w;o=bpy.data.objects.new('c',c);col.objects.link(o);o.location=(0,-6,0);o.rotation_euler=(math.pi/2,0,0);sc.camera=o
    sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=not albedo;sc.render.resolution_x=rx;sc.render.resolution_y=ry;sc.view_settings.view_transform='Standard';sc.render.image_settings.file_format='PNG';sc.render.filepath=f'{OUT}/{name}.png';bpy.ops.render.render(write_still=True)
def plane(w,h,m):
    me=bpy.data.meshes.new('p');me.from_pydata([(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);col.objects.link(o);me.materials.append(m);return o
def emit(m):
    t=m.node_tree;e=t.nodes.new('ShaderNodeEmission');s=BS(m).inputs['Base Color'];L(m,s.links[0].from_socket,e.inputs[0]);L(m,e.outputs[0],t.nodes['Material Output'].inputs[0])
# wall with raking light so the plaster relief shows
p=plane(14,14,wall);wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);wd.node_tree.nodes['Background'].inputs[1].default_value=.9
l=bpy.data.lights.new('s','SUN');l.energy=2.6;l.angle=.2;lo=bpy.data.objects.new('s',l);lo.rotation_euler=Vector((.8,.62,-.55)).to_track_quat('-Z','Y').to_euler();col.objects.link(lo)
shot('wall',12,12,2600,2600,20,False);bpy.data.objects.remove(p)
emit(wood);p=plane(9,3,wood);shot('wood',8,2.9,3400,1232,8,True);bpy.data.objects.remove(p)
# apple: same profile and skin as apple.py, colour baked to a flat map
s=open(HERE+'/apple.py').read().split('\n');i=next(k for k,x in enumerate(s) if x.startswith('# body'));j=next(k for k,x in enumerate(s) if x.startswith("b.inputs['Roughness']"))
exec('\n'.join(s[i:j]))
uv=me.uv_layers.new()
for f,q in enumerate(me.polygons):
    jj,ii=divmod(f,n)
    for li,(x,y) in zip(q.loop_indices,((ii,jj),(ii,jj+1),(ii+1,jj+1),(ii+1,jj))): uv.data[li].uv=(x/n,1-y/mm)
im=bpy.data.images.new('b',1024,512);tn=t.nodes.new('ShaderNodeTexImage');tn.image=im;t.nodes.active=tn
bpy.context.view_layer.objects.active=o;o.select_set(True);sc.cycles.samples=16;sc.render.bake.use_pass_direct=False;sc.render.bake.use_pass_indirect=False;sc.render.bake.margin=4
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR'});im.filepath_raw=OUT+'/apple.png';im.file_format='PNG';im.save()
