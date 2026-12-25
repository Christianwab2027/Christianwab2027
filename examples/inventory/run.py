"""Execute stock.sql with an in-memory SQLite database and verify the example."""
from pathlib import Path
import sqlite3


def rows():
    sql = Path(__file__).with_name("stock.sql").read_text()
    db = sqlite3.connect(":memory:")
    try:
        return db.execute(sql).fetchall()
    finally:
        db.close()


if __name__ == "__main__":
    result = rows()
    expected = [("A", 1, 90, 100), ("B", 1, 90, 80), ("C", 1, 90, None), ("C", 3, 90, None)]
    if result != expected:
        raise SystemExit(f"Unexpected stock calculation {result!r}")
    print("shop  period  deliveries  implied sales")
    for shop, period, deliveries, sales in result:
        print(f"{shop:4}  {period:6}  {deliveries:10}  {sales if sales is not None else 'unknown'}")
