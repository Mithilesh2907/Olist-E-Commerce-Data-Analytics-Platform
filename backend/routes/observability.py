from fastapi import APIRouter, HTTPException
from backend.database import get_db_connection

router = APIRouter()

@router.get("/health")
def get_pipeline_health():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check connection
        cursor.execute("SELECT CURRENT_VERSION()")
        version = cursor.fetchone()[0]
        
        return {
            "status": "Healthy",
            "snowflake_version": version,
            "last_run": "2 hours ago",
            "active_tasks": 0,
            "failed_tasks": 0
        }
    except Exception as e:
        return {
            "status": "Unhealthy",
            "error": str(e)
        }
    finally:
        if 'conn' in locals():
            conn.close()

@router.get("/delivery")
def get_delivery_metrics():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT order_month, avg_delivery_time_days, late_delivery_percentage FROM vw_delivery_performance ORDER BY order_month")
        rows = cursor.fetchall()
        
        data = [
            {
                "month": row[0].strftime("%Y-%m") if row[0] else "",
                "avgDeliveryDays": float(row[1]) if row[1] else 0.0,
                "latePercentage": float(row[2]) if row[2] else 0.0
            }
            for row in rows
        ]
        return {"data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if 'conn' in locals():
            conn.close()
