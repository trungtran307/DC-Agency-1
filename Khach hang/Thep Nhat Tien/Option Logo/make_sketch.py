from PIL import Image, ImageFilter, ImageOps, ImageDraw
import numpy as np
import sys

img_path = r"C:\Users\Admin\.gemini\antigravity\brain\ac3ffded-ecd4-4012-86dd-c60173217425\media__1781161436962.png"
out_path = r"g:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Option Logo\BanVeChi_Upload.png"

try:
    # 1. Open image
    img = Image.open(img_path).convert('RGB')

    # 2. Erase text at the bottom
    draw = ImageDraw.Draw(img)
    width, height = img.size
    # Adjust this crop based on typical logo layout, bottom 25% is usually text
    draw.rectangle([(0, int(height * 0.73)), (width, height)], fill="white")

    # 3. Convert to grayscale
    gray = img.convert('L')

    # 4. Invert
    inv = ImageOps.invert(gray)

    # 5. Blur (radius controls thickness of pencil lines)
    blur = inv.filter(ImageFilter.GaussianBlur(radius=3))

    # 6. Dodge blend
    gray_np = np.array(gray, dtype=np.float32)
    blur_np = np.array(blur, dtype=np.float32)

    sketch_np = gray_np * 255.0 / (255.0 - blur_np + 1e-5)
    sketch_np = np.clip(sketch_np, 0, 255).astype(np.uint8)

    sketch_img = Image.fromarray(sketch_np)
    
    # Save directly
    sketch_img.save(out_path)
    
    # Also save to artifact directory so we can show the user!
    artifact_path = r"C:\Users\Admin\.gemini\antigravity\brain\ac3ffded-ecd4-4012-86dd-c60173217425\BanVeChi_Upload.png"
    sketch_img.save(artifact_path)
    
    print("Success")
except Exception as e:
    print(f"Error: {e}")
