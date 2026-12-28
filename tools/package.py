"""Build the unpacked Chrome distribution with Python 3, without npm."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
dist = root / "dist"
dist.mkdir(exist_ok=True)
target = dist / "oxford-wordlist.zip"

# Ship only runtime files and the license. Exclude developer files and local data.
files = {"manifest.json", "LICENSE", "third_party/ECDICT-LICENSE.txt", *manifest["icons"].values()}
for locale in ("en", "zh_CN", "zh_TW"):
    files.add(f"_locales/{locale}/messages.json")
for script in manifest["content_scripts"]:
    files.update(script["css"])
    files.update(script["js"])

with ZipFile(target, "w") as archive:
    for name in sorted(files):
        path = (root / name).resolve()
        if root not in path.parents or path.relative_to(root).as_posix() != name:
            raise ValueError(f"Unexpected extension path {name!r}")
        # Stable timestamps and permissions allow repeatable builds.
        info = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED)

print(f"Packaged v{manifest['version']} in {target.relative_to(root)}")
