# add the extra wall strip above the portrait room, then encode
import sys,json,numpy as np;sys.path.insert(0,'.')
import mixp;from PIL import Image
I=lambda a,b,w:Image.open(a).convert('RGB').resize((w,round(Image.open(a).height*w/Image.open(a).width)),3).save('/home/user/me/v-02/assets/img/'+b+'.webp',quality=90,method=6)
I('j_home.png','jadwal',1500);I('j_res.png','jres',1500);I('j_pres.png','jphone',700);I('j_pwish.png','jwish',700)
