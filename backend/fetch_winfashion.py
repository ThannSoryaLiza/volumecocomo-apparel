"""Export the buyer-safe Winfashion inventory to the website's public data file.

Configure WINFASHION_SERVER, WINFASHION_DATABASE, WINFASHION_USER, and
WINFASHION_PASSWORD in the environment before running this script.
"""

from __future__ import annotations

import json
import os
import shutil
from pathlib import Path

import pytds


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "data" / "winfashion-stock.json"
IMAGE_OUTPUT = ROOT / "public" / "images" / "winfashion"

SQL = """
SELECT
    RTRIM(style) AS style,
    RTRIM(color) AS color,
    SUM(total_balance) AS total_balance,
    SUM(CASE WHEN gw_qty = 0 THEN 0.25 ELSE gw_qty END * total_balance) AS kg
FROM v_actual_garment
GROUP BY style, color
HAVING SUM(total_balance) > 0
ORDER BY style, color
"""


def image_url(style: str, color: str) -> str | None:
    """Copy a matching factory photo to the site's public image folder if available."""
    image_root = os.getenv("WINFASHION_IMAGE_ROOT")
    if not image_root:
        return None

    filename = f"{style.strip()}_{color.strip()}.jpg"
    source = Path(image_root) / filename
    if not source.is_file():
        return None

    IMAGE_OUTPUT.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, IMAGE_OUTPUT / filename)
    return f"/images/winfashion/{filename}"


def main() -> None:
    required = ("WINFASHION_SERVER", "WINFASHION_DATABASE", "WINFASHION_USER", "WINFASHION_PASSWORD")
    missing = [key for key in required if not os.getenv(key)]
    if missing:
        raise SystemExit(f"Missing required environment variables: {', '.join(missing)}")

    server_setting = os.environ["WINFASHION_SERVER"]
    server, separator, port_setting = server_setting.partition(",")
    port = int(port_setting) if separator else 308

    with pytds.connect(
        server=server,
        port=port,
        database=os.environ["WINFASHION_DATABASE"],
        user=os.environ["WINFASHION_USER"],
        password=os.environ["WINFASHION_PASSWORD"],
        timeout=30,
        login_timeout=15,
        readonly=True,
        as_dict=True,
    ) as connection:
        cursor = connection.cursor()
        cursor.execute(SQL)
        rows = cursor.fetchall()

    products = [
        {
            "style": str(row["style"] or "").strip(),
            "color": str(row["color"] or "").strip(),
            "availableQty": int(row["total_balance"] or 0),
            "weightKg": round(float(row["kg"] or 0), 3),
            "image": image_url(str(row["style"] or ""), str(row["color"] or "")),
        }
        for row in rows
    ]

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Exported {len(products)} public inventory rows to {OUTPUT}")


if __name__ == "__main__":
    main()
