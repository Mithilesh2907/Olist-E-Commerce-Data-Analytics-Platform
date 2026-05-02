from fastapi import APIRouter, HTTPException
from backend.database import get_db_connection

router = APIRouter()

@router.get("/top")
def get_top_products():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT category, items_sold, total_revenue FROM vw_top_categories")
        rows = cursor.fetchall()
        
        data = [
            {
                "name": row[0] if row[0] else 'Unknown',
                "itemsSold": int(row[1]),
                "revenue": float(row[2]) if row[2] else 0.0
            }
            for row in rows
        ]
        return {"data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if 'conn' in locals():
            conn.close()
