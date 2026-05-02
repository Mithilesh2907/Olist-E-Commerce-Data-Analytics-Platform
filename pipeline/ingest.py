import os
import pandas as pd
from pipeline.config import DataConfig

def load_csv(filename: str) -> pd.DataFrame:
    filepath = os.path.join(DataConfig.DATA_DIR, filename)
    print(f"Loading {filename}...")
    try:
        df = pd.read_csv(filepath)
        print(f"Loaded {len(df)} rows from {filename}")
        return df
    except Exception as e:
        print(f"Error loading {filename}: {e}")
        return pd.DataFrame()

def ingest_all_data() -> dict:
    datasets = {
        'customers': 'olist_customers_dataset.csv',
        'orders': 'olist_orders_dataset.csv',
        'order_items': 'olist_order_items_dataset.csv',
        'payments': 'olist_order_payments_dataset.csv',
        'products': 'olist_products_dataset.csv',
        'sellers': 'olist_sellers_dataset.csv',
        'product_category_translation': 'product_category_name_translation.csv'
    }
    
    dataframes = {}
    for name, filename in datasets.items():
        dataframes[name] = load_csv(filename)
        
    return dataframes
