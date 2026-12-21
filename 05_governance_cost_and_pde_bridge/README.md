# 05 · Governance, Cost Control & `gcp-pde-hands-on` Bridge

## 1. Cost & Governance Essentials
- **BigQuery Cost Control:** Always **partition** by date (`DATE(created_at)`) and **cluster** by high-cardinality filter keys (`customer_id`). Avoid `SELECT *` on columnar tables!
- **Governance & Security:** Least-privilege IAM roles, **PII masking** / column-level policy tags, encryption (CMEK), and automated **data lineage**.
- **Observability:** Freshness SLAs, row-count anomaly checks, schema-drift alerts, and job-cost dashboards.

## 2. Complete Mapping to `gcp-pde-hands-on`

| `gcp-pde-hands-on` Folder | Core Topic | Visual Lab Section |
|---|---|---|
| `00_setup/` | Local/WSL env & synthetic data | `#chGlossary` |
| `01_ingestion/` | Pub/Sub, GCS batch & event ingestion | `#chPipe` |
| `02_beam_dataflow/` | Apache Beam / Dataflow unified pipelines | `#chSpark` |
| `03_bigquery/` | Partitioning, clustering, dbt/Dataform ELT | `#chDbt` |
| `04_managed_spark/` | Dataproc Serverless & PySpark optimization | `#chSpark` |
| `05_orchestration/` | Airflow / Cloud Composer DAGs | `#chAirflow` |
| `06_storage_decisions/` | GCS, Iceberg, BigQuery, Cloud SQL, Spanner | `#chStorage` |
| `07_migration_cdc/` | Datastream CDC & schema migrations | `#chPipe` |
| `08_sharing_and_viz/` – `12_capstone/` | BI sharing, ML integration, IAM/security, cost ops, capstone | `#chMods` |
