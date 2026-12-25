"""Build a reverse index from a JSON object of note IDs and outgoing IDs."""
import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path


def index(notes):
    """Resolve exact IDs. Preserve missing targets separately, including their readers."""
    if not isinstance(notes, dict):
        raise ValueError("expected an object mapping note IDs to arrays")
    incoming = {key: set() for key in notes}
    missing = defaultdict(set)
    for source, links in notes.items():
        if not isinstance(source, str) or not source.strip() or not isinstance(links, list):
            raise ValueError("each non-empty note ID needs an array of links")
        for target in links:
            if not isinstance(target, str) or not target.strip():
                raise ValueError(f"{source!r} contains an invalid target ID")
            if source == target:
                continue
            table = incoming if target in notes else missing
            table[target].add(source)
    return {label: {key: sorted(group[key]) for key in sorted(group)}
            for label, group in (("incoming", incoming), ("missing", missing))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--strict", action="store_true", help="exit 1 on unresolved links")
    args = parser.parse_args()
    try:
        result = index(json.loads(args.path.read_text(encoding="utf-8")))
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return int(args.strict and bool(result["missing"]))


if __name__ == "__main__":
    sys.exit(main())
