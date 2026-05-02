from fastapi import APIRouter, HTTPException
from backend.database import get_db_connection

router = APIRouter()

@router.get("/metrics")
def get_customer_metrics():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT state, total_customers, total_orders FROM vw_customer_metrics ORDER BY total_customers DESC LIMIT 15")
        rows = cursor.fetchall()
        
        data = [
            {
                "state": row[0],
                "customers": int(row[1]),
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
