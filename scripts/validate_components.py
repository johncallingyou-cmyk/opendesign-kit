#!/usr/bin/env python3
"""Static contract checks for the framework-free component library."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "src/components.js").read_text(encoding="utf-8")
CSS = (ROOT / "src/components.css").read_text(encoding="utf-8")
BUILDER = (ROOT / "figma/native-component-builder/code.js").read_text(encoding="utf-8")
PARITY = (ROOT / "documentation/COMPONENT-PARITY.md").read_text(encoding="utf-8")

exports = re.findall(r"export function\s+([A-Za-z_$][\w$]*)\s*\(", JS)
duplicates = sorted({name for name in exports if exports.count(name) > 1})
errors = []
if duplicates:
    errors.append("duplicate component exports: " + ", ".join(duplicates))
if len(exports) < 49:
    errors.append(f"expected at least 49 developer components, found {len(exports)}")

builder_families = re.findall(r'^\s*\["([^"]+)",\s*"[^"]+",\s*"[^"]+",', BUILDER, re.M)
if len(builder_families) < 49:
    errors.append(f"expected at least 49 native Figma builder families, found {len(builder_families)}")
if len(set(builder_families)) != len(builder_families):
    errors.append("duplicate native Figma builder family names")

for path in sorted((ROOT / "examples").rglob("*.html")):
    source = path.read_text(encoding="utf-8")
    for match in re.finditer(r"import\s*\{([^}]+)\}\s*from\s*['\"][^'\"]*components\.js['\"]", source, re.S):
        for raw in match.group(1).split(","):
            name = raw.strip().split(" as ")[0].strip()
            if name and name not in exports:
                errors.append(f"{path.relative_to(ROOT)} imports missing component export {name}")

if "@media(max-width:600px)" not in CSS and "@media (max-width:600px)" not in CSS:
    errors.append("component stylesheet is missing its narrow-screen responsive rules")
if "Code Connect" not in PARITY:
    errors.append("parity documentation must state Code Connect status")

if errors:
    print("Component contract validation failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print(f"Component contract passed: {len(exports)} JS exports, {len(builder_families)} native Figma builder families, examples imports valid.")
