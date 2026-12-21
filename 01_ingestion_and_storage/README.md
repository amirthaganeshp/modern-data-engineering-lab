# 01 · Ingestion, Storage & Medallion Architecture

Mirrors `01_ingestion/`, `06_storage_decisions/`, and `07_migration_cdc/` in **`gcp-pde-hands-on`**.

## 1. Medallion Architecture (Bronze → Silver → Gold)
```text
Sources (APIs, DBs, Kafka/PubSub)
    ──► Bronze (Raw Landing — immutable history, JSON/Parquet)
    ──► Silver (Cleaned & Conformed — deduped, typed, joined)
    ──► Gold   (Business Marts — aggregated KPIs for BI & ML)
```

## 2. Picking the Right Storage Engine

| Storage Option | Best For | Key Strength |
|---|---|---|
| **Cloud Storage + Parquet** | Cheap raw/data lake landing, ML datasets | Columnar compression, pennies per GB |
| **Apache Iceberg / BigLake** | Open lakehouse tables across Spark & BigQuery | ACID updates, schema evolution, time travel |
| **BigQuery** | Serverless SQL analytics & BI warehouses | Separates storage & compute, auto-scaling |
| **Cloud SQL / AlloyDB** | Operational OLTP apps (orders, logins) | Fast single-row reads/writes with transactions |
| **Pub/Sub + Dataflow** | Real-time event ingestion & streaming transforms | Millions of events/sec with windowing |

## 3. ETL vs ELT & CDC
- **Modern default = ELT:** Land raw data cheaply first, then transform with **dbt / Dataform** inside the warehouse where compute scales automatically.
- **CDC (Change Data Capture):** Reads database transaction logs (e.g., Datastream) to capture `INSERT / UPDATE / DELETE` continuously without hammering production tables.
