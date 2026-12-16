# Winfashion inventory export

The shop reads `public/data/winfashion-stock.json`. Refresh it from the Winfashion
SQL Server with Python 3.10+ and the TDS driver:

```powershell
python -m pip install -r backend/requirements.txt
$env:WINFASHION_SERVER = "192.168.5.71,308"
$env:WINFASHION_DATABASE = "wf10"
$env:WINFASHION_USER = "user_readonly"
$env:WINFASHION_PASSWORD = "<read-only password>"
python backend/fetch_winfashion.py
```

Set `WINFASHION_IMAGE_ROOT` to the reachable `ACTUALP` photo folder if this
machine can read it. Matching `STYLE_COLOR.jpg` files are copied to the public
image directory and linked from the inventory snapshot.

The export intentionally contains only style, color, available quantity,
weight, and a public image path. Factory identifiers, customer/contractor names,
and inventory amounts are excluded.
