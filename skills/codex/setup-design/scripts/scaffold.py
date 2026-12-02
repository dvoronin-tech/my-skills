#!/usr/bin/env python3
"""Copy the bundled React mockup template into an explicit target directory."""

import argparse
from pathlib import Path
from shutil import copyfileobj


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", type=Path, help="directory for the mockup project")
    args = parser.parse_args()
    target = args.target.expanduser().resolve()
    template = Path(__file__).resolve().parents[1] / "assets" / "frontend-template"
    files = sorted(path.relative_to(template) for path in template.rglob("*") if path.is_file())

    if target.exists() and not target.is_dir():
        parser.exit(1, f"Target is not a directory: {target}\n")

    conflicts = set()
    for path in files:
        output = target / path
        if output.exists() or output.is_symlink():
            conflicts.add(output)
        for parent in output.parents:
            if parent == target:
                break
            if parent.is_symlink() or (parent.exists() and not parent.is_dir()):
                conflicts.add(parent)
    if conflicts:
        paths = "\n".join(str(path) for path in sorted(conflicts))
        parser.exit(1, f"Template conflicts, no files copied:\n{paths}\n")

    for path in files:
        output = target / path
        output.parent.mkdir(parents=True, exist_ok=True)
        with (template / path).open("rb") as source, output.open("xb") as destination:
            copyfileobj(source, destination)


if __name__ == "__main__":
    main()
