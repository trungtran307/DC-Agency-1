import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
import sys

# A4 dimensions at 150 DPI
width, height = 1240, 1754

# Create white canvas
canvas = Image.new('L', (width, height), 245) # slightly off-white for paper
draw = ImageDraw.Draw(canvas)

# Function to draw rough pencil-like lines
def draw_rough_line(d, p1, p2, width=2, fill=100):
    d.line([p1, p2], fill=fill, width=width)
    # Add slight offset for sketch effect
    d.line([(p1[0]+1, p1[1]+1), (p2[0]+1, p2[1]+1)], fill=fill+50, width=1)

def draw_rough_ellipse(d, bbox, width=1, fill=150):
    d.ellipse(bbox, outline=fill, width=width)

try:
    font_large = ImageFont.truetype("arial.ttf", 30)
    font_small = ImageFont.truetype("arial.ttf", 20)
except:
    font_large = ImageFont.load_default()
    font_small = ImageFont.load_default()

# Title
draw.text((100, 100), "LOGO DESIGN DRAFT: CONCEPT TO FINAL", font=font_large, fill=50)

# 1. Top Left: Elements (Steel Pillars)
draw.text((150, 200), "ELEMENT 1: STEEL PILLARS", font=font_small, fill=80)
base_x, base_y = 200, 250
for i in range(4):
    x = base_x + i * 45
    h = 220 if i in [1,2] else 160
    y_start = base_y + (220 - h)
    draw.rectangle([x, y_start, x+25, base_y+220], outline=80, width=2)
    # Shading lines
    for j in range(0, h, 15):
        draw.line([x, y_start+j, x+25, y_start+j-5], fill=160)

# 2. Top Right: The Concept (Lotus)
draw.text((750, 200), "ELEMENT 2: THE LOTUS", font=font_small, fill=80)
base_x, base_y = 800, 280
# Simplified lotus using lines
draw_rough_line(draw, (base_x, base_y+150), (base_x+50, base_y), width=3, fill=100)
draw_rough_line(draw, (base_x+50, base_y), (base_x+100, base_y+150), width=3, fill=100)

draw_rough_line(draw, (base_x-50, base_y+120), (base_x, base_y+50), width=2, fill=120)
draw_rough_line(draw, (base_x, base_y+50), (base_x+25, base_y+150), width=2, fill=120)

draw_rough_line(draw, (base_x+150, base_y+120), (base_x+100, base_y+50), width=2, fill=120)
draw_rough_line(draw, (base_x+100, base_y+50), (base_x+75, base_y+150), width=2, fill=120)

# Connect elements
draw_rough_line(draw, (400, 350), (550, 450), width=1, fill=180)
draw_rough_line(draw, (700, 350), (550, 450), width=1, fill=180)
draw.text((530, 460), "COMBINING", font=font_small, fill=120)

# 3. Middle: Construction / Grid Overlay
draw.text((100, 550), "STAGE 2: GEOMETRIC CONSTRUCTION & PROPORTIONS", font=font_small, fill=80)
final_logo_path = r"g:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Option Logo\BanVeChi_Upload.png"
logo = Image.open(final_logo_path).convert('L')

# Crop out any remaining white space around the logo if needed, but resize is fine
l_w, l_h = logo.size
scale = 550 / l_w
new_w, new_h = int(l_w * scale), int(l_h * scale)
logo_resized = logo.resize((new_w, new_h))

mid_x, mid_y = (width - new_w) // 2, 600
# Paste faded logo for blueprint stage
canvas.paste(logo_resized.point(lambda p: min(255, p + 80)), (mid_x, mid_y))

# Draw Grid over it
cx, cy = mid_x + new_w//2, mid_y + new_h//2
for r in [80, 140, 220, 280]:
    draw_rough_ellipse(draw, [cx-r, cy-r, cx+r, cy+r], width=1, fill=180)
draw_rough_line(draw, (mid_x - 50, cy), (mid_x + new_w + 50, cy), fill=150)
draw_rough_line(draw, (cx, mid_y - 50), (cx, mid_y + new_h + 50), fill=150)
# Angled axes
draw_rough_line(draw, (cx - 200, cy - 200), (cx + 200, cy + 200), fill=170)
draw_rough_line(draw, (cx + 200, cy - 200), (cx - 200, cy + 200), fill=170)

# Annotations
draw.text((cx + 150, cy + 10), "R=220 (Petal Curve)", font=font_small, fill=120)
draw.text((cx + 25, cy - 260), "Angle: 45 deg", font=font_small, fill=120)
draw_rough_line(draw, (cx, mid_y), (cx + 200, mid_y), fill=150)

# 4. Bottom: Final Logo
draw.text((100, 1150), "STAGE 3: FINAL DRAFT (PENCIL SHADING)", font=font_small, fill=80)
bot_x, bot_y = (width - new_w) // 2, 1200
canvas.paste(logo_resized, (bot_x, bot_y))

# Apply slight blur to make lines look like graphite, then noise for paper
canvas = canvas.filter(ImageFilter.GaussianBlur(radius=0.5))

canvas_np = np.array(canvas, dtype=np.float32)
# Add procedural noise for paper texture
noise = np.random.normal(0, 4, canvas_np.shape)
canvas_np = np.clip(canvas_np + noise, 0, 255).astype(np.uint8)

final_canvas = Image.fromarray(canvas_np)

# Save
out_path = r"g:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Option Logo\BanVeChi_A4_Draft.png"
final_canvas.save(out_path)

artifact_path = r"C:\Users\Admin\.gemini\antigravity\brain\ac3ffded-ecd4-4012-86dd-c60173217425\BanVeChi_A4_Draft.png"
final_canvas.save(artifact_path)

print("A4 Draft Generated")
