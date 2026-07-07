import fitz
import os

pdf_path = "attached_assets/sample1_02_1783429701625.pdf"
out_dir = ".agents/outputs/pdf-pages"
os.makedirs(out_dir, exist_ok=True)

doc = fitz.open(pdf_path)
print(f"Total pages: {doc.page_count}")

for i, page in enumerate(doc):
    zoom = 2.5  # 180 DPI - good resolution for viewing
    mat = fitz.Matrix(zoom, zoom)
    pix = page.get_pixmap(matrix=mat)
    out_path = f"{out_dir}/page_{i+1:02d}.png"
    pix.save(out_path)
    print(f"Saved page {i+1}: {page.rect} -> {out_path}")

doc.close()
print("Done!")
