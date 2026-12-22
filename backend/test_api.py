import os
import unittest
from unittest.mock import patch

import pyodbc
from fastapi import HTTPException

from backend import api


class PrintCatalogTests(unittest.TestCase):
    def test_build_catalog_deduplicates_and_excludes_internal_fields(self) -> None:
        rows = [
            {
                "PrintNo": "P-01",
                "color": "Blue",
                "print_cat": "Floral",
                "descript": "Dress",
                "image": "/images/P-01.webp",
                "RegisterNo": "private",
                "ApplyNo": "private",
                "customer": "private",
                "supplier": "private",
            },
            {
                "PrintNo": "P-01",
                "color": "Blue",
                "print_cat": "Floral",
                "descript": "Dress",
                "image": "/images/P-01.webp",
                "RegisterNo": "another",
                "ApplyNo": "another",
            },
            {
                "PrintNo": "P-01",
                "color": "Red",
                "print_cat": "Floral",
                "descript": "Dress",
                "image": "/images/P-01.webp",
            },
        ]

        catalog = api._build_catalog(rows)

        self.assertEqual([print.printId for print in catalog], ["P-01", "P-01-Red"])
        self.assertEqual(
            set(catalog[0].model_dump()),
            {"printId", "color", "garment", "category", "image", "alt"},
        )

    def test_build_catalog_rejects_conflicting_duplicate(self) -> None:
        rows = [
            {"PrintNo": "P-01", "color": "Blue", "print_cat": "Floral", "descript": "Dress"},
            {"PrintNo": "P-01", "color": "Blue", "print_cat": "Geometric", "descript": "Dress"},
        ]

        with self.assertRaisesRegex(ValueError, "conflicts"):
            api._build_catalog(rows)

    def test_connection_string_uses_sql_auth_settings(self) -> None:
        settings = {
            "DB_DRIVER": "SQL Server Native Client 10.0",
            "DB_SERVER": "db.example",
            "DB_DATABASE": "PrintDb",
            "DB_TRUSTED_CONNECTION": "no",
            "DB_USERNAME": "readonly",
            "DB_PASSWORD": "test-secret",
        }
        with patch.dict(os.environ, settings, clear=True):
            connection = api._connection_string()

        self.assertIn("DRIVER={SQL Server Native Client 10.0}", connection)
        self.assertIn("SERVER={db.example}", connection)
        self.assertIn("DATABASE={PrintDb}", connection)
        self.assertIn("Trusted_Connection=no", connection)
        self.assertIn("UID={readonly}", connection)
        self.assertIn("PWD={test-secret}", connection)

    def test_database_failure_is_reported_without_connecting(self) -> None:
        with (
            patch.dict(
                os.environ,
                {
                    "DB_DRIVER": "SQL Server Native Client 10.0",
                    "DB_SERVER": "db.example",
                    "DB_DATABASE": "PrintDb",
                    "DB_TRUSTED_CONNECTION": "no",
                    "DB_USERNAME": "readonly",
                    "DB_PASSWORD": "test-secret",
                },
                clear=True,
            ),
            patch.object(api.pyodbc, "connect", side_effect=pyodbc.Error("offline")) as connect,
        ):
            with self.assertRaises(HTTPException) as raised:
                api.get_prints()

        self.assertEqual(raised.exception.status_code, 503)
        connect.assert_called_once()


if __name__ == "__main__":
    unittest.main()
