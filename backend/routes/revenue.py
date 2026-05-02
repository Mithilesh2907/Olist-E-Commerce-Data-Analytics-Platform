from fastapi import APIRouter, HTTPException
from backend.database import get_db_connection

router = APIRouter()

@router.get("/trends")
def get_revenue_trends():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT order_date, daily_revenue, total_orders FROM vw_revenue_trends ORDER BY order_date")
        rows = cursor.fetchall()
        
        data = [
            {
                "date": row[0].strftime("%Y-%m-%d"),
                "revenue": float(row[1]) if row[1] else 0.0,
                "orders": int(row[2])
            }
            for row in rows
        ]
        return {"data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if 'conn' in locals():
            conn.close()
