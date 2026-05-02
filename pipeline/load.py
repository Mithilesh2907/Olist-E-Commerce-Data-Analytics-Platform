import os
import snowflake.connector
from snowflake.connector.pandas_tools import write_pandas
from pipeline.config import SnowflakeConfig
import pandas as pd


def get_snowflake_connection():
    print(f"Connecting to Snowflake account: {SnowflakeConfig.ACCOUNT}")
    return snowflake.connector.connect(
        user=SnowflakeConfig.USER,
        password=SnowflakeConfig.PASSWORD,
        account=SnowflakeConfig.ACCOUNT,
        warehouse=SnowflakeConfig.WAREHOUSE,
        database=SnowflakeConfig.DATABASE,
        schema=SnowflakeConfig.SCHEMA,
        role=SnowflakeConfig.ROLE
    )


def load_table(df: pd.DataFrame, table_name: str, conn):
    """
    Load a pandas DataFrame into Snowflake using write_pandas.
    Columns are uppercased to match Snowflake's default identifier handling.
    """
    print(f"  → Loading {table_name} ({len(df)} rows)...")

    # Snowflake identifiers are uppercase by default
    df = df.copy()
    df.columns = [c.upper() for c in df.columns]

    # Convert boolean columns to strings ('True'/'False') for Snowflake compat
    for col in df.select_dtypes(include='bool').columns:
        df[col] = df[col].astype(str)

    # Convert ALL datetime columns to string format Snowflake can parse as TIMESTAMP_NTZ
    for col in df.columns:
        if pd.api.types.is_datetime64_any_dtype(df[col]):
            df[col] = df[col].dt.strftime('%Y-%m-%d %H:%M:%S')

    try:
        success, nchunks, nrows, _ = write_pandas(
            conn=conn,
            df=df,
            table_name=table_name.upper(),
            database=SnowflakeConfig.DATABASE,
            schema=SnowflakeConfig.SCHEMA,
            auto_create_table=False,
            overwrite=True,
            chunk_size=10000
        )
        if success:
            print(f"    ✓ {nrows} rows loaded into {table_name} ({nchunks} chunks)")
        else:
            print(f"    ✗ write_pandas reported failure for {table_name}")
    except Exception as e:
        print(f"    ✗ Error loading {table_name}: {e}")


def load_to_snowflake_stage_placeholder(df: pd.DataFrame, table_name: str, conn):
    """
    Placeholder for production-scale ingestion using Snowflake Internal Stages + COPY INTO.
    Use this when datasets are too large for direct write_pandas.

    Steps would be:
    1. df.to_parquet(f'/tmp/{table_name}.parquet')
    2. PUT file:///tmp/{table_name}.parquet @%{table_name}
    3. COPY INTO {table_name} FROM @%{table_name} FILE_FORMAT=(TYPE=PARQUET)
    """
    print(f"[Placeholder] Stage-based loading for {table_name} — not implemented in dev mode.")


def load_all(transformed_data: dict):
    print("\nConnecting to Snowflake...")
    try:
        conn = get_snowflake_connection()
        print("Connected successfully.\n")

        # Load order matters: dimensions before facts
        load_order = [
            'dim_customers',
            'dim_products',
            'dim_sellers',
            'dim_date',
            'fact_orders',
            'fact_payments',
            'fact_order_items',
        ]

        for table in load_order:
            if table in transformed_data and not transformed_data[table].empty:
                load_table(transformed_data[table], table, conn)
            else:
                print(f"  ⚠ Skipping {table} — not found or empty")

        print("\nAll tables loaded.")

    except snowflake.connector.errors.DatabaseError as e:
        print(f"\n✗ Snowflake connection/database error: {e}")
        print("  → Check your .env credentials and that the DB/schema/warehouse exist.")
    except Exception as e:
        print(f"\n✗ Unexpected error: {e}")
    finally:
        try:
            conn.close()
            print("Snowflake connection closed.")
        except Exception:
            pass
