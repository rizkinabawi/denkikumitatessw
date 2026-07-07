import fitz
import os

pdf_path = "attached_assets/sample1_02_1783429701625.pdf"
out_dir = "artifacts/quiz-tokutei/public/images"
os.makedirs(out_dir, exist_ok=True)

doc = fitz.open(pdf_path)
zoom = 3.0  # 216 DPI for high-quality output
mat = fitz.Matrix(zoom, zoom)

# Each entry: (page_index_0based, x0, y0, x1, y1, output_filename)
# PDF coordinates in points (0,0 = top-left; A4 = 595.32 x 841.92)
crops = [
    # 問題2: 天井に注意 (ceiling warning) symbol - page 2 (index 1)
    (1,  155, 310, 445, 570, "q02_symbol.png"),

    # 問題4: Pareto chart - page 3 (index 2)
    (2,  110, 30,  480, 330, "q04_chart.png"),

    # 問題9: No smoking symbol - page 4 (index 3)
    (3,  155, 100, 445, 350, "q09_symbol.png"),

    # 問題13: Wide-area evacuation place symbol - page 5 (index 4)
    (4,  140, 95,  460, 360, "q13_symbol.png"),

    # 問題15: Electromagnetic force diagram - page 5 (index 4)
    (4,  80,  455, 520, 740, "q15_diagram.png"),

    # 問題17: Angle dimension drawing - page 6 (index 5)
    (5,  120, 145, 480, 390, "q17_drawing.png"),

    # 問題30: Stacking limit symbol - page 8 (index 7)
    (7,  190, 195, 415, 460, "q30_symbol.png"),

    # 問題34: LED circuit diagrams A-D - page 11 (index 10)
    (10, 35,  100, 560, 825, "q34_circuits.png"),

    # 問題35: Electrical symbols table (symbols row + answer table) - page 12 (index 11)
    (11, 35,  90,  560, 640, "q35_symbols.png"),

    # 問題36: Micrometer photo - page 13 (index 12)
    (12, 90,  110, 500, 390, "q36_micrometer.png"),

    # 問題37: Component photos table - page 14 (index 13)
    (13, 35,  90,  560, 410, "q37_components.png"),

    # 問題39: Ladder/sequence diagrams a) and b) - page 16 (index 15)
    (15, 45,  80,  560, 400, "q39_ladder.png"),

    # 問題40: Circuit diagram + time charts A-D - page 17 (index 16)
    (16, 35,  55,  560, 665, "q40_circuit_timechart.png"),
]

for page_idx, x0, y0, x1, y1, fname in crops:
    page = doc[page_idx]
    clip = fitz.Rect(x0, y0, x1, y1)
    pix = page.get_pixmap(matrix=mat, clip=clip)
    out_path = os.path.join(out_dir, fname)
    pix.save(out_path)
    print(f"Saved: {out_path} ({pix.width}x{pix.height}px)")

doc.close()
print("\nAll done!")
