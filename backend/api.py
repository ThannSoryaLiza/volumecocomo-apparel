from __future__ import annotations

import logging
import os
import re
from contextlib import closing
from pathlib import Path
from typing import Any

import pyodbc
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


ROOT = Path(__file__).resolve().parents[1]
BACKEND_ROOT = Path(__file__).resolve().parent
IMAGE_ROOT = ROOT / "public" / "images"
load_dotenv(BACKEND_ROOT / ".env")

logger = logging.getLogger(__name__)
app = FastAPI(title="Vulomecocomo Print Catalog API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8080"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

SQL = """
SELECT
    rg.style AS PrintNo,
    rg.color AS color,
    rg.RegisterNo AS RegisterNo,
    rg.ApplyNo AS ApplyNo,
    pp.print_cat AS print_cat,
    pp.customer AS customer,
    pp.supplier AS supplier,
    pp.image AS image,
    pp.garment_type AS garment_type,
    cg.descript AS descript
FROM v_print_pattern_register_no rg
LEFT JOIN print_pattern pp WITH (NOLOCK)
    ON rg.style = pp.printno AND rg.color = pp.color
LEFT JOIN code_garmenttype cg WITH (NOLOCK)
    ON cg.code = pp.garment_type
WHERE ISNULL(pp.printno, '') <> ''
-- AND cg.descript LIKE '%SUBLIM%'
"""


class PrintDesign(BaseModel):
    printId: str
    color: str
    garment: str
    category: str
    image: str
    alt: str


def _text(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, bytes):
        return value.decode("utf-8", errors="replace").strip()
    return str(value).strip()


def _safe_slug(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]+", "-", value).strip("-")


def _image_path(value: Any, print_no: str, print_id: str) -> str:
    raw_image = _text(value).replace("\\", "/")
    if raw_image.startswith("/images/") and ".." not in raw_image.split("/"):
        return raw_image

    filename = Path(raw_image).name
    if filename and (IMAGE_ROOT / filename).is_file():
        return f"/images/{filename}"

    return f"/images/{_safe_slug(print_no) or print_id}.webp"


def _build_catalog(rows: list[dict[str, Any]]) -> list[PrintDesign]:
    catalog: list[PrintDesign] = []
    seen_pairs: dict[tuple[str, str], PrintDesign] = {}
    seen_ids: set[str] = set()

    for row_number, row in enumerate(rows, start=1):
        print_no = _text(row.get("PrintNo"))
        color = _text(row.get("color"))
        category = _text(row.get("print_cat"))
        garment = _text(row.get("descript"))
        if not all((print_no, color, category, garment)):
            raise ValueError(
                f"Print query row {row_number} is missing PrintNo, color, print_cat, or garment description"
            )

        pair = (print_no.casefold(), color.casefold())
        print_id = _safe_slug(print_no)
        if not print_id:
            raise ValueError(f"Print query row {row_number} has an invalid PrintNo")

        previous = seen_pairs.get(pair)
        if previous:
            candidate_image = _image_path(row.get("image"), print_no, previous.printId)
            if (
                previous.color != color
                or previous.garment != garment
                or previous.category != category
                or previous.image != candidate_image
            ):
                raise ValueError(
                    f"Print query row {row_number} conflicts with another record for the same print and color"
                )
            continue

        if print_id.casefold() in seen_ids:
            print_id = f"{print_id}-{_safe_slug(color)}"
        if not print_id or print_id.casefold() in seen_ids:
            raise ValueError(
                f"Print query row {row_number} does not have a unique print/color identifier"
            )

        record = PrintDesign(
            printId=print_id,
            color=color,
            garment=garment,
            category=category,
            image=_image_path(row.get("image"), print_no, print_id),
            alt=f"Print {print_no} in {color}",
        )
        seen_pairs[pair] = record
        seen_ids.add(print_id.casefold())
        catalog.append(record)

    if not catalog:
        raise ValueError("The print query returned no usable print records")
    return catalog


def _connection_string() -> str:
    required = ("DB_DRIVER", "DB_SERVER", "DB_DATABASE", "DB_TRUSTED_CONNECTION")
    missing = [key for key in required if not os.getenv(key)]
    if missing:
        raise RuntimeError(f"Missing required environment variables: {', '.join(missing)}")

    def quoted(value: str) -> str:
        return "{" + value.replace("}", "}}") + "}"

    trusted = os.environ["DB_TRUSTED_CONNECTION"].strip().lower() in {"yes", "true", "1"}
    parts = [
        f"DRIVER={quoted(os.environ['DB_DRIVER'])}",
        f"SERVER={quoted(os.environ['DB_SERVER'])}",
        f"DATABASE={quoted(os.environ['DB_DATABASE'])}",
        f"Trusted_Connection={'yes' if trusted else 'no'}",
    ]
    if not trusted:
        credentials = ("DB_USERNAME", "DB_PASSWORD")
        missing_credentials = [key for key in credentials if not os.getenv(key)]
        if missing_credentials:
            raise RuntimeError(
                f"Missing required environment variables: {', '.join(missing_credentials)}"
            )
        parts.extend(
            (
                f"UID={quoted(os.environ['DB_USERNAME'])}",
                f"PWD={quoted(os.environ['DB_PASSWORD'])}",
            )
        )
    return ";".join(parts) + ";"


def _fetch_prints() -> list[PrintDesign]:
    with closing(pyodbc.connect(_connection_string(), timeout=15, readonly=True)) as connection:
        cursor = connection.cursor()
        cursor.execute(SQL)
        columns = [column[0] for column in cursor.description]
        rows = [dict(zip(columns, row)) for row in cursor.fetchall()]
    return _build_catalog(rows)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/prints", response_model=list[PrintDesign])
def get_prints() -> list[PrintDesign]:
    try:
        return _fetch_prints()
    except RuntimeError as error:
        logger.error("Print database configuration is incomplete: %s", error)
        raise HTTPException(status_code=503, detail="Print database is not configured") from error
    except pyodbc.Error as error:
        logger.exception("Could not fetch print catalog from SQL Server")
        raise HTTPException(status_code=503, detail="Print database is unavailable") from error
    except ValueError as error:
        logger.exception("SQL Server returned invalid print catalog data")
        raise HTTPException(status_code=502, detail="Print catalog data is invalid") from error
