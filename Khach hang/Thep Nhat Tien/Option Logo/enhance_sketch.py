import cv2
import numpy as np
import sys
import os

def enhance_sketch(img_path, output_path):
    # Đọc ảnh
    img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        print(f"Error reading {img_path}")
        return

    # Tăng tương phản bằng CLAHE (Contrast Limited Adaptive Histogram Equalization)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
    enhanced = clahe.apply(img)

    # Làm tối các nét chì và làm trắng nền
    # Adaptive threshold có thể làm mất nền giấy, thay vào đó ta dùng phép co giãn (normalization)
    # và gamma correction.
    
    # Chuẩn hóa
    norm_img = cv2.normalize(enhanced, None, alpha=0, beta=255, norm_type=cv2.NORM_MINMAX)
    
    # Gamma correction để làm nét đen đậm hơn
    gamma = 0.5 # Giá trị < 1 làm tối các vùng tối
    invGamma = 1.0 / gamma
    table = np.array([((i / 255.0) ** invGamma) * 255 for i in np.arange(0, 256)]).astype("uint8")
    darkened = cv2.LUT(norm_img, table)

    # Thêm một chút sharpening
    kernel = np.array([[0, -1, 0], 
                       [-1, 5,-1], 
                       [0, -1, 0]])
    sharpened = cv2.filter2D(darkened, -1, kernel)

    # Ghi ảnh
    cv2.imwrite(output_path, sharpened)
    print(f"Saved enhanced image to {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python enhance_sketch.py <input> <output>")
    else:
        enhance_sketch(sys.argv[1], sys.argv[2])
