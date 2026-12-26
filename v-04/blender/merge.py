# paste the re-rendered wall (English name) into the finished light passes
import sys,numpy as np;sys.path.insert(0,'.')
from mixp import load as _l
from PIL import Image
O='/home/user/me/v-04/assets/room-en/';M={'sky':1.6,'sun':5,'lamp':3,'scr':1.2}
def base(m,k):
    a=_l(f'f{m}_{k}.exr')
    if m=='l': return a
    x=_l(f'x_{k}.exr');x[x.shape[0]-a.shape[0]:]=a;return x
B={'p':(0,1,0,.30),'l':(.16,.87,.11,.475)}
m=sys.argv[1]
for k in M:
    a=base(m,k);b=_l(f'ef{m}_{k}.exr');h,w=a.shape[:2];assert b.shape==a.shape,(b.shape,a.shape);x0,x1,y0,y1=B[m];f=.012*w
    X=np.arange(w);Y=np.arange(h);r=lambda v,lo,hi,e0,e1:np.clip(np.minimum((v-lo)/f if e0 else np.inf,(hi-v)/f if e1 else np.inf),0,1)
    al=(r(Y,y0*h+2,y1*h-2,y0>0,1)[:,None]*r(X,x0*w+2,x1*w-2,x0>0,x1<1)[None])[...,None]
    c=a*(1-al)+b*al;Image.fromarray((np.clip(np.sqrt(np.clip(c/M[k],0,1)),0,1)*255+.5).astype('uint8')).save(O+f'{m}-{k}.webp',quality=96,method=6,use_sharp_yuv=True)
    e=np.abs(a-b)[int((y1-.02)*h):int((y1-.008)*h),int(x0*w)+9:int(x1*w)-9].mean()/a.mean();print(m,k,'seam',round(float(e),4))
