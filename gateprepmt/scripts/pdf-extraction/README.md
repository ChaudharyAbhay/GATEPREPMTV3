# GATE MT PDF Extraction Pipeline

Python pipeline using **PyMuPDF** (`pymupdf`) for converting GATE Metallurgical Engineering (MT) question paper PDFs into structured JSON datasets (`data/papers/<year>.json` and `data/questions/<year>.json`) and extracted diagram assets (`public/questions/<year>/images/`).

## Scripts

- `extract_text.py` — Extracts page text and reading-order blocks with bounding boxes, preserves superscripts where detected, and invokes optional Tesseract OCR only for scanned pages (`char_count < 40`).
- `detect_questions.py` — Segments `Q.1`–`Q.65`, detects `(A)`–`(D)` options, identifies `MCQ` / `MSQ` / `NAT`, parses embedded official answer key tables when present, and tracks source page numbers and y-coordinates.
- `extract_images.py` — Filters repeated header/banner logos and extracts question figures/diagrams/microstructures, mapping each image to its owning question by page & vertical bounding box.
- `validate_questions.py` — Flags missing options, unrecognized question boundaries, missing diagram references, uncertain OCR output, invalid question types, and missing answer keys.
- `generate_json.py` — Runs the full pipeline and writes `data/papers/<year>.json`, `data/questions/<year>.json`, and `public/questions/<year>/images/*`.

## Usage

```bash
pip install -r scripts/pdf-extraction/requirements.txt
python scripts/pdf-extraction/generate_json.py ../pyqs/mt_2022.pdf --year 2022 --project-root .
```
