#!/usr/bin/env python3
"""Import and normalize a project screenshot into a clean PNG source asset."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import tempfile
import unicodedata
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps
from PIL.Image import UnidentifiedImageError


ALLOWED_FORMATS = {"PNG", "JPEG", "WEBP"}
DEFAULT_MAX_WIDTH = 1920
REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT_ROOT = REPO_ROOT / "src" / "assets" / "projects"


class ImportErrorMessage(Exception):
    """An actionable user-facing validation or processing error."""


def non_empty_text(value: str) -> str:
    if not value.strip():
        raise argparse.ArgumentTypeError("value must not be empty")
    return value


def positive_int(value: str) -> int:
    try:
        parsed = int(value)
    except ValueError as error:
        raise argparse.ArgumentTypeError("must be a positive integer") from error
    if parsed <= 0:
        raise argparse.ArgumentTypeError("must be a positive integer")
    return parsed


def normalize_slug(value: str, field_name: str) -> str:
    """Return a safe kebab-case path segment or raise an actionable error."""
    raw = value.strip()
    if not raw:
        raise ImportErrorMessage(f"{field_name} must not be empty")
    if "\x00" in raw:
        raise ImportErrorMessage(f"{field_name} contains an invalid null byte")
    if "/" in raw or "\\" in raw:
        raise ImportErrorMessage(
            f"{field_name} must be a single name without path separators"
        )

    ascii_text = (
        unicodedata.normalize("NFKD", raw)
        .encode("ascii", "ignore")
        .decode("ascii")
        .casefold()
    )
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")
    if not slug:
        raise ImportErrorMessage(
            f"{field_name} is empty after kebab-case normalization"
        )
    return slug


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Import a project screenshot as a clean, optimized PNG source."
    )
    parser.add_argument("--project", required=True, help="Project name")
    parser.add_argument(
        "--input", required=True, type=non_empty_text, help="Input PNG, JPEG, or WebP"
    )
    parser.add_argument("--name", required=True, help="Semantic image name")
    parser.add_argument("--alt", required=True, type=non_empty_text)
    parser.add_argument("--caption")
    parser.add_argument(
        "--max-width",
        type=positive_int,
        default=DEFAULT_MAX_WIDTH,
        help=f"Maximum output width (default: {DEFAULT_MAX_WIDTH})",
    )
    parser.add_argument(
        "--output-root",
        type=non_empty_text,
        help="Output root (default: <repo-root>/src/assets/projects)",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Replace an existing image entry and PNG",
    )
    return parser


def read_manifest(path: Path, project: str) -> dict[str, Any]:
    if not path.exists():
        return {"version": 1, "project": project, "images": []}

    try:
        with path.open("r", encoding="utf-8") as manifest_file:
            manifest = json.load(manifest_file)
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as error:
        raise ImportErrorMessage(
            f"manifest is invalid or unreadable: {path}; no files were changed"
        ) from error

    validate_manifest(manifest, project, path)
    return manifest


def validate_manifest(manifest: Any, project: str, path: Path) -> None:
    if not isinstance(manifest, dict):
        raise ImportErrorMessage(
            f"manifest is invalid: expected a JSON object at {path}; no files were changed"
        )
    if manifest.get("version") != 1:
        raise ImportErrorMessage(
            f"manifest is invalid: expected version 1 at {path}; no files were changed"
        )
    if manifest.get("project") != project:
        raise ImportErrorMessage(
            f"manifest project does not match '{project}' at {path}; no files were changed"
        )
    images = manifest.get("images")
    if not isinstance(images, list):
        raise ImportErrorMessage(
            f"manifest is invalid: 'images' must be a list at {path}; no files were changed"
        )

    seen_ids: set[str] = set()
    for entry in images:
        if not isinstance(entry, dict):
            raise ImportErrorMessage(
                f"manifest is invalid: every image entry must be an object at {path}; "
                "no files were changed"
            )
        image_id = entry.get("id")
        if not isinstance(image_id, str) or not image_id:
            raise ImportErrorMessage(
                f"manifest is invalid: every image needs a non-empty id at {path}; "
                "no files were changed"
            )
        if image_id in seen_ids:
            raise ImportErrorMessage(
                f"manifest is invalid: duplicate image id '{image_id}' at {path}; "
                "no files were changed"
            )
        seen_ids.add(image_id)
        try:
            normalized_id = normalize_slug(image_id, "manifest image id")
        except ImportErrorMessage as error:
            raise ImportErrorMessage(
                f"manifest is invalid: {error}; no files were changed"
            ) from error
        if normalized_id != image_id:
            raise ImportErrorMessage(
                f"manifest is invalid: unsafe image id '{image_id}' at {path}; "
                "no files were changed"
            )

        image_file = entry.get("file")
        if image_file != f"{image_id}.png":
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' has an unexpected file at {path}; "
                "no files were changed"
            )
        if not isinstance(entry.get("alt"), str) or not entry["alt"].strip():
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' needs non-empty alt text at {path}; "
                "no files were changed"
            )
        if entry.get("caption") is not None and not isinstance(entry["caption"], str):
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' has an invalid caption at {path}; "
                "no files were changed"
            )
        for dimension_name in ("width", "height"):
            dimension = entry.get(dimension_name)
            if isinstance(dimension, bool) or not isinstance(dimension, int) or dimension <= 0:
                raise ImportErrorMessage(
                    f"manifest is invalid: image '{image_id}' has an invalid {dimension_name} "
                    f"at {path}; no files were changed"
                )

        source = entry.get("source")
        if not isinstance(source, dict):
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' needs source metadata at {path}; "
                "no files were changed"
            )
        if not isinstance(source.get("filename"), str) or not source["filename"]:
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' has invalid source filename at {path}; "
                "no files were changed"
            )
        source_filename = source["filename"]
        if (
            source_filename in {".", ".."}
            or "/" in source_filename
            or "\\" in source_filename
            or Path(source_filename).name != source_filename
        ):
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' has a path in source filename at {path}; "
                "no files were changed"
            )
        if source.get("format") not in ALLOWED_FORMATS:
            raise ImportErrorMessage(
                f"manifest is invalid: image '{image_id}' has an unsupported source format at "
                f"{path}; no files were changed"
            )
        for dimension_name in ("width", "height"):
            dimension = source.get(dimension_name)
            if isinstance(dimension, bool) or not isinstance(dimension, int) or dimension <= 0:
                raise ImportErrorMessage(
                    f"manifest is invalid: image '{image_id}' has an invalid source "
                    f"{dimension_name} at {path}; no files were changed"
                )


def open_and_normalize_image(
    input_path: Path, max_width: int
) -> tuple[Image.Image, str, tuple[int, int]]:
    try:
        with Image.open(input_path) as source:
            source_format = (source.format or "").upper()
            if source_format not in ALLOWED_FORMATS:
                allowed = ", ".join(("PNG", "JPEG", "WebP"))
                raise ImportErrorMessage(
                    f"unsupported image format '{source_format or 'unknown'}'; "
                    f"accepted formats are {allowed}"
                )

            oriented = ImageOps.exif_transpose(source)
            oriented.load()
            source_dimensions = oriented.size
            has_alpha = "A" in oriented.getbands() or "transparency" in oriented.info
            normalized = oriented.convert("RGBA" if has_alpha else "RGB")

    except ImportErrorMessage:
        raise
    except (UnidentifiedImageError, OSError, SyntaxError, ValueError) as error:
        raise ImportErrorMessage(
            f"could not read a valid PNG, JPEG, or WebP image: {input_path.name}"
        ) from error

    if normalized.width > max_width:
        resized_height = max(1, round(normalized.height * max_width / normalized.width))
        resized = normalized.resize(
            (max_width, resized_height), resample=Image.Resampling.LANCZOS
        )
        normalized.close()
        normalized = resized

    # Conversion can carry source metadata through Pillow's image info mapping.
    normalized.info.clear()

    return normalized, source_format, source_dimensions


def atomic_save_image(image: Image.Image, path: Path) -> None:
    temporary_path: Path | None = None
    try:
        descriptor, temporary_name = tempfile.mkstemp(
            dir=path.parent, prefix=f".{path.name}.", suffix=".tmp"
        )
        os.close(descriptor)
        temporary_path = Path(temporary_name)
        image.save(temporary_path, format="PNG", optimize=True)
        with temporary_path.open("rb") as image_file:
            os.fsync(image_file.fileno())
        os.replace(temporary_path, path)
        temporary_path = None
    except OSError as error:
        raise ImportErrorMessage(f"could not write output image '{path.name}'") from error
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def atomic_write_text(path: Path, content: str) -> None:
    temporary_path: Path | None = None
    try:
        descriptor, temporary_name = tempfile.mkstemp(
            dir=path.parent, prefix=f".{path.name}.", suffix=".tmp"
        )
        os.close(descriptor)
        temporary_path = Path(temporary_name)
        with temporary_path.open("w", encoding="utf-8", newline="\n") as manifest_file:
            manifest_file.write(content)
            manifest_file.flush()
            os.fsync(manifest_file.fileno())
        os.replace(temporary_path, path)
        temporary_path = None
    except OSError as error:
        raise ImportErrorMessage(f"could not write manifest '{path.name}'") from error
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def relative_or_absolute(path: Path) -> str:
    try:
        return path.relative_to(REPO_ROOT).as_posix()
    except ValueError:
        return str(path)


def import_project_image(args: argparse.Namespace) -> dict[str, Any]:
    project = normalize_slug(args.project, "project")
    image_id = normalize_slug(args.name, "name")
    input_path = Path(args.input).expanduser()
    if not input_path.is_file():
        raise ImportErrorMessage(f"input file does not exist or is not a regular file: {input_path}")

    output_root = (
        Path(args.output_root).expanduser().resolve()
        if args.output_root
        else DEFAULT_OUTPUT_ROOT
    )
    project_dir = output_root / project
    output_path = project_dir / f"{image_id}.png"
    manifest_path = project_dir / "manifest.json"

    manifest = read_manifest(manifest_path, project)
    existing_entry = next(
        (entry for entry in manifest["images"] if entry.get("id") == image_id), None
    )
    if not args.force and (existing_entry is not None or output_path.exists()):
        raise ImportErrorMessage(
            f"refusing to overwrite existing image '{image_id}'; use --force to replace it"
        )

    try:
        normalized, source_format, source_dimensions = open_and_normalize_image(
            input_path, args.max_width
        )
        try:
            project_dir.mkdir(parents=True, exist_ok=True)
        except OSError as error:
            raise ImportErrorMessage(
                f"could not create output directory for project '{project}'"
            ) from error

        entry = {
            "id": image_id,
            "file": f"{image_id}.png",
            "alt": args.alt,
            "caption": args.caption,
            "width": normalized.width,
            "height": normalized.height,
            "source": {
                "filename": input_path.name,
                "format": source_format,
                "width": source_dimensions[0],
                "height": source_dimensions[1],
            },
        }
        images = [
            candidate
            for candidate in manifest["images"]
            if candidate.get("id") != image_id
        ]
        images.append(entry)
        manifest["images"] = sorted(images, key=lambda candidate: candidate["id"])
        manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"

        atomic_save_image(normalized, output_path)
        atomic_write_text(manifest_path, manifest_text)
    finally:
        if "normalized" in locals():
            normalized.close()

    return {
        "project": project,
        "output": relative_or_absolute(output_path),
        "width": entry["width"],
        "height": entry["height"],
        "manifest": relative_or_absolute(manifest_path),
    }


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        result = import_project_image(args)
    except ImportErrorMessage as error:
        print(f"error: {error}", file=sys.stderr)
        return 1

    print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
