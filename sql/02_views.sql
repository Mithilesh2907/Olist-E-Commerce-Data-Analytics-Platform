-- sql/02_views.sql
-- Analytical Views for the Dashboard

-- ============================================================
-- CONTEXT: Set your database, schema, and warehouse first
-- Replace these values if your setup uses different names.
-- ============================================================
USE WAREHOUSE COMPUTE_WH;
USE DATABASE ECOMMERCE_DB;
USE SCHEMA ANALYTICS;

-- 1. Revenue Trends (Daily)
CREATE OR REPLACE VIEW vw_revenue_trends AS
SELECT 
    DATE(o.order_purchase_timestamp) AS order_date,
    SUM(p.payment_value) AS daily_revenue,
    COUNT(DISTINCT o.order_id) AS total_orders
FROM fact_orders o
JOIN fact_payments p ON o.order_id = p.order_id
WHERE o.order_status = 'delivered'
GROUP BY 1
ORDER BY 1;

-- 2. Top Categories
CREATE OR REPLACE VIEW vw_top_categories AS
SELECT 
    dp.product_category_name_english AS category,
    COUNT(foi.order_id) AS items_sold,
    SUM(foi.price) AS total_revenue
FROM fact_order_items foi
JOIN dim_products dp ON foi.product_id = dp.product_id
GROUP BY 1
ORDER BY 3 DESC
LIMIT 10;

-- 3. Customer Retention / Metrics
CREATE OR REPLACE VIEW vw_customer_metrics AS
SELECT 
    dc.state,
    COUNT(DISTINCT dc.customer_unique_id) AS total_customers,
    COUNT(o.order_id) AS total_orders
FROM dim_customers dc
LEFT JOIN fact_orders o ON dc.customer_id = o.customer_id
GROUP BY 1
ORDER BY 2 DESC;

-- 4. Delivery Performance
CREATE OR REPLACE VIEW vw_delivery_performance AS
SELECT 
    DATE_TRUNC('MONTH', order_purchase_timestamp) AS order_month,
    AVG(delivery_time_days) AS avg_delivery_time_days,
    COUNT(CASE WHEN is_late_delivery THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0) AS late_delivery_percentage
FROM fact_orders
WHERE order_status = 'delivered'
GROUP BY 1
ORDER BY 1;

-- 5. Seller Performance
CREATE OR REPLACE VIEW vw_seller_performance AS
SELECT 
    ds.seller_state,
    COUNT(DISTINCT foi.seller_id) AS total_sellers,
    SUM(foi.price) AS total_revenue
FROM fact_order_items foi
JOIN dim_sellers ds ON foi.seller_id = ds.seller_id
GROUP BY 1
ORDER BY 3 DESC;
