import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out, text = sys.argv[1:4]
rm = float(sys.argv[4]) if len(sys.argv) > 4 else 0.09
yt = float(sys.argv[5]) if len(sys.argv) > 5 else None
im = Image.open(src).convert('RGB'); W,H = im.size
f = ImageFont.truetype('/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf', int(W*0.026))
layer = Image.new('RGBA', im.size, (0,0,0,0)); d = ImageDraw.Draw(layer)
tw = d.textlength(text, font=f)
x = W - tw - int(W*rm); y = int(H*yt) if yt is not None else H - int(H*0.12)
d.text((x,y), text, font=f, fill=(255,138,48,235))
glow = layer.filter(ImageFilter.GaussianBlur(W*0.004))
base = im.convert('RGBA'); base.alpha_composite(glow); base.alpha_composite(layer)
base.convert('RGB').resize((1600, int(1600*H/W)), Image.LANCZOS).save(out, 'WEBP', quality=82)
