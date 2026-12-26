import cv2,numpy as np,os,sys
i=cv2.imread('../c2.png').astype(np.float32)/255;h,w=i.shape[:2];S=3;sz=(w*S,h*S)
src=sys.argv[1];g=cv2.resize(cv2.imread(src),sz,interpolation=cv2.INTER_AREA).astype(np.float32)/255
b=cv2.resize(i,sz,interpolation=cv2.INTER_LANCZOS4)
us=lambda x,s,a:np.clip(x+a*(x-cv2.GaussianBlur(x,(0,0),s)),0,1)
# الكتابة الصغيرة: من الصورة الأصلية نفسها، بحواف أنظف وحبر أوضح، بلا حروف مولّدة
L=b.min(2);bg=cv2.GaussianBlur(cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((41,41))),(0,0),15)
def txt(x0,y0,x1,y1,lo,hi):
    s=np.s_[y0*S:y1*S,x0*S:x1*S];q=cv2.GaussianBlur(b[s],(0,0),1.3);q=us(q,4,1.1);d=(bg[s]-q).mean(2);p=np.percentile(d,99);a=np.clip((d/p-lo)/(hi-lo),0,1);ink=np.array([.27,.21,.22],np.float32);return s,a[...,None]*ink+(1-a[...,None])*1.
o=g.copy()
def put(s,v,x0,y0,x1,y1):
    m=np.zeros((h*S,w*S),np.float32);m[y0*S:y1*S,x0*S:x1*S]=1;m=cv2.GaussianBlur(m,(0,0),4)[...,None];f=o.copy();f[s]=v;o[:]=o*(1-m)+f*m
for r in[(530,402,712,440),(366,563,912,588),(560,585,720,608),(500,609,780,634),(236,634,1046,658),(556,762,722,786)]:
    s,v=txt(*r,.1,1.02);put(s,v,*r)
r=(545,96,730,266);s=np.s_[r[1]*S:r[3]*S,r[0]*S:r[2]*S];put(s,us(cv2.GaussianBlur(b,(0,0),1),3,1.1)[s],*r)
# ورقة بيضاء دافئة موحدة بدل بقع الإضاءة
bgo=cv2.GaussianBlur(cv2.morphologyEx(cv2.resize(o,(w,h),interpolation=cv2.INTER_AREA),cv2.MORPH_CLOSE,np.ones((61,61))),(0,0),25);o=np.clip(o/cv2.resize(bgo,sz),0,1)
o=np.clip((o-.0)/(.985),0,1);o=o*np.array([.976,.988,.992],np.float32)
q0=np.float32([(105,73.3),(1178,66.6),(1178,838.3),(105,836.7)])*S;q1=np.float32([(105,70),(1178,70),(1178,837),(105,837)])*S
o=cv2.warpPerspective(o,cv2.getPerspectiveTransform(q0,q1),sz,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).clip(0,1)
cv2.imwrite('c2n.png',(o*255).round().astype(np.uint8))
A=(cv2.resize(i,sz,interpolation=cv2.INTER_CUBIC)*255).clip(0,255).astype(np.uint8);B=(o*255).astype(np.uint8)
C=[(540,90,740,270),(230,560,640,660),(70,40,300,280),(330,440,740,545)]
P=[]
for x0,y0,x1,y1 in C:
    s=np.s_[y0*S:y1*S,x0*S:x1*S];r=np.hstack([A[s],B[s]]);k=1600/r.shape[1];P.append(cv2.resize(r,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)[:560])
cv2.imwrite('cmp.png',np.vstack(P));cv2.imwrite('c2s.png',cv2.resize(B,(1700,int(1700*h/w)),interpolation=cv2.INTER_AREA))
