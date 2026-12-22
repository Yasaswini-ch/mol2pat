"""Check a reported-endpoint file, as 06 checks a curve file.

    python scripts/07_check_endpoints.py data/profiles/PILOT_endpoints.csv

Errors mean the file must not be used. Warnings mean read that row again.
Part of D-056 and, like the rest of it, read by nothing else yet.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from mol2pat.data import PROFILES                                    # noqa: E402
from mol2pat.endpoints import (endpoint_errors, endpoint_warnings,   # noqa: E402
                               load_endpoints)


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else PROFILES / "endpoints.csv"
    frame = load_endpoints(target)
    print(f"{target}: {len(frame)} compound(s)")

    errors = endpoint_errors(frame)
    warnings = endpoint_warnings(frame)
    for error in errors:
        print(f"  ERROR {error}")
    for warning in warnings:
        print(f"  WARN  {warning}")

    if errors:
        print(f"\nNOT USABLE: {len(errors)} error(s).")
        return 1
    print(f"\nOK with {len(warnings)} warning(s) to look at."
          if warnings else "\nOK.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
