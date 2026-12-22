# Print catalog API

The Python API fetches print records from SQL Server when `GET /api/prints` is
called. Starting the API does not connect to SQL Server; the database connection
is opened only when that endpoint is requested. `GET /api/health` does not use
the database.

Copy `.env.example` to `.env` in this directory and set the SQL Server
connection values. Keep `DB_TRUSTED_CONNECTION=no` for SQL username/password
authentication. The API returns only print number, color, garment description,
print category, and image path; customer, supplier, registration, and application
fields are not exposed.

Install dependencies and start the API from the repository root:

```powershell
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.api:app --host 127.0.0.1 --port 8000
```

Run the API unit tests without making a database connection:

```powershell
python -m unittest discover -s backend
```

Once the database network and configured ODBC driver are available, request
`http://127.0.0.1:8000/api/prints` to fetch the print catalog. To display those
records in the Next.js `/print` archive and detail pages, set
`PRINT_API_URL=http://127.0.0.1:8000` in the Next.js server environment and run
the web app. Without `PRINT_API_URL`, the site continues to use its existing
workbook-backed print catalog.
