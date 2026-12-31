# python fonts.py <Commissioner.ttf> <NotoSansSC.ttf>  (OFL, github.com/google/fonts) -> assets/fonts
# شغّله إذا تغيّر النص الروسي أو الصيني
import sys, re, json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools import subset

C, N = sys.argv[1:3]
os.makedirs('assets/fonts', exist_ok=True)
t = open('src/i18n.mjs').read()
ru = ''.join(chr(c) for c in range(0x410, 0x450)) + 'Ёё№'
zh = ''.join(sorted(set(re.findall(r'[\u2e80-\u9fff\uff00-\uffef]', t)) | set('，。：；？！（）、「」《》')))


def save(f, txt, out):
    o = subset.Options()
    o.flavor = 'woff2'
    o.layout_features = ['kern', 'ccmp', 'locl', 'mark']
    s = subset.Subsetter(o)
    s.populate(text=txt)
    s.subset(f)
    f.flavor = 'woff2'
    f.save('assets/fonts/' + out)
    print(out, len(txt), os.path.getsize('assets/fonts/' + out) // 1024, 'KB')


com = lambda w: inst(TTFont(C), {'FLAR': 0, 'VOLM': 0, 'slnt': 0, 'wght': w})
for n, w in ((400, 400), (700, 690), (900, 840)):
    save(com(w), ru, f'ru-{n}.woff2')
save(inst(TTFont(N), {'wght': (400, 900)}), zh, 'zh.woff2')
save(com(690), 'Русский', 'ln-ru.woff2')
save(inst(TTFont(N), {'wght': 700}), '中文', 'ln-zh.woff2')
json.dump({'ru': ru, 'zh': zh}, open('assets/fonts/chars.json', 'w'), ensure_ascii=False)
