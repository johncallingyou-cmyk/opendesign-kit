#!/usr/bin/env python3
"""Dependency-free smoke checks for local HTML links, anchors, and IDs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
# GitHub Pages serves this repository beneath /opendesign-kit/.
SITE_BASE_PATH = "/opendesign-kit/"
HTML_FILES = sorted(ROOT.rglob("*.html"))
ERRORS = []

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []
        self.errors = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.errors.append(f"duplicate id {element_id!r}")
            self.ids.add(element_id)
        for attr in ("href", "src"):
            value = attrs.get(attr)
            if value:
                self.links.append((tag, attr, value))

pages = {}
for path in HTML_FILES:
    parser = PageParser()
    try:
        parser.feed(path.read_text(encoding="utf-8"))
        parser.close()
    except (OSError, UnicodeError) as exc:
        ERRORS.append(f"{path.relative_to(ROOT)}: cannot read HTML ({exc})")
        continue
    pages[path.resolve()] = parser
    ERRORS.extend(f"{path.relative_to(ROOT)}: {error}" for error in parser.errors)

for source, parser in pages.items():
    for tag, attr, raw in parser.links:
        value = raw.strip()
        if not value or value.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
            continue
        parts = urlsplit(value)
        if parts.scheme or parts.netloc:
            continue
        target_text = unquote(parts.path)
        if target_text.startswith(SITE_BASE_PATH):
            target_text = target_text[len(SITE_BASE_PATH):]
            target = (ROOT / target_text).resolve() if target_text else ROOT
        elif target_text.startswith("/"):
            target = (ROOT / target_text.lstrip("/")).resolve()
        else:
            target = (source.parent / target_text).resolve() if target_text else source
        if not target.exists():
            ERRORS.append(f"{source.relative_to(ROOT)}: broken {attr}={raw!r}")
            continue
        if parts.fragment and target.suffix.lower() == ".html" and target.resolve() in pages:
            fragment = unquote(parts.fragment)
            if fragment and fragment not in pages[target.resolve()].ids:
                ERRORS.append(f"{source.relative_to(ROOT)}: missing anchor #{fragment} in {target.relative_to(ROOT)}")

if not HTML_FILES:
    ERRORS.append("no HTML files found")

if ERRORS:
    print("Site validation failed:")
    for error in ERRORS:
        print(f"- {error}")
    sys.exit(1)

print(f"Site validation passed: {len(HTML_FILES)} HTML files checked; local links and IDs are valid.")
