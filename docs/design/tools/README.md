# Project Image Importer

A standalone Python 3 CLI for importing project screenshots as clean PNG source assets. It is independent of the future Astro frontend and writes to `src/assets/projects/<project>/` by default.

## Quick Path

1. Create a virtual environment outside this workspace.
2. Install `tools/requirements.txt`.
3. Run the importer and inspect the generated manifest.

```bash
python3 -m venv /tmp/landing-nicolas-image-venv
source /tmp/landing-nicolas-image-venv/bin/activate
python -m pip install -r tools/requirements.txt

python tools/import_project_image.py \
  --project budgeting \
  --input "/path/to/dashboard.png" \
  --name dashboard \
  --alt "Monthly Budgeting dashboard"
```

The command prints compact JSON with the normalized project, output path, dimensions, and manifest path.

## Examples

```bash
python tools/import_project_image.py \
  --project budgeting \
  --input "/path/to/budgeting-dashboard.png" \
  --name dashboard \
  --alt "Monthly Budgeting dashboard" \
  --caption "Budget overview"

python tools/import_project_image.py \
  --project nido \
  --input "/path/to/nido-home.webp" \
  --name home \
  --alt "Nido home page"

python tools/import_project_image.py \
  --project "Mi Preguntados" \
  --input "/path/to/quiz-results.jpg" \
  --name "Results final" \
  --alt "Mi Preguntados results screen"
```

## Options

| Option | Required | Description |
|---|---:|---|
| `--project` | Yes | Human-readable project name; normalized to safe kebab-case. |
| `--input` | Yes | PNG, JPEG, or WebP input file. |
| `--name` | Yes | Semantic image id; normalized to safe kebab-case. |
| `--alt` | Yes | Non-empty accessibility text. |
| `--caption` | No | Optional caption stored in the manifest. |
| `--max-width` | No | Positive maximum width; default is `1920`. Images are never enlarged or cropped. |
| `--output-root` | No | Custom output root; default is `src/assets/projects` from the workspace root. |
| `--force` | No | Replace the image and manifest entry with the same id. |

Without `--force`, the tool never overwrites an existing PNG or entry. Existing corrupt or mismatched manifests always stop the operation before any file is changed. Input files remain untouched.

## Output

```text
src/assets/projects/
└── budgeting/
    ├── dashboard.png
    └── manifest.json
```

The manifest is versioned, deterministic, sorted by image id, and contains only project-relative output data. The source metadata stores the input filename and real Pillow format, dimensions, alt text, and optional caption. EXIF, XMP, ICC, and other unnecessary metadata are removed from the PNG.

## Why PNG Sources

The importer produces clean lossless PNG sources because screenshots are raster images. Astro can generate AVIF, WebP, and responsive `srcset` variants during the build through its Picture/image pipeline. SVG is intentionally out of scope: converting a screenshot to SVG does not preserve the captured raster pixels and adds no value for these assets.

## Privacy

Use fictitious or sanitized data in screenshots. Do not import images containing real email addresses, access tokens, private financial information, customer data, or other secrets.

## Verification

```bash
python -m py_compile tools/import_project_image.py tools/test_import_project_image.py
python -m unittest discover -s tools -p 'test_*.py' -v
```
