import os,sys;HERE=os.path.dirname(os.path.abspath(__file__))
import bpy,math,json,random
from mathutils import Vector,Matrix
mode,light,out,W,H,S=sys.argv[1],sys.argv[2],sys.argv[3],*map(int,sys.argv[4:7]);P=mode=='p';random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
def lin(h): return tuple((((c+.055)/1.055)**2.4 if c>.04 else c/12.92) for c in(int(h[i:i+2],16)/255 for i in(0,2,4)))+(1,)
def mat(c=(1,1,1,1),rough=.6,**k):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items(): setattr(n,a,v)
    return n
def L(m,a,b): m.node_tree.links.new(a,b)
def BS(m): return m.node_tree.nodes['Principled BSDF']
def noise(m,scale,detail=8,rough=.55,stretch=(1,1,1),dist=0):
    c=N(m,'ShaderNodeTexCoord');mp=N(m,'ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;L(m,c.outputs['Object'],mp.inputs[0]);t=N(m,'ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=detail;t.inputs['Roughness'].default_value=rough;t.inputs['Distortion'].default_value=dist;L(m,mp.outputs[0],t.inputs['Vector']);return t
def ramp(m,fac,stops):
    r=N(m,'ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(stops): e.new(.5)
    for q,(p,c) in zip(e,stops): q.position=p;q.color=c
    L(m,fac,r.inputs[0]);return r
def bump(m,h,s,d,prev=None):
    b=N(m,'ShaderNodeBump');b.inputs['Strength'].default_value=s;b.inputs['Distance'].default_value=d;L(m,h,b.inputs['Height']);
    if prev: L(m,prev.outputs[0],b.inputs['Normal'])
    L(m,b.outputs[0],BS(m).inputs['Normal']);return b
# --- materials
wall=mat(rough=.93);n1=noise(wall,.55,10,.62,dist=.6);r=ramp(wall,n1.outputs[0],[(.28,lin('2c4349')),(.5,lin('385359')),(.74,lin('4a686c'))]);L(wall,r.outputs[0],BS(wall).inputs['Base Color']);n2=noise(wall,5,12,.7);n3=noise(wall,60,4,.6);b1=bump(wall,n2.outputs[0],.35,.05);bump(wall,n3.outputs[0],.18,.012,b1)
wood=mat(rough=.42,Coat_Weight=.18,Coat_Roughness=.25);g=noise(wood,1.5,12,.6,(.22,3.4,3.4),1.4);r=ramp(wood,g.outputs[0],[(.25,lin('2d180d')),(.45,lin('5b3319')),(.6,lin('7a4a26')),(.8,lin('9a6537'))]);f=noise(wood,14,6,.7,(.05,5,5));mx=N(wood,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=.55;L(wood,r.outputs[0],mx.inputs[6]);L(wood,ramp(wood,f.outputs[0],[(.35,(.35,.3,.27,1)),(.6,(1,1,1,1))]).outputs[0],mx.inputs[7]);L(wood,mx.outputs[2],BS(wood).inputs['Base Color']);bump(wood,f.outputs[0],.12,.01)
name=mat(lin('efe9dc'),.55);q=noise(name,26,6);bump(name,q.outputs[0],.05,.01)
brass=mat(lin('c79a55'),.24,Metallic=1);q=noise(brass,9,6);L(brass,ramp(brass,q.outputs[0],[(.3,(.18,)*3+(1,)),(.75,(.34,)*3+(1,))]).outputs[0],BS(brass).inputs['Roughness'])
cer=mat(lin('d9d0bf'),.62);q=noise(cer,34,8,.7);L(cer,ramp(cer,q.outputs[0],[(.34,lin('8d8069')),(.42,lin('d9d0bf')),(1,lin('e3dbca'))]).outputs[0],BS(cer).inputs['Base Color']);bump(cer,q.outputs[0],.12,.01)
dark=mat((.012,.012,.014,1),.3,Metallic=.85);alu=mat((.6,.61,.63,1),.28,Metallic=1);glass=mat((.002,.002,.002,1),.06,Coat_Weight=1,Coat_Roughness=.02)
paperm=mat(lin('efece4'),.85);edge=mat(lin('e6e0d2'),.9)
def smooth(o): 
    for p in o.data.polygons: p.use_smooth=True
CH={};FACES=('plaque.png','cv.png','paper.png','card.png')
def imgmat(img,em=0,rough=.8,coat=0):
    m=mat((0,0,0,1) if em else (1,1,1,1),rough,Coat_Weight=coat,Coat_Roughness=.03);t=N(m,'ShaderNodeTexImage',interpolation='Cubic');t.image=bpy.data.images.load(HERE+'/'+img)
    if em: L(m,t.outputs[0],BS(m).inputs['Emission Color']);BS(m).inputs['Emission Strength'].default_value=em
    else: # camera sees a white face (the page prints the real text on it); every other ray sees the real print
        lp=N(m,'ShaderNodeLightPath');mx=N(m,'ShaderNodeMix',data_type='RGBA');L(m,lp.outputs['Is Camera Ray'],mx.inputs[0]);L(m,t.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(1,1,1,1) if img in FACES else (1,1,1,1);L(m,mx.outputs[2] if img in FACES else t.outputs[0],BS(m).inputs['Base Color'])
    CH[m.name]={'plaque.png':(1,0,0,1),'cv.png':(1,0,0,1),'jadwal-home-ar.png':(1,0,0,1),'jadwal-results-phone-ar.png':(1,0,0,1),'paper.png':(0,1,0,1),'card.png':(0,1,0,1),'smart-dark-ar.png':(0,0,1,1)}.get(img)
    return m

def box(w,d,h,m,r=.03,seg=5):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(w,d,h);bpy.ops.object.transform_apply(scale=True,location=False,rotation=False)
    if r: b=o.modifiers.new('b','BEVEL');b.width=r;b.segments=seg;smooth(o);o.modifiers.new('n','WEIGHTED_NORMAL')
    o.data.materials.append(m);return o
def slab(w,h,r,d,bev,m,n=16):
    cu=bpy.data.curves.new('s','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';s=cu.splines.new('POLY');p=[]
    for cx,cy,a0 in((w/2-r,h-r,0),(-w/2+r,h-r,90),(-w/2+r,r,180),(w/2-r,r,270)):
        for i in range(n+1): a=math.radians(a0+i*90/n);p.append((cx+r*math.cos(a),cy+r*math.sin(a),0,1))
    s.points.add(len(p)-1)
    for a,b in zip(s.points,p): a.co=b
    s.use_cyclic_u=True;cu.extrude=d/2-bev;cu.bevel_depth=bev;cu.bevel_resolution=5;cu.offset=-bev;o=bpy.data.objects.new('s',cu);o.rotation_euler=(math.pi/2,0,0);o.location=(0,-d/2,0);col.objects.link(o);cu.materials.append(m);return o
def face(w,h,r,m,y,n=16):
    V=[]
    for cx,cz,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1): a=math.radians(a0+i*90/n);V.append((cx+r*math.cos(a),y,cz+r*math.sin(a)))
    me=bpy.data.meshes.new('f');me.from_pydata(V,[],[list(range(len(V)))]);uv=me.uv_layers.new()
    for l in me.loops: v=V[l.vertex_index];uv.data[l.index].uv=(v[0]/w+.5,v[2]/h+.5)
    o=bpy.data.objects.new('f',me);col.objects.link(o);me.materials.append(m);return o
def lathe(prof,m,loc,n=96):
    V=[];F=[]
    for r,z in prof: V+=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for i in range(n)]
    for j in range(len(prof)-1): F+=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for i in range(n)]
    me=bpy.data.meshes.new('l');me.from_pydata(V,[],F);o=bpy.data.objects.new('l',me);col.objects.link(o);me.materials.append(m);smooth(o);s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=2;o.location=loc;return o
from shapely.geometry import Polygon
OL=json.load(open(HERE+'/plaque.json'))
def poly(P,d,bev,m):
    cu=bpy.data.curves.new('p','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';s=cu.splines.new('POLY');s.points.add(len(P)-1)
    for a,b in zip(s.points,P): a.co=(*b,0,1)
    s.use_cyclic_u=True;cu.extrude=d/2-bev;cu.bevel_depth=bev;cu.bevel_resolution=4;o=bpy.data.objects.new('p',cu);o.rotation_euler=(math.pi/2,0,0);col.objects.link(o);cu.materials.append(m);return o
def trophy(key,loc,lean,yaw,k=.00148):
    to=lambda p:((p[0]-727)*k,(1500-p[1])*k);big=[to(p) for p in Polygon(OL).buffer(0).buffer(11).exterior.coords[:-1]]
    gl=mat((.93,1,.98,1),.02,Transmission_Weight=1,IOR=1.49);t=gl.node_tree;out=t.nodes['Material Output'];lp=N(gl,'ShaderNodeLightPath');tr=N(gl,'ShaderNodeBsdfTransparent');mx=N(gl,'ShaderNodeMixShader');L(gl,lp.outputs['Is Shadow Ray'],mx.inputs[0]);L(gl,BS(gl).outputs[0],mx.inputs[1]);L(gl,tr.outputs[0],mx.inputs[2]);L(gl,mx.outputs[0],out.inputs[0])
    a=poly(big,.13,.012,gl);pm=imgmat('plaque.png',0,.16,1);BS(pm).inputs['Specular IOR Level'].default_value=.6;V=[(x,-.0665,z) for x,z in map(to,OL)];me=bpy.data.meshes.new('pr');me.from_pydata(V,[],[list(range(len(V)))]);uv=me.uv_layers.new()
    for l in me.loops: p=OL[l.vertex_index];uv.data[l.index].uv=((p[0]+80)/1600,1-(p[1]+290)/1800)
    f=bpy.data.objects.new('pr',me);col.objects.link(f);me.materials.append(pm)
    blk=mat((.006,.006,.007,1),.07,Coat_Weight=1,Coat_Roughness=.02);bk=box(2.7,.62,.13,blk,.014);bk.location=(0,0,.065);g=group([a,f],(0,0,.125),lean,0);e=group([g,bk],loc,0,yaw)
    f2=bpy.data.meshes.new('q');f2.from_pydata([(0,-.0665,0)]*3,[],[]);o=bpy.data.objects.new('q',f2);col.objects.link(o);o.parent=g;w,h=1600*k,1800*k;o.location=((720-727)*k,0,(1500-610)*k);quad(key,o,w,h);return e
def docs(key,loc,lean,yaw,k=1):
    # one leather folder: same-size sheets squared behind the CV, three index tabs on top
    O=[];w,h=1.98*k,2.8*k;m=.115*k;le=mat(lin('5a2a1e'),.5,Coat_Weight=.15,Coat_Roughness=.35);q=noise(le,85,6,.65);bump(le,q.outputs[0],.22,.008)
    b=slab(w+2*m,h+2*m,.09*k,.05,.016,le);O.append(b)
    st=mat(lin('c9a06a'),.7)
    for sx,sz,lx,lz in((0,h+1.42*m,w+1.0*m,.007),(0,.58*m,w+1.0*m,.007),(-(w/2+.5*m),m+h/2,.007,h+.84*m),((w/2+.5*m),m+h/2,.007,h+.84*m)):
        s=box(lx,.006,lz,st,.002);s.location=(sx,-.052,sz);O.append(s)
    for i,(hx,x) in enumerate([('2b8da8',-.56),('c98a2b',.02),('1f5a45',.60)]):
        t=slab(.5*k,.34*k,.05*k,.009,.003,mat(lin(hx),.6));t.location=(x*k,-.056-.012*i,h+m-.16*k);O.append(t)
        s=slab(w,h,.01,.008,.002,paperm,3);s.location=(0,-.062-.012*i,m);O.append(s)
    s=slab(w,h,.01,.008,.002,paperm,3);s.location=(0,-.098,m);O.append(s)
    f=face(w-.004,h-.004,.01,imgmat('cv.png'),-.1075,3);f.location.z=m+h/2;O.append(f);quad(key,f,w,h);return group(O,loc,lean,yaw)
Q={} # flat faces for the page to overlay
def group(objs,loc,lean=0,yaw=0):
    e=bpy.data.objects.new('e',None);col.objects.link(e)
    for o in objs: o.parent=e
    e.location=loc;e.rotation_euler=(-math.radians(lean),0,math.radians(yaw));return e
def quad(key,f,w,h): Q[key]=(f,w,h)
def phone(key,img,loc,lean,yaw,k=1.28):
    w,h=.73*k,1.55*k;b=slab(w,h,.12*k,.08*k,.017*k,dark);g=face(w-.022*k,h-.022*k,.11*k,glass,-.0805*k);g.location.z=h/2;sw=w-.06*k;f=face(sw,sw*1342/620,.085*k,imgmat(img,1,.1,1),-.0812*k);f.location.z=h/2;quad(key,f,sw,sw*1342/620)
    bt=box(.012*k,.022*k,.2*k,dark,.004);bt.location=(w/2+.004*k,-.04*k,h*.68);return group([b,g,f,bt],loc,lean,yaw)
def tablet(key,img,loc,lean,yaw):
    w,h=2.95,1.93;b=slab(w,h,.12,.062,.018,alu);g=face(w-.03,h-.03,.105,glass,-.0625);g.location.z=h/2;sw=w-.17;f=face(sw,sw*938/1500,.05,imgmat(img,1,.1,1),-.0632);f.location.z=h/2;quad(key,f,sw,sw*938/1500);return group([b,g,f],loc,lean,yaw)
def laptop(key,img,loc,yaw,k=1):
    w,dp,h=3.05*k,1.86*k,1.95*k;O=[];al=mat((.52,.53,.55,1),.32,Metallic=1);kc=mat((.012,.012,.014,1),.55);we=mat((.02,.02,.022,1),.6)
    def flat(a,b,rr,t,bev,m,x,y,z): o=slab(a,b,rr,t,bev,m,10);o.rotation_euler=(0,0,0);o.location=(x,y-b/2,z);O.append(o);return o
    flat(w,dp,.13*k,.075*k,.02*k,al,0,-dp/2,.0375*k+.012);flat(w*.9,.86*k,.05*k,.004,.001,we,0,-.62*k,.0755*k+.012);flat(1.12*k,.68*k,.05*k,.003,.001,mat((.45,.46,.48,1),.25,Metallic=1),0,-1.5*k,.0755*k+.012)
    rows=[(14,.10),(14,.135),(14,.135),(13,.135),(12,.135),(9,.135)];y=-.245*k
    for n,(q,hh) in enumerate(rows):
        gw=w*.88;kw=gw/q
        for i in range(q):
            ww=kw-.018*k;x=-gw/2+kw*(i+.5)
            if n==5 and i in(3,5): continue
            if n==5 and i==4: ww=kw*3-.018*k
            o=box(ww,hh*k-.018*k,.012*k,kc,.004*k,2);o.location=(x,y-hh*k/2,.081*k+.012);O.append(o)
        y-=hh*k+.004*k
    hg=box(w*.72,.05*k,.05*k,mat((.03,.03,.033,1),.4),.02*k);hg.location=(0,-.015*k,.085*k+.012);O.append(hg)
    b=slab(w,h,.13*k,.045*k,.012*k,al);g=face(w-.03*k,h-.03*k,.115*k,glass,-.0458*k);g.location.z=h/2;sw=w-.14*k;sh=sw*938/1500;f=face(sw,sh,.05*k,imgmat(img,1,.1,1),-.0466*k);f.location.z=h/2+.012*k;quad(key,f,sw,sh)
    lid=group([b,g,f],(0,0,.085*k+.012),14,0);return group([*O,lid],loc,0,yaw)
def sheets(key,loc,lean,yaw):
    w,h=1.98,2.8;O=[]
    for i in range(5):
        o=slab(w,h,.004,.008,.0015,paperm,2);o.location=(random.uniform(-.022,.022),-.004-.0105*(4-i),0);o.rotation_euler=(math.pi/2,random.uniform(-.008,.008),0) if i<4 else (math.pi/2,0,0);O.append(o)
    O[-1].location=(0,-.05,0);f=face(w-.002,h-.002,.004,imgmat('paper.png'),-.0555,2);f.location.z=h/2;quad(key,f,w,h);clip=box(.24,.11,.13,mat((.015,.015,.015,1),.3),.012);clip.location=(0,-.028,h-.02);return group([*O,f,clip],loc,lean,yaw)
def card(key,loc,yaw):
    w,h=1.32,.83;b=slab(w,h,.055,.026,.006,mat(lin('22313a'),.42));b.location.z=.09;f=face(w-.012,h-.012,.05,imgmat('card.png',0,.42),-.0265);f.location.z=h/2+.09;quad(key,f,w-.012,h-.012);o=box(1.05,.36,.17,wood,.03);o.location=(0,-.02,.085);return group([b,f,o],loc,9,yaw)
def vase(loc,k=1):
    v=lathe([(0,0),(.3*k,0),(.36*k,.03*k),(.5*k,.35*k),(.52*k,.62*k),(.4*k,.95*k),(.2*k,1.16*k),(.155*k,1.3*k),(.19*k,1.42*k),(.165*k,1.42*k),(.13*k,1.3*k),(.13*k,1.1*k)],cer,loc);stem=mat(lin('6b5136'),.8);leaf=mat(lin('b98f55'),.75,Subsurface_Weight=.1);lv=N(leaf,'ShaderNodeObjectInfo');L(leaf,ramp(leaf,lv.outputs['Random'],[(0,lin('8b6a3c')),(1,lin('cfa869'))]).outputs[0],BS(leaf).inputs['Base Color'])
    me=bpy.data.meshes.new('lf');vs=[];fs=[]
    for i in range(9):
        t=i/8;wd=.075*math.sin(math.pi*min(1,t*1.02))**.8*(1-t*.25);vs+=[(-wd,.02*math.sin(t*3),t*.4),(0,-.015,t*.4),(wd,.02*math.sin(t*3),t*.4)]
    for i in range(8): fs+=[(i*3,i*3+1,i*3+4,i*3+3),(i*3+1,i*3+2,i*3+5,i*3+4)]
    me.from_pydata(vs,[],fs);me.materials.append(leaf)
    for p in me.polygons: p.use_smooth=True
    for j in range(6):
        a=random.uniform(-.55,.55)+(j-2.5)*.17;dy=random.uniform(-.22,.1);ln=random.uniform(1.5,2.35)*k;cu=bpy.data.curves.new('st','CURVE');cu.dimensions='3D';cu.bevel_depth=.013;s=cu.splines.new('NURBS');pts=[]
        for i in range(8): t=i/7;pts.append(Vector((a*t**1.6*ln*.75,dy*t*ln*.5,1.15*k+t*ln*(1-.14*abs(a)*t))))
        s.points.add(7)
        for q,p in zip(s.points,pts): q.co=(*p,1)
        s.use_endpoint_u=True;o=bpy.data.objects.new('st',cu);o.location=loc;col.objects.link(o);cu.materials.append(stem)
        for i in range(15):
            t=.28+.72*i/14;x=t*7;i0=min(6,int(x));p=pts[i0].lerp(pts[i0+1],x-i0);o=bpy.data.objects.new('lf',me);o.location=Vector(loc)+p;sd=1 if i%2 else -1;o.rotation_euler=(random.uniform(-.5,.3),sd*random.uniform(.55,1.15)+a*.5,random.uniform(-.7,.7));z=random.uniform(.65,1.05)*(1.15-.5*t);o.scale=(z,z,z);col.objects.link(o)
def books(loc,cols,yaw=0):
    z=0
    for i,(c,w,d,h) in enumerate(cols):
        cv=mat(lin(c),.75);q=noise(cv,120,3);bump(cv,q.outputs[0],.12,.004);A=[]
        for zz in(0,h-.03): o=box(w,d,.03,cv,.008);o.location=(0,0,zz+.015);A.append(o)
        o=box(.035,d,h,cv,.012);o.location=(-w/2+.012,0,h/2);A.append(o);o=box(w-.07,d-.07,h-.055,edge,.004);o.location=(.0,0,h/2);A.append(o);y=random.uniform(-7,7)+yaw;group(A,(loc[0]+random.uniform(-.05,.05),loc[1],loc[2]+z),0,y);z+=h
    return z
LP=[]
def lamp(loc,k=1):
    lathe([(0,0),(.46*k,0),(.48*k,.03*k),(.46*k,.07*k),(.1*k,.1*k),(.052*k,.16*k),(.05*k,1.5*k),(.05*k,1.62*k)],brass,loc)
    sh=lathe([(.03*k,2.13*k),(.3*k,2.08*k),(.58*k,1.9*k),(.74*k,1.6*k),(.78*k,1.36*k),(.765*k,1.36*k),(.725*k,1.58*k),(.565*k,1.875*k),(.3*k,2.05*k),(.03*k,2.1*k)],brass,loc)
    b=bpy.data.lights.new('bulb','POINT');b.energy=900*k*k if light=='lamp' else 0;b.shadow_soft_size=.13*k;b.color=(1,.52,.26);o=bpy.data.objects.new('b',b);o.location=Vector(loc)+Vector((0,0,1.55*k));col.objects.link(o);LP.append((Vector(loc)+Vector((0,-.6*k,1.75*k)),k))
def shelf(w,d,z,x=0):
    o=box(w,d,.3,wood,.035);o.location=(x,-d/2,z-.15);return o
NM=json.load(open(HERE+'/names_en.json'))
def word(k,s,cx,z0):
    w,y0,y1,ps=NM[k];cu=bpy.data.curves.new('n','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH'
    for e,ii in ps:
        for r in[e,*ii]:
            sp=cu.splines.new('POLY');sp.points.add(len(r)-1);sp.use_cyclic_u=True
            for p,q in zip(sp.points,r): p.co=(q[0]*s,q[1]*s,0,1)
    cu.extrude=.055;cu.bevel_depth=.01;cu.bevel_resolution=4;cu.offset=-.006;o=bpy.data.objects.new('n',cu);o.rotation_euler=(math.pi/2,0,0);o.location=(cx,-.2,z0);col.objects.link(o);cu.materials.append(name)
    if light=='lamp':
        c2=cu.copy();c2.extrude=.006;c2.bevel_depth=0;c2.offset=-.012;c2.materials.clear();c2.materials.append(mat((0,0,0,1),1,Emission_Color=(1,.36,.2,1),Emission_Strength=16));h=bpy.data.objects.new('h',c2);h.rotation_euler=o.rotation_euler;h.location=(cx,-.115,z0);col.objects.link(h)
box(70,.4,70,wall,0).location=(0,.2,0)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);col.objects.link(co);sc.camera=co;cam.sensor_fit='HORIZONTAL'
if P:
    D=2.5
    for z in(0,2.75,6.1): shelf(6.6,D,z)
    laptop('jadwal','jadwal-home-ar.png',(1.12,-.7,0),-5,.98);phone('smart','smart-dark-ar.png',(-1.12,-.62,0),10,5,1.32);card('lamsa',(-2.2,-1.25,0),8)
    docs('docs',(-1.62,-.5,2.75),9,4,.95);vase((.38,-.75,2.75),.6);lamp((1.98,-.85,2.75),1.04)
    sheets('paper',(-1.75,-.5,6.1),9,5);trophy('award',(.62,-1.12,6.1),4,-3,.00152)
    word('a',.00118,.1,10.95);word('b',.00118,.1,9.78);cen=Vector((0,0,5.25));vw=6.25;dist=26;up=2.6
else:
    shelf(16.3,2.6,0);vase((-7.05,-.62,0),1.05);docs('docs',(-4.8,-.5,0),9,7,.97);sheets('paper',(-2.35,-.5,0),9,4);trophy('award',(-.62,-1.1,0),4,3)
    z=books((1.55,-.95,0),[('8c3b26',1.55,1.15,.2),('d8c9a8',1.4,1.05,.15)],4);card('lamsa',(1.55,-1.07,z),2)
    phone('smart','smart-dark-ar.png',(2.88,-.5,0),10,-3);laptop('jadwal','jadwal-home-ar.png',(4.92,-.7,0),-4,.99);lamp((7.1,-.9,0),1.02)
    word('full',9.6/5714,.15,4.32);cen=Vector((0,0,2.95));vw=15.9;dist=26;up=3.0
EX=int(os.environ.get('EXT','0'))  # extra wall rows above the frame, rendered alone
sc.render.resolution_x=W;sc.render.resolution_y=H+EX
BB=(0,1,0,.30) if P else (.16,.87,.11,.475)
if EX: cam.shift_y=EX/2/W
sc.render.use_border=True;sc.render.use_crop_to_border=False;sc.render.border_min_x,sc.render.border_max_x=BB[:2];sc.render.border_min_y=1-BB[3];sc.render.border_max_y=1-BB[2]
cam.lens=36*dist/vw;co.location=(cen.x,-dist,cen.z+up);co.rotation_euler=(cen-co.location).to_track_quat('-Z','Y').to_euler()
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[0].default_value=(.62,.78,1,1);bg.inputs[1].default_value=0
def area(loc,to,sx,sy,e,c):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();col.objects.link(o)
if light=='sky': bg.inputs[1].default_value=.16;area((-11,-9,9 if P else 7),(0,0,3),7,9,1500,(.78,.88,1));area((9,-14,3),(0,0,3),6,8,260,(1,.93,.85));bpy.context.view_layer.update();[setattr(o,'visible_glossy',False) for o in col.objects if o.type=='LIGHT' and o.location.x>8]
if light=='lamp':
    tx,tz=(.62,6.1) if P else (-.62,0)
    s=bpy.data.lights.new('s','SPOT');s.energy=520;s.spot_size=.62;s.spot_blend=1;s.shadow_soft_size=.25;s.color=(1,.72,.46);o=bpy.data.objects.new('s',s);o.location=(tx-1.6,-4.6,tz+6.4);o.rotation_euler=(Vector((tx,-1.1,tz+1.1))-o.location).to_track_quat('-Z','Y').to_euler();col.objects.link(o)
    area((3,-9,10 if P else 7),(0,0,3 if P else 1),4,3,150,(1,.6,.36))
    if P: area((0,-1.7,2.5),(0,-.6,0),5.6,.1,70,(1,.6,.36))
if light=='sun':
    d=Vector((.92,1.0,-.80)).normalized();s=bpy.data.lights.new('s','SUN');s.energy=5;s.angle=.028;s.color=(1,.86,.67);o=bpy.data.objects.new('s',s);o.rotation_euler=d.to_track_quat('-Z','Y').to_euler();col.objects.link(o)
# geometry of every clickable face, in image space (0..1, y down)
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update();J={}
def pt(v): a=wc(sc,co,v);return[round(a.x,5),round(1-a.y,5)]
for k,(f,w,h) in Q.items(): J[k]=[pt(f.matrix_world@Vector((x*w/2,f.data.vertices[0].co.y,y*h/2))) for x,y in((-1,1),(1,1),(1,-1),(-1,-1))]
J['lamp']=[*pt(LP[0][0]),LP[0][1]];json.dump(J,open(out+'.json','w'))
sc.render.engine='CYCLES';sc.cycles.samples=S;sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.012;sc.cycles.use_denoising=True;sc.cycles.max_bounces=7;sc.cycles.sample_clamp_indirect=6
if light=='depth':
    m=bpy.data.materials.new('d');m.use_nodes=True;t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial');e=t.nodes.new('ShaderNodeEmission');cd=t.nodes.new('ShaderNodeCameraData');t.links.new(cd.outputs['View Z Depth'],e.inputs['Strength']);t.links.new(e.outputs[0],o.inputs[0]);bpy.context.view_layer.material_override=m;sc.cycles.use_denoising=False;sc.cycles.max_bounces=0;sc.cycles.sample_clamp_direct=0
sc.render.threads_mode='AUTO';sc.render.image_settings.file_format='OPEN_EXR';sc.render.image_settings.color_depth='16';sc.render.filepath=out+'.exr'
if light=='mask':
    sc.cycles.use_denoising=False;sc.cycles.max_bounces=0
    for m in bpy.data.materials:
        t=m.node_tree;o=t.nodes['Material Output'];e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=CH.get(m.name) or (0,0,0,1);t.links.new(e.outputs[0],o.inputs[0])
if light!='sky' or 1:
    for m in bpy.data.materials:
        for n in m.node_tree.nodes:
            if n.type=='BSDF_PRINCIPLED' and n.inputs['Emission Strength'].default_value>0 and n.inputs['Emission Color'].is_linked and light!='depth': n.inputs['Emission Strength'].default_value=1 if light=='scr' else 0
bpy.ops.render.render(write_still=True)
