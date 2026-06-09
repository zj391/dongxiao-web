import fitz

pdf_path = "/mnt/c/Users/zj/Desktop/素材/Inner Mongolian DongXiao Cashmere Group Catalogue鄂尔多斯东霄羊绒制品厂电子目录.pdf"
out_dir = "/home/zj/dongxiao-web/public/products"
import os
os.makedirs(out_dir, exist_ok=True)

doc = fitz.open(pdf_path)
for i, page in enumerate(doc):
    text = page.get_text("text").strip()
    rect = page.rect
    print(f"--- Page {i+1} ---")
    if text:
        print(f"Text: {text[:200]}")
    else:
        print("No extractable text (image-based page)")
    print(f"Size: {rect.width:.0f}x{rect.height:.0f}")
doc.close()