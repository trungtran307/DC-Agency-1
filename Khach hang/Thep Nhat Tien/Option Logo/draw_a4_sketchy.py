import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
import random

width, height = 1240, 1754

# Create paper texture
canvas = Image.new('L', (width, height), 245)
draw = ImageDraw.Draw(canvas)

# Function to draw extremely sketchy/messy lines
def draw_messy_line(d, p1, p2, fill=100, width=1, passes=5):
    for _ in range(passes):
        x1 = p1[0] + random.randint(-15, 15)
        y1 = p1[1] + random.randint(-15, 15)
        x2 = p2[0] + random.randint(-15, 15)
        y2 = p2[1] + random.randint(-15, 15)
        
        # 3 segment lines for curve simulation
        mid_x = (p1[0] + p2[0]) / 2 + random.randint(-30, 30)
        mid_y = (p1[1] + p2[1]) / 2 + random.randint(-30, 30)
        
        c = max(0, fill + random.randint(-30, 50))
        d.line([(x1, y1), (mid_x, mid_y), (x2, y2)], fill=c, width=width, joint="curve")

def draw_messy_ellipse(d, bbox, fill=150, width=1, passes=4):
    for _ in range(passes):
        bx1 = bbox[0] + random.randint(-20, 20)
        by1 = bbox[1] + random.randint(-20, 20)
        bx2 = bbox[2] + random.randint(-20, 20)
        by2 = bbox[3] + random.randint(-20, 20)
        c = fill + random.randint(0, 60)
        d.ellipse([bx1, by1, bx2, by2], outline=c, width=width)

# 1. Very messy scribbles at the top (Ideation phase)
for _ in range(30):
    # Random circles
    r_x, r_y = random.randint(200, 1000), random.randint(100, 400)
    draw_messy_ellipse(draw, [r_x-50, r_y-50, r_x+50, r_y+50], fill=200, passes=2)

# Scribble a very rough lotus shape
base_x, base_y = 600, 250
draw_messy_line(draw, (base_x, base_y+200), (base_x-100, base_y+50), passes=15, width=2, fill=80)
draw_messy_line(draw, (base_x, base_y+200), (base_x+100, base_y+50), passes=15, width=2, fill=80)
draw_messy_line(draw, (base_x-100, base_y+50), (base_x, base_y), passes=15, width=2, fill=80)
draw_messy_line(draw, (base_x+100, base_y+50), (base_x, base_y), passes=15, width=2, fill=80)

for _ in range(30):
    draw_messy_line(draw, (base_x + random.randint(-150, 150), base_y + random.randint(0, 250)),
                    (base_x + random.randint(-150, 150), base_y + random.randint(0, 250)), fill=180, passes=1)

# 2. Middle: Geometric construction (Messy grid)
mid_x, mid_y = 620, 800
for r in [120, 180, 280, 400]:
    draw_messy_ellipse(draw, [mid_x-r, mid_y-r, mid_x+r, mid_y+r], fill=160, passes=5)

draw_messy_line(draw, (100, mid_y), (1140, mid_y), fill=140, passes=6)
draw_messy_line(draw, (mid_x, 300), (mid_x, 1300), fill=140, passes=6)
draw_messy_line(draw, (mid_x - 400, mid_y - 400), (mid_x + 400, mid_y + 400), fill=160, passes=5)
draw_messy_line(draw, (mid_x - 400, mid_y + 400), (mid_x + 400, mid_y - 400), fill=160, passes=5)

# Paste original sketch inside middle grid (very faded)
final_logo_path = r"g:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Option Logo\BanVeChi_Upload.png"
logo = Image.open(final_logo_path).convert('L')
l_w, l_h = logo.size
scale = 650 / l_w
new_w, new_h = int(l_w * scale), int(l_h * scale)
logo_resized = logo.resize((new_w, new_h))

canvas.paste(logo_resized.point(lambda p: min(255, p + 130)), (mid_x - new_w//2, mid_y - new_h//2))

# 3. Bottom: Final Sketch Focus
bot_y = 1200
canvas.paste(logo_resized, (mid_x - new_w//2, bot_y))

# Add fake cursive handwriting notes (just zig zag lines to look like text)
def draw_fake_handwriting(d, x, y, width=200):
    pts = []
    curr_x, curr_y = x, y
    for i in range(0, width, 8):
        curr_x += random.randint(5, 12)
        curr_y = y + random.randint(-6, 6)
        pts.append((curr_x, curr_y))
    if len(pts) > 1:
        d.line(pts, fill=120, width=2, joint="curve")
        
for i in range(5):
    draw_fake_handwriting(draw, 200, 200 + i*30, random.randint(150, 300))
    draw_fake_handwriting(draw, 800, 300 + i*30, random.randint(150, 250))
    draw_fake_handwriting(draw, 250, 600 + i*30, random.randint(100, 200))
    draw_fake_handwriting(draw, 850, 900 + i*30, random.randint(100, 300))

# Blur to soften harsh pixel lines
canvas = canvas.filter(ImageFilter.GaussianBlur(radius=1.5))

# Add paper grain and noise
canvas_np = np.array(canvas, dtype=np.float32)
noise = np.random.normal(0, 10, canvas_np.shape)
canvas_np = np.clip(canvas_np + noise, 0, 255).astype(np.uint8)

final_canvas = Image.fromarray(canvas_np)

out_path = r"g:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Option Logo\BanVeChi_NguechNgoac.png"
final_canvas.save(out_path)
artifact_path = r"C:\Users\Admin\.gemini\antigravity\brain\ac3ffded-ecd4-4012-86dd-c60173217425\BanVeChi_NguechNgoac.png"
final_canvas.save(artifact_path)
print("Sketch generation complete.")
