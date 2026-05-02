from pipeline.ingest import ingest_all_data
from pipeline.transform import clean_and_transform
from pipeline.load import load_all

def main():
    print("================================")
    print("Starting Olist Data Pipeline...")
    print("================================\n")
    
    # 1. Ingest
    print("--- Phase 1: Ingestion ---")
    raw_data = ingest_all_data()
    print()
    
    # 2. Transform
    print("--- Phase 2: Transformation ---")
    transformed_data = clean_and_transform(raw_data)
    print()
    
    # 3. Load
    print("--- Phase 3: Loading to Snowflake ---")
    # Uncomment the line below to actually load data
    # Make sure your .env file has valid Snowflake credentials first
    load_all(transformed_data)
    print("NOTE: Snowflake loading is commented out by default to prevent execution without valid credentials.")
    print("\nData Pipeline Execution Complete.")

if __name__ == "__main__":
    main()
