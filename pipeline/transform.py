import pandas as pd

def clean_and_transform(dataframes: dict) -> dict:
    print("Transforming data...")
    transformed = {}

    # ── 1. dim_customers ────────────────────────────────────────────────
    df_customers = dataframes['customers'].copy()
    df_customers.columns = df_customers.columns.str.strip()
    df_customers.rename(columns={
        'customer_city': 'city',
        'customer_state': 'state'
    }, inplace=True)
    transformed['dim_customers'] = df_customers[[
        'customer_id', 'customer_unique_id',
        'customer_zip_code_prefix', 'city', 'state'
    ]].drop_duplicates(subset=['customer_id'])

    # ── 2. dim_products ──────────────────────────────────────────────────
    df_products = dataframes['products'].copy()
    df_products.columns = df_products.columns.str.strip()
    df_translation = dataframes['product_category_translation'].copy()
    df_translation.columns = df_translation.columns.str.strip()
    df_products = pd.merge(df_products, df_translation, on='product_category_name', how='left')
    transformed['dim_products'] = df_products[[
        'product_id', 'product_category_name',
        'product_category_name_english',
        'product_name_lenght',             # note: typo in original dataset
        'product_description_lenght',
        'product_photos_qty',
        'product_weight_g',
        'product_length_cm',
        'product_height_cm',
        'product_width_cm'
    ]].drop_duplicates(subset=['product_id']).rename(columns={
        'product_name_lenght': 'product_name_length',
        'product_description_lenght': 'product_description_length'
    })

    # ── 3. dim_sellers ───────────────────────────────────────────────────
    df_sellers = dataframes['sellers'].copy()
    df_sellers.columns = df_sellers.columns.str.strip()
    df_sellers.rename(columns={
        'seller_city': 'seller_city',
        'seller_state': 'seller_state'
    }, inplace=True)
    transformed['dim_sellers'] = df_sellers[[
        'seller_id', 'seller_zip_code_prefix',
        'seller_city', 'seller_state'
    ]].drop_duplicates(subset=['seller_id'])

    # ── 4. fact_orders ───────────────────────────────────────────────────
    df_orders = dataframes['orders'].copy()
    df_orders.columns = df_orders.columns.str.strip()
    time_cols = [
        'order_purchase_timestamp', 'order_approved_at',
        'order_delivered_carrier_date', 'order_delivered_customer_date',
        'order_estimated_delivery_date'
    ]
    for col in time_cols:
        df_orders[col] = pd.to_datetime(df_orders[col], errors='coerce')

    # Derived: delivery_time_days
    df_orders['delivery_time_days'] = (
        df_orders['order_delivered_customer_date'] - df_orders['order_purchase_timestamp']
    ).dt.total_seconds() / 86400

    # Derived: is_late_delivery (True/False)
    df_orders['is_late_delivery'] = (
        df_orders['order_delivered_customer_date'] > df_orders['order_estimated_delivery_date']
    ).fillna(False)

    # Derive total_amount from payments
    df_payments = dataframes['payments'].copy()
    df_payments.columns = df_payments.columns.str.strip()
    order_totals = df_payments.groupby('order_id')['payment_value'].sum().reset_index()
    order_totals.rename(columns={'payment_value': 'total_amount'}, inplace=True)
    df_orders = pd.merge(df_orders, order_totals, on='order_id', how='left')

    transformed['fact_orders'] = df_orders[[
        'order_id', 'customer_id', 'order_status',
        'order_purchase_timestamp', 'order_approved_at',
        'order_delivered_carrier_date', 'order_delivered_customer_date',
        'order_estimated_delivery_date', 'delivery_time_days',
        'is_late_delivery', 'total_amount'
    ]]

    # ── 5. fact_payments ─────────────────────────────────────────────────
    transformed['fact_payments'] = df_payments[[
        'order_id', 'payment_sequential',
        'payment_type', 'payment_installments', 'payment_value'
    ]]

    # ── 6. fact_order_items ──────────────────────────────────────────────
    df_items = dataframes['order_items'].copy()
    df_items.columns = df_items.columns.str.strip()
    df_items['shipping_limit_date'] = pd.to_datetime(df_items['shipping_limit_date'], errors='coerce')
    transformed['fact_order_items'] = df_items[[
        'order_id', 'order_item_id', 'product_id',
        'seller_id', 'shipping_limit_date', 'price', 'freight_value'
    ]]

    # ── 7. dim_date ──────────────────────────────────────────────────────
    min_date = df_orders['order_purchase_timestamp'].dropna().min().date()
    max_date = df_orders['order_purchase_timestamp'].dropna().max().date()
    date_range = pd.date_range(start=min_date, end=max_date)
    df_date = pd.DataFrame({'date_id': date_range.date})
    df_date['day'] = date_range.day
    df_date['month'] = date_range.month
    df_date['year'] = date_range.year
    df_date['day_of_week'] = date_range.dayofweek
    df_date['is_weekend'] = date_range.dayofweek >= 5
    transformed['dim_date'] = df_date

    # Print summary
    for name, df in transformed.items():
        print(f"  {name}: {len(df)} rows, {list(df.columns)}")

    print("Transformation complete.")
    return transformed
