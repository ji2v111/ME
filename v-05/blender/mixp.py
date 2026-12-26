import bpy,sys,numpy as np
from PIL import Image
def load(f):
    i=bpy.data.images.load(f);i.colorspace_settings.name='Non-Color' if 0 else i.colorspace_settings.name;w,h=i.size;a=np.empty(w*h*4,np.float32);i.pixels.foreach_get(a);return a.reshape(h,w,4)[::-1,:,:3]
def tm(x): # filmic curve shared with the page shader
    x=np.maximum(0,x);a,b,c,d,e=2.51,.03,2.43,.59,.14;y=np.clip((x*(a*x+b))/(x*(c*x+d)+e),0,1);return np.where(y<=.0031308,y*12.92,1.055*np.maximum(y,1e-6)**(1/2.4)-.055)
if __name__=='__main__':
    p,o=sys.argv[1:3];L={k:load(f'{p}_{k}.exr') for k in('sky','sun','lamp','scr')}
    day=L['sky']*.62+L['sun']*.62+L['scr']*.62;n=L['sky']*.11*np.array([.6,.8,1.25])+L['lamp']*.8+L['scr']*.4
    Image.fromarray((np.concatenate([tm(day),tm(n)],0 if day.shape[1]>day.shape[0] else 1)*255).astype('uint8')).save(o)
