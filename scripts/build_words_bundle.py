#!/usr/bin/env python3

from __future__ import annotations

import json
from pathlib import Path


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    source = root / "package" / "contents" / "data" / "words.json"
    target = root / "package" / "contents" / "data" / "words.js"

    words = json.loads(source.read_text())
    target.write_text(
        ".pragma library\n\nvar WORDS = "
        + json.dumps(words, ensure_ascii=False, indent=4)
        + ";\n"
    )
    print(f"Wrote {len(words)} entries to {target}")


if __name__ == "__main__":
    main()
