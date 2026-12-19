#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PINNACLE_DATA="/Users/amici/Downloads/Pinnacle Data"
INDUSTRIAL_SHOOTS="/Users/amici/Downloads/Industrial shoots"
NOTIONS="/Users/amici/Downloads/Notions 3by2"
FIND_WOBLO="/Users/amici/Downloads/find-real-estate-purchase-rent-or-sell-commercial-and-residential-real-estate.assets.Woblo"
# Full walkthrough (portrait) — preferred for handover film trim
HANDOVER_VIDEO_SRC="/Users/amici/Downloads/WhatsApp Video 2026-08-30 at 8.39.46 AM.mp4"
# Legacy short cut (optional hero experiment — not used for handover)
VIDEO_SRC="/Users/amici/Downloads/WhatsApp Video 2026-08-30 at 8.39.46 AM (online-video-cutter.com).mp4"
VIDEO_FALLBACK="/Users/amici/Downloads/WhatsApp Video 2026-08-30 at 8.39.46 AM.mp4"
# Team photos — Hussain: black jacket | Talib: pink shirt
HUSSAIN_PHOTO="/Users/amici/Downloads/20260606_071009.jpg.jpeg"
TALIB_PHOTO="/Users/amici/Downloads/WhatsApp Image 2026-08-19 at 10.35.47 AM.jpeg"

# Handover film: skip phone start (~8s) + ending; loop calm living atmosphere
HANDOVER_START_S=16
HANDOVER_DURATION_S=14

BHATIYAWALA="$PINNACLE_DATA/Bhatiyawala residence/Bhatiyawala residence"

mkdir -p \
  "$ROOT/public/video" \
  "$ROOT/public/images/hero" \
  "$ROOT/public/images/projects" \
  "$ROOT/public/images/about" \
  "$ROOT/public/images/team" \
  "$ROOT/public/images/industrial" \
  "$ROOT/public/images/lookbook" \
  "$ROOT/public/documents"

TMP="/tmp/pinnacle-assets-$$"
mkdir -p "$TMP"

resize() {
  local src="$1"
  local dest="$2"
  cp "$src" "$TMP/raw"
  sips -Z 2000 -s format jpeg -s formatOptions 80 "$TMP/raw" --out "$dest" >/dev/null
}

crop_portrait() {
  local src="$1"
  local dest="$2"
  cp "$src" "$TMP/raw"
  sips -Z 1600 "$TMP/raw" --out "$TMP/scaled" >/dev/null
  local w h crop_h
  w=$(sips -g pixelWidth "$TMP/scaled" | awk '/pixelWidth/ {print $2}')
  h=$(sips -g pixelHeight "$TMP/scaled" | awk '/pixelHeight/ {print $2}')
  crop_h=$((h * 85 / 100))
  sips -c "$crop_h" "$w" "$TMP/scaled" --out "$TMP/cropped" >/dev/null
  sips -Z 1200 -s format jpeg -s formatOptions 85 "$TMP/cropped" --out "$dest" >/dev/null
}

import_gallery() {
  local src_dir="$1"
  local slug="$2"
  local dest_dir="$ROOT/public/images/projects/$slug"
  rm -rf "$dest_dir"
  mkdir -p "$dest_dir"
  local index=1
  shopt -s nullglob nocaseglob
  for file in "$src_dir"/*.{jpg,jpeg,JPG,JPEG,png,PNG}; do
    [[ -f "$file" ]] || continue
    resize "$file" "$dest_dir/$(printf '%02d' "$index").jpg"
    index=$((index + 1))
  done
  shopt -u nullglob nocaseglob
  echo "  gallery $slug: $((index - 1)) images"
}

find_hero_layers() {
  local dest="$ROOT/public/images/hero"
  local missing=0
  mkdir -p "$dest"

  if [[ ! -d "$FIND_WOBLO" ]]; then
    echo "ERROR find_hero_layers — Woblo folder not found: $FIND_WOBLO" >&2
    return 1
  fi

  require_layer() {
    local src="$1"
    local label="$2"
    if [[ ! -f "$src" ]]; then
      echo "ERROR missing FIND layer: $label ($src)" >&2
      missing=1
      return 1
    fi
    return 0
  }

  if require_layer "$FIND_WOBLO/image" "sky-plate (image)"; then
    sips -Z 2400 -s format jpeg -s formatOptions 80 "$FIND_WOBLO/image" --out "$dest/sky-plate.jpg" >/dev/null
    echo "  sky-plate.jpg ($(du -h "$dest/sky-plate.jpg" | awk '{print $1}'))"
  fi

  if require_layer "$FIND_WOBLO/image-2" "structure (image-2)"; then
    cp "$FIND_WOBLO/image-2" "$dest/structure.png"
    echo "  structure.png ($(du -h "$dest/structure.png" | awk '{print $1}'))"
  fi

  # Cloud/smoke are black-backed — blend with mix-blend-mode:screen in CSS
  if require_layer "$FIND_WOBLO/image-8" "cloud (image-8)"; then
    cp "$FIND_WOBLO/image-8" "$dest/cloud.png"
    echo "  cloud.png ($(du -h "$dest/cloud.png" | awk '{print $1}')) [screen blend]"
  fi

  if require_layer "$FIND_WOBLO/image-9" "smoke (image-9)"; then
    cp "$FIND_WOBLO/image-9" "$dest/smoke.png"
    echo "  smoke.png ($(du -h "$dest/smoke.png" | awk '{print $1}')) [screen blend]"
  fi

  if [[ "$missing" -ne 0 ]]; then
    echo "ERROR find_hero_layers — required cinematic assets missing. Aborting." >&2
    return 1
  fi

  for required in sky-plate.jpg structure.png cloud.png smoke.png; do
    if [[ ! -f "$dest/$required" ]]; then
      echo "ERROR find_hero_layers — expected output missing: $dest/$required" >&2
      return 1
    fi
  done
}

echo "Importing FIND hero layers..."
find_hero_layers

# Legacy hero.mp4 (optional / unused by FIND hero) — keep short cut if present
if [[ -f "$VIDEO_SRC" ]]; then
  cp "$VIDEO_SRC" "$ROOT/public/video/hero.mp4"
elif [[ -f "$VIDEO_FALLBACK" ]]; then
  cp "$VIDEO_FALLBACK" "$ROOT/public/video/hero.mp4"
fi

if [[ -f "$ROOT/public/video/hero.mp4" ]]; then
  qlmanage -t -s 1920 -o "$TMP" "$ROOT/public/video/hero.mp4" >/dev/null 2>&1 || true
  if [[ -f "$TMP/hero.mp4.png" ]]; then
    sips -s format jpeg -s formatOptions 85 "$TMP/hero.mp4.png" --out "$ROOT/public/video/hero-poster.jpg" >/dev/null
  else
    resize "$NOTIONS/MKG_5061.jpg" "$ROOT/public/video/hero-poster.jpg"
  fi
fi

# Handover portrait film — trim with avconvert (macOS) or ffmpeg
encode_handover_film() {
  local src="$1"
  local dest="$ROOT/public/video/handover.mp4"
  local tmp_out="$TMP/handover-encode.mp4"

  if command -v ffmpeg >/dev/null 2>&1; then
    ffmpeg -y -hide_banner -loglevel error \
      -ss "$HANDOVER_START_S" -t "$HANDOVER_DURATION_S" -i "$src" \
      -vf "scale=720:-2" -c:v libx264 -preset slow -crf 28 -an -movflags +faststart \
      "$tmp_out"
    cp "$tmp_out" "$dest"
    echo "  handover.mp4 via ffmpeg ($(du -h "$dest" | awk '{print $1}'))"
    return 0
  fi

  if command -v avconvert >/dev/null 2>&1; then
    # PresetMediumQuality keeps portrait under ~2MB for a 14s loop
    avconvert \
      --source "$src" \
      --output "$tmp_out" \
      --preset PresetMediumQuality \
      --start "$HANDOVER_START_S" \
      --duration "$HANDOVER_DURATION_S" \
      --replace \
      --progress 2>&1 | tail -3
    # avconvert may write .m4v / .mov depending on preset — normalize to mp4
    if [[ -f "$tmp_out" ]]; then
      cp "$tmp_out" "$dest"
    elif [[ -f "${tmp_out%.mp4}.m4v" ]]; then
      cp "${tmp_out%.mp4}.m4v" "$dest"
    elif [[ -f "${tmp_out%.mp4}.mov" ]]; then
      cp "${tmp_out%.mp4}.mov" "$dest"
    else
      echo "WARNING: avconvert produced no output — copying source trim unavailable" >&2
      return 1
    fi
    echo "  handover.mp4 via avconvert ($(du -h "$dest" | awk '{print $1}'))"
    return 0
  fi

  echo "WARNING: neither ffmpeg nor avconvert found — skip handover film" >&2
  return 1
}

echo "Encoding handover film..."
if [[ -f "$HANDOVER_VIDEO_SRC" ]]; then
  encode_handover_film "$HANDOVER_VIDEO_SRC" || true
elif [[ -f "$VIDEO_FALLBACK" ]]; then
  encode_handover_film "$VIDEO_FALLBACK" || true
fi

# Poster from living-room still (not nameplate)
if [[ -f "$NOTIONS/MKG_5108.jpg" ]]; then
  resize "$NOTIONS/MKG_5108.jpg" "$ROOT/public/video/handover-poster.jpg"
  echo "  handover-poster.jpg from MKG_5108"
fi

echo "Importing interior lookbook..."
LOOKBOOK_IDS=(
  MKG_5061 MKG_5068 MKG_5073 MKG_5076 MKG_5083
  MKG_5108 MKG_5115 MKG_5121 MKG_5125 MKG_5129
  MKG_5134 MKG_5137 MKG_5140 MKG_5145 MKG_5147
  MKG_5151 MKG_5158 MKG_5161 MKG_5162 MKG_5165
  MKG_5170 MKG_5173 MKG_5175 MKG_5179 MKG_5182
  MKG_5185 MKG_5190
)
for id in "${LOOKBOOK_IDS[@]}"; do
  if [[ -f "$NOTIONS/${id}.jpg" ]]; then
    resize "$NOTIONS/${id}.jpg" "$ROOT/public/images/lookbook/${id}.jpg"
  fi
done
echo "  lookbook: $(ls -1 "$ROOT/public/images/lookbook" 2>/dev/null | wc -l | tr -d ' ') images"

if [[ -f "$BHATIYAWALA/E_MKGs_HR-1.JPG" ]]; then
  resize "$BHATIYAWALA/E_MKGs_HR-1.JPG" "$ROOT/public/images/hero-reveal.jpg"
fi
if [[ -f "$BHATIYAWALA/E_MKGs_HR-10.JPG" ]]; then
  resize "$BHATIYAWALA/E_MKGs_HR-10.JPG" "$ROOT/public/images/hero-bg.jpg"
elif [[ -f "$BHATIYAWALA/E_MKGs_HR-5.JPG" ]]; then
  resize "$BHATIYAWALA/E_MKGs_HR-5.JPG" "$ROOT/public/images/hero-bg.jpg"
fi

resize "$NOTIONS/MKG_5115.jpg" "$ROOT/public/images/about/about-primary.jpg"
resize "$NOTIONS/MKG_5137.jpg" "$ROOT/public/images/about/about-secondary.jpg"

if [[ -f "$HUSSAIN_PHOTO" ]]; then
  crop_portrait "$HUSSAIN_PHOTO" "$ROOT/public/images/team/hussain-kaydawala.jpg"
fi
if [[ -f "$TALIB_PHOTO" ]]; then
  crop_portrait "$TALIB_PHOTO" "$ROOT/public/images/team/talib-jiniya.jpg"
fi

HAKIMI_404="${HAKIMI_404:-/Users/amici/Downloads/Hakimi 404}"
HAKIMI_504="${HAKIMI_504:-/Users/amici/Downloads/Hakimi 504 2}"

resize "$PINNACLE_DATA/Bhatiyawala residence/Bhatiyawala residence/E_MKGs_HR-1.JPG" "$ROOT/public/images/projects/bhatiyawala-residence-01.jpg"
# Hub cover for Hakimi Tower (units 404 / 504 are separate Interior projects).
if [[ -f "$PINNACLE_DATA/Hakimi 504/Hakimi 504/E_MKGs_HR-1.jpg" ]]; then
  resize "$PINNACLE_DATA/Hakimi 504/Hakimi 504/E_MKGs_HR-1.jpg" "$ROOT/public/images/projects/hakimi-tower-01.jpg"
fi
resize "$PINNACLE_DATA/Haidery/Haidery/E_MKGs_HR-24.jpg" "$ROOT/public/images/projects/haidery-01.jpg"
resize "$PINNACLE_DATA/Taheri hall/Taheri hall/E_MKGs_LR-8.JPG" "$ROOT/public/images/projects/taheri-hall-01.jpg"
resize "$INDUSTRIAL_SHOOTS/DJI_0744.JPG" "$ROOT/public/images/projects/industrial-projects-01.jpg"
cp "$ROOT/public/images/projects/industrial-projects-01.jpg" "$ROOT/public/images/projects/industrial-documentation-01.jpg"

echo "Importing project galleries..."
import_gallery "$PINNACLE_DATA/Bhatiyawala residence/Bhatiyawala residence" "bhatiyawala-residence"
if [[ -d "$HAKIMI_404" ]]; then
  import_gallery "$HAKIMI_404" "hakimi-404"
  # Living room cover (sorted MKG_5108 ≈ 06 after alphabetical MKG_* import).
  if [[ -f "$ROOT/public/images/projects/hakimi-404/06.jpg" ]]; then
    cp "$ROOT/public/images/projects/hakimi-404/06.jpg" "$ROOT/public/images/projects/hakimi-404-01.jpg"
  fi
fi
if [[ -d "$HAKIMI_504" ]]; then
  import_gallery "$HAKIMI_504" "hakimi-504"
  # Full living-room cover (sorted E_MKGs_HR-12 ≈ 12).
  if [[ -f "$ROOT/public/images/projects/hakimi-504/12.jpg" ]]; then
    cp "$ROOT/public/images/projects/hakimi-504/12.jpg" "$ROOT/public/images/projects/hakimi-504-01.jpg"
  fi
fi
import_gallery "$PINNACLE_DATA/Haidery/Haidery" "haidery-tower"
import_gallery "$PINNACLE_DATA/Taheri hall/Taheri hall" "taheri-hall"

# Finished shed first, then frame progress, then solar roofs from the same shoot.
INDUSTRIAL_GALLERY=(
  DJI_0744.JPG
  DJI_0743.JPG
  DJI_0742.JPG
  DJI_0745.JPG
  DJI_0713.JPG
  DJI_0715.JPG
  DJI_0718.JPG
  DJI_0722.JPG
  DJI_0729.JPG
  DJI_0731.JPG
  DJI_0732.JPG
  DJI_0735.JPG
  DJI_0736.JPG
  DJI_0738.JPG
  DJI_0746.JPG
  DJI_0749.JPG
  DJI_0751.JPG
)
INDUSTRIAL_STRIP=(
  DJI_0744.JPG
  DJI_0743.JPG
  DJI_0742.JPG
  DJI_0745.JPG
  DJI_0713.JPG
  DJI_0715.JPG
  DJI_0746.JPG
  DJI_0729.JPG
)

industrial_gallery_dir="$ROOT/public/images/projects/industrial-documentation"
rm -rf "$industrial_gallery_dir"
mkdir -p "$industrial_gallery_dir"
industrial_index=1
for file in "${INDUSTRIAL_GALLERY[@]}"; do
  src="$INDUSTRIAL_SHOOTS/$file"
  if [[ ! -f "$src" ]]; then
    echo "ERROR missing industrial still: $src" >&2
    exit 1
  fi
  resize "$src" "$industrial_gallery_dir/$(printf '%02d' "$industrial_index").jpg"
  industrial_index=$((industrial_index + 1))
done
echo "  gallery industrial-documentation: $((industrial_index - 1)) images"

industrial_index=1
for file in "${INDUSTRIAL_STRIP[@]}"; do
  src="$INDUSTRIAL_SHOOTS/$file"
  if [[ ! -f "$src" ]]; then
    echo "ERROR missing industrial strip still: $src" >&2
    exit 1
  fi
  resize "$src" "$ROOT/public/images/industrial/industrial-$(printf '%02d' "$industrial_index").jpg"
  industrial_index=$((industrial_index + 1))
done
echo "  industrial strip: $((industrial_index - 1)) images"

cp "$PINNACLE_DATA/3d's/Bhatiyawala Residence.pdf" "$ROOT/public/documents/bhatiyawala-residence.pdf" 2>/dev/null || true
if [[ -f "$PINNACLE_DATA/3d's/2025_08_24_Hakimi Tower_Dahod.pdf" ]]; then
  cp "$PINNACLE_DATA/3d's/2025_08_24_Hakimi Tower_Dahod.pdf" "$ROOT/public/documents/hakimi-tower-dahod.pdf"
elif [[ -f "$PINNACLE_DATA/3d's/2024_08_12_Hakimi Tower_Dahod.pdf" ]]; then
  cp "$PINNACLE_DATA/3d's/2024_08_12_Hakimi Tower_Dahod.pdf" "$ROOT/public/documents/hakimi-tower-dahod.pdf"
fi
cp "$PINNACLE_DATA/3d's/2024_08_12_Haidery Tower_Dahod.pdf" "$ROOT/public/documents/haidery-tower-dahod.pdf" 2>/dev/null || true
cp "$PINNACLE_DATA/3d's/Taheri hall Residence.pdf" "$ROOT/public/documents/taheri-hall-residence.pdf" 2>/dev/null || true

# Rasterize 3D PDFs into flip-book page images (requires pymupdf in .venv-img).
extract_render_pages() {
  local pdf="$1"
  local slug="$2"
  local dest="$ROOT/public/images/renders/$slug"
  [[ -f "$pdf" ]] || return 0
  mkdir -p "$dest"
  rm -f "$dest"/*.jpg

  local py="$ROOT/.venv-img/bin/python"
  if [[ ! -x "$py" ]]; then
    py="python3"
  fi

  PYTHONPATH="$ROOT/.venv-img${PYTHONPATH:+:$PYTHONPATH}" "$py" - "$pdf" "$dest" <<'PY'
import sys
from pathlib import Path

try:
    import pymupdf as fitz
except ImportError:
    try:
        import fitz
    except ImportError:
        print("WARNING: pymupdf not installed — skip render extract", file=sys.stderr)
        print("  pip install --target .venv-img pymupdf", file=sys.stderr)
        sys.exit(0)

pdf, dest = Path(sys.argv[1]), Path(sys.argv[2])
doc = fitz.open(pdf)
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    out = dest / f"{i + 1:02d}.jpg"
    pix.save(str(out), output="jpeg", jpg_quality=85)
print(f"  renders {dest.name}: {len(doc)} pages")
PY
}

echo "Extracting 3D render flip-book pages..."
mkdir -p "$ROOT/public/images/renders"
extract_render_pages "$ROOT/public/documents/bhatiyawala-residence.pdf" "bhatiyawala-residence"
extract_render_pages "$ROOT/public/documents/hakimi-tower-dahod.pdf" "hakimi-tower"
extract_render_pages "$ROOT/public/documents/haidery-tower-dahod.pdf" "haidery-tower"
extract_render_pages "$ROOT/public/documents/taheri-hall-residence.pdf" "taheri-hall"

rm -rf "$TMP"
echo "Assets imported to $ROOT/public"
