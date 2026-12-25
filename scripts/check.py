"""Verify the public profile without network access."""
from pathlib import Path
import re
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
pages = sorted(root.rglob("*.md"))
links = {}
for page in pages:
    text = page.read_text(encoding="utf-8")
    if not text.strip() or "![](" in text:
        raise ValueError(f"Empty page or missing alternative text in {page}")
    links[page] = set()
    for match in re.findall(r'\]\(([^)]+)\)|(?:src|srcset)="([^"]+)"', text):
        url = "".join(match)
        if url.startswith("https://"):
            continue
        target = (page.parent / url.split("#")[0]).resolve()
        if root not in target.parents or not target.is_file():
            raise ValueError(f"{page.name} has an invalid link to {url}")
        links[page].add(target)

pending = [root / "README.md"]
seen = set()
while pending:
    path = pending.pop()
    if path not in seen:
        seen.add(path)
        pending.extend(links.get(path, []))
for page in pages:
    if page not in seen:
        raise ValueError(f"No path to {page.name} from the profile")
for image in root.rglob("*.svg"):
    for node in ElementTree.parse(image).iter():
        if node.tag.split("}")[-1] in {"script", "foreignObject", "image"}:
            raise ValueError(f"Non-local SVG content in {image.name}")
        for key, value in node.attrib.items():
            if key.endswith("href") and not value.startswith("#"):
                raise ValueError(f"Unexpected dependency in {image.name}")
print(f"{len(pages)} pages, {len(seen)} reachable local files")
