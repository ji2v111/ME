# pack2.py SRC(t|f): encode light layers, posters, crops, images into v-02/assets
import sys,os,json,numpy as np,shutil;sys.path.insert(0,'.')
from mixp import load,tm
from PIL import Image,ImageFilter,ImageDraw
P=sys.argv[1];O='/home/user/me/v-02/assets/';I='/home/user/me/site/static/img/';[os.makedirs(O+d,exist_ok=True) for d in('img','room')]
_l=load
def load(f): # portrait finals get the extra wall strip (x_*.exr) on top
    a=_l(f)
    if not f.startswith('fp_'): return a
    x=_l(f.replace('fp_','x_'));e=x.shape[0]-a.shape[0];x[e:]=a;return x
M={'sky':1.6,'sun':5,'lamp':3,'scr':1.2};im8=lambda a:Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
for m in(sys.argv[2] if len(sys.argv)>2 else 'lp'):
    A={k:load(f'{P}{m}_{k}.exr') for k in M};h,w=A['sky'].shape[:2]
    for k,g in M.items(): im8(np.sqrt(np.clip(A[k]/g,0,1))).save(O+f'room/{m}-{k}.webp',quality=96 if P=='f' else 80,method=6,use_sharp_yuv=True)
    im8(load(f'{P}{m}_mask.exr')).save(O+f'room/{m}-mask.webp',quality=97,method=6,use_sharp_yuv=True)
    q=json.load(open('x_sky.json' if P+m=='fp' else f'{P}{m}_sky.json'));json.dump({'a':w/h,'M':M,'q':q},open(O+f'room/{m}.json','w'))
    s=A['scr'] if A['scr'].shape==A['sky'].shape else np.asarray([np.asarray(Image.fromarray(A['scr'][:,:,c]).resize((w,h))) for c in range(3)]).transpose(1,2,0)
    D=im8(tm((A['sky']+A['sun']+s)*.62))
    if m=='l':
        W,Hh=w,h;c=lambda x0,y0,x1,y1:D.crop((int(x0*W),int(y0*Hh),int(x1*W),int(y1*Hh)))

        # phone snapshot behind the second apple: shelf in front, plant out of focus
        b=c(.012,.52,.012+.42*.62*Hh/W*56/62*1.0,.94).resize((840,930),3).filter(ImageFilter.GaussianBlur(5));d=ImageDraw.Draw(b);sh=Image.new('L',b.size,0);ImageDraw.Draw(sh).ellipse((190,690,680,800),fill=190);sh=sh.filter(ImageFilter.GaussianBlur(26));b.paste((20,9,5),(0,0),sh);b.save(O+'img/photo.webp',quality=86)
def s(src,k,w,q=88,rgb=True):
    i=Image.open(src);i=i.convert('RGB') if rgb else i.convert('RGBA')
    if i.width>w: i=i.resize((w,round(i.height*w/i.width)),3)
    i.save(O+f'img/{k}.webp',quality=q,method=6)
s('plaque.png','plaque',2000,90);s('cv.png','cv',1500,90);s('paper.png','paper',1488,90);s('card.png','card',1400,90);s('c1.png','c1',1286,92);s('c2.png','c2',1280,92)
for a,k in(('ap1','apple1'),('ap2','apple2')): s(a+'.png',k,900,88,False)
import shutil
for a,k in(('smart-dark-ar','smart'),('smart-search-ar','ssearch'),('smart-login-ar','slogin'),('lamsa-card','lcard'),('lamsa-form','lform'),('lamsa-portal-ar','lportal')): shutil.copy(I+a+'.webp',O+f'img/{k}.webp')
shutil.copy('plaque.json',O+'plaque.json')
