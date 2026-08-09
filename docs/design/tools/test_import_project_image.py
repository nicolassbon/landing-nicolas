import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from PIL import Image, PngImagePlugin


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "tools" / "import_project_image.py"


class ImportProjectImageCliTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp_dir.cleanup)
        self.root = Path(self.temp_dir.name)
        self.input_dir = self.root / "inputs"
        self.input_dir.mkdir()
        self.output_root = self.root / "output"

    def run_cli(self, *arguments: str) -> subprocess.CompletedProcess[str]:
        command = [
            sys.executable,
            str(SCRIPT),
            *arguments,
            "--output-root",
            str(self.output_root),
        ]
        return subprocess.run(command, capture_output=True, text=True, check=False)

    def create_image(
        self,
        filename: str,
        image_format: str = "PNG",
        size: tuple[int, int] = (100, 50),
        mode: str = "RGB",
        color: tuple[int, ...] = (20, 40, 80),
        **save_options: object,
    ) -> Path:
        path = self.input_dir / filename
        image = Image.new(mode, size, color)
        try:
            image.save(path, format=image_format, **save_options)
        finally:
            image.close()
        return path

    def read_manifest(self, project: str) -> dict[str, object]:
        path = self.output_root / project / "manifest.json"
        with path.open(encoding="utf-8") as manifest_file:
            return json.load(manifest_file)

    def test_creates_project_folder_and_manifest(self) -> None:
        input_path = self.create_image("dashboard.png")
        result = self.run_cli(
            "--project",
            "Budgeting",
            "--input",
            str(input_path),
            "--name",
            "Dashboard",
            "--alt",
            "Monthly dashboard",
        )

        self.assertEqual(result.returncode, 0, result.stderr)
        summary = json.loads(result.stdout)
        self.assertEqual(summary["project"], "budgeting")
        self.assertTrue((self.output_root / "budgeting" / "dashboard.png").is_file())
        manifest = self.read_manifest("budgeting")
        self.assertEqual(manifest["version"], 1)
        self.assertEqual(manifest["project"], "budgeting")
        self.assertEqual(manifest["images"][0]["id"], "dashboard")

    def test_reduces_large_image_while_preserving_proportion(self) -> None:
        input_path = self.create_image("large.png", size=(2560, 1440))
        result = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "large",
            "--alt",
            "Large screenshot",
            "--max-width",
            "1600",
        )

        self.assertEqual(result.returncode, 0, result.stderr)
        with Image.open(self.output_root / "budgeting" / "large.png") as output:
            self.assertEqual(output.size, (1600, 900))

    def test_never_enlarges_small_image(self) -> None:
        input_path = self.create_image("small.png", size=(800, 400))
        result = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "small",
            "--alt",
            "Small screenshot",
            "--max-width",
            "1920",
        )

        self.assertEqual(result.returncode, 0, result.stderr)
        with Image.open(self.output_root / "budgeting" / "small.png") as output:
            self.assertEqual(output.size, (800, 400))

    def test_converts_jpeg_and_webp_to_png(self) -> None:
        for image_format, extension in (("JPEG", "jpg"), ("WEBP", "webp")):
            with self.subTest(image_format=image_format):
                input_path = self.create_image(
                    f"source-{extension}.{extension}", image_format=image_format
                )
                result = self.run_cli(
                    "--project",
                    "budgeting",
                    "--input",
                    str(input_path),
                    "--name",
                    f"converted-{extension}",
                    "--alt",
                    "Converted screenshot",
                )

                self.assertEqual(result.returncode, 0, result.stderr)
                output_path = (
                    self.output_root / "budgeting" / f"converted-{extension}.png"
                )
                with Image.open(output_path) as output:
                    self.assertEqual(output.format, "PNG")

    def test_preserves_png_transparency(self) -> None:
        input_path = self.create_image(
            "transparent.png",
            size=(20, 20),
            mode="RGBA",
            color=(200, 100, 50, 0),
        )
        result = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "transparent",
            "--alt",
            "Transparent screenshot",
        )

        self.assertEqual(result.returncode, 0, result.stderr)
        with Image.open(self.output_root / "budgeting" / "transparent.png") as output:
            self.assertEqual(output.mode, "RGBA")
            self.assertEqual(output.getpixel((0, 0)), (200, 100, 50, 0))

    def test_removes_metadata_and_exif(self) -> None:
        metadata = PngImagePlugin.PngInfo()
        metadata.add_text("Comment", "private metadata")
        exif = Image.Exif()
        exif[0x0112] = 6
        input_path = self.create_image(
            "metadata.png",
            exif=exif.tobytes(),
            pnginfo=metadata,
            icc_profile=b"private icc profile",
        )
        result = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "metadata",
            "--alt",
            "Metadata screenshot",
        )

        self.assertEqual(result.returncode, 0, result.stderr)
        with Image.open(self.output_root / "budgeting" / "metadata.png") as output:
            self.assertFalse(output.getexif())
            self.assertNotIn("icc_profile", output.info)
            self.assertNotIn("xmp", output.info)
            self.assertNotIn("comment", output.info)

    def test_rejects_non_allowed_format(self) -> None:
        input_path = self.create_image("animated.gif", image_format="GIF")
        result = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "animated",
            "--alt",
            "Animated screenshot",
        )

        self.assertNotEqual(result.returncode, 0)
        self.assertIn("accepted formats", result.stderr)
        self.assertFalse(self.output_root.exists())

    def test_rejects_overwrite_without_force(self) -> None:
        input_path = self.create_image("dashboard.png")
        arguments = (
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "dashboard",
            "--alt",
            "Dashboard",
        )
        first = self.run_cli(*arguments)
        output_path = self.output_root / "budgeting" / "dashboard.png"
        original_bytes = output_path.read_bytes()
        second = self.run_cli(*arguments)

        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertNotEqual(second.returncode, 0)
        self.assertIn("--force", second.stderr)
        self.assertEqual(output_path.read_bytes(), original_bytes)

    def test_force_replaces_image_and_manifest_entry(self) -> None:
        first_input = self.create_image(
            "first.png", size=(100, 50), color=(255, 0, 0)
        )
        first = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(first_input),
            "--name",
            "dashboard",
            "--alt",
            "Old dashboard",
        )
        second_input = self.create_image(
            "second.png", size=(200, 100), color=(0, 0, 255)
        )
        second = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(second_input),
            "--name",
            "dashboard",
            "--alt",
            "New dashboard",
            "--force",
        )

        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertEqual(second.returncode, 0, second.stderr)
        with Image.open(self.output_root / "budgeting" / "dashboard.png") as output:
            self.assertEqual(output.size, (200, 100))
            self.assertEqual(output.getpixel((0, 0)), (0, 0, 255))
        manifest = self.read_manifest("budgeting")
        self.assertEqual(manifest["images"][0]["alt"], "New dashboard")
        self.assertEqual(manifest["images"][0]["source"]["filename"], "second.png")

    def test_normalizes_names_and_rejects_path_traversal_or_empty_names(self) -> None:
        input_path = self.create_image("screen.png")
        normalized = self.run_cli(
            "--project",
            "Mi Preguntados",
            "--input",
            str(input_path),
            "--name",
            "Results Final",
            "--alt",
            "Results screen",
        )
        traversal = self.run_cli(
            "--project",
            "../outside",
            "--input",
            str(input_path),
            "--name",
            "safe",
            "--alt",
            "Safe screen",
        )
        empty = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "!!!",
            "--alt",
            "Empty screen",
        )

        self.assertEqual(normalized.returncode, 0, normalized.stderr)
        self.assertTrue(
            (self.output_root / "mi-preguntados" / "results-final.png").is_file()
        )
        self.assertNotEqual(traversal.returncode, 0)
        self.assertIn("path separators", traversal.stderr)
        self.assertNotEqual(empty.returncode, 0)
        self.assertIn("empty after", empty.stderr)
        self.assertFalse((self.root / "outside").exists())

    def test_fails_safely_with_corrupt_manifest(self) -> None:
        input_path = self.create_image("dashboard.png")
        first = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "dashboard",
            "--alt",
            "Dashboard",
        )
        output_path = self.output_root / "budgeting" / "dashboard.png"
        original_bytes = output_path.read_bytes()
        manifest_path = self.output_root / "budgeting" / "manifest.json"
        manifest_path.write_text("{not valid json", encoding="utf-8")
        second = self.run_cli(
            "--project",
            "budgeting",
            "--input",
            str(input_path),
            "--name",
            "other",
            "--alt",
            "Other dashboard",
            "--force",
        )

        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertNotEqual(second.returncode, 0)
        self.assertIn("manifest is invalid", second.stderr)
        self.assertEqual(output_path.read_bytes(), original_bytes)
        self.assertEqual(manifest_path.read_text(encoding="utf-8"), "{not valid json")


if __name__ == "__main__":
    unittest.main()
