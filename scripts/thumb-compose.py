import sys
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageOps
src, shot, out, stamp = sys.argv[1:5]
blur_boxes = eval(sys.argv[5]) if len(sys.argv)>5 else []
im = Image.open(src).convert('RGB')
W,H = im.size
# soft blur on given boxes (feathered)
if blur_boxes:
    bl = im.filter(ImageFilter.GaussianBlur(W/110))
    m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
    for b in blur_boxes: d.rounded_rectangle([int(v*W if i%2==0 else v*H) for i,v in enumerate(b)], radius=20, fill=255)
    m = m.filter(ImageFilter.GaussianBlur(W/120))
    im = Image.composite(bl, im, m)
# print-style inset of work screenshot
s = Image.open(shot).convert('RGB')
iw = int(W*0.17); ih = int(iw*s.height/s.width)
s = s.resize((iw, ih), Image.LANCZOS)
s = ImageOps.colorize(ImageOps.grayscale(s), black=(30,26,22), white=(245,236,220), mid=(150,135,115)).convert('RGB')
s = Image.blend(s, Image.open(shot).convert('RGB').resize((iw,ih)), 0.55)
pad = max(8, iw//22)
card = Image.new('RGB', (iw+pad*2, ih+pad*2+pad*2), (240,234,222))
card.paste(s, (pad,pad))
d = ImageDraw.Draw(card)
try: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', pad*1.4)
except: f = ImageFont.load_default()
d.text((pad, ih+pad+pad//2), stamp, fill=(214,96,40), font=f)
card = card.convert('RGBA').rotate(-3, expand=True, resample=Image.BICUBIC)
sh = Image.new('RGBA', card.size, (0,0,0,0)); sh.paste((0,0,0,110), mask=card.split()[3]); sh = sh.filter(ImageFilter.GaussianBlur(10))
x = int(W*0.09); y = H - card.height - int(H*0.07)
base = im.convert('RGBA'); base.alpha_composite(sh, (x+6,y+8)); base.alpha_composite(card, (x,y))
base = base.convert('RGB').resize((1600, int(1600*H/W)), Image.LANCZOS)
base.save(out, 'WEBP', quality=82)
print(out, base.size)
