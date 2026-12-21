# 01 · Data Lakes, Warehouses, Lakehouses, Ingestion & Storage

Mirrors `01_ingestion/`, `06_storage_decisions/`, and `07_migration_cdc/` in **`gcp-pde-hands-on`**.

## 1. Data Warehouse vs Data Lake vs Data Lakehouse
| Architecture | What You Store | Pros | Watch Out For |
|---|---|---|---|
| **Data Warehouse** (BigQuery, Snowflake) | Clean, structured SQL tables | Ultra-fast BI dashboards, ACID transactions | Expensive for huge raw files/images |
| **Data Lake** (GCS / S3 + Parquet/JSON) | Raw anything (logs, CSVs, images, audio) | Dirt cheap, stores data before knowing how you'll use it | Can become a **"Data Swamp"** (no schema/quality/updates!) |
| **Data Lakehouse** (Iceberg / Delta / BigLake) | Open Parquet files + ACID metadata layer | **Best of both!** Cheap storage + time-travel + updates + BI & ML | Needs periodic file compaction & governance |

## 2. Medallion Architecture (Bronze → Silver → Gold)
```text
Sources (APIs, DBs, Kafka/PubSub)
    ──► Bronze (Raw Landing — immutable history, JSON/Parquet)
    ──► Silver (Cleaned & Conformed — deduped, typed, joined)
    ──► Gold   (Business Marts — aggregated KPIs for BI & ML)
```

## 3. Data Ingestion Tools (How Data Enters Your Platform)
| Ingestion Pattern | Popular Tools | Everyday Analogy | Best For |
|---|---|---|---|
| **Batch / ELT Connectors** | `Fivetran`, `Airbyte`, `BigQuery DTS`, `gsutil / API scripts` | Daily delivery truck | SaaS apps (Stripe, Salesforce), CSV drops, hourly/nightly syncs |
| **CDC (Change Data Capture)** | `Debezium`, `GCP Datastream`, `AWS DMS` | Reading only *edited lines* in a doc | Syncing live production DBs without heavy full-table queries |
| **Event Streaming** | `Apache Kafka`, `Google Pub/Sub`, `AWS Kinesis` | Conveyor belt running 24/7 | Clickstreams, IoT sensors, real-time fraud alerts |

## 4. Data Storage Options Quick Guide
- **Object Storage (GCS / S3 + Parquet):** Cheap raw landing zone & ML artifacts.
- **Open Table Formats (Apache Iceberg / Delta Lake / Hudi):** Turns a Data Lake into a Lakehouse (ACID, deletes, time travel).
- **Cloud Data Warehouse (BigQuery / Snowflake / Redshift):** Serverless SQL analytics for BI.
- **OLTP Databases (Cloud SQL / Postgres / Spanner):** Live app transactions (orders, logins).
- **NoSQL / Low-Latency (Bigtable / Redis / DynamoDB):** Sub-10ms lookups & caches.
