import sys,os,json,numpy as np;from PIL import Image
O='/home/user/me/v-04/assets/';I='/home/user/me/site/static/img/'
def s(a,b,w,q=90):
    i=Image.open(a).convert('RGB');i=i if i.width<=w else i.resize((w,round(i.height*w/i.width)),3);i.save(O+'img-en/'+b+'.webp',quality=q,method=6)
s('je_home.png','jadwal',1500);s('je_res.png','jres',1500);s('je_pres.png','jphone',700);s('je_pwish.png','jwish',700);s('card_en.png','card',1400)
import shutil
for a,b in(('smart-dark-en','smart'),('smart-search-en','ssearch'),('smart-login-en','slogin'),('lamsa-portal-en','lportal')):shutil.copy(I+a+'.webp',O+'img-en/'+b+'.webp')
