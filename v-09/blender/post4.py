from PIL import Image
A='/home/user/me/v-04/assets/'
for L,d in(('ar','room'),('en','room-en')):
    for m in 'lp': Image.open(f'p4_{L}_{m}.png').convert('RGB').save(A+f'{d}/{m}-poster.webp',quality=78,method=6)
    Image.open(f'p4_{L}_o.png').convert('RGB').save(A+f'root/og-{L}.jpg',quality=88)
i=Image.open('fday.png').convert('RGB').crop((1588,636,1760,808)).resize((180,180),3);i.save(A+'root/icon.png');i.save('icon.png')
