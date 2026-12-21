# Modern Data Engineering Visual Lab

Beginner-friendly, visual companion to **[`gcp-pde-hands-on`](https://github.com/amirthaganeshp/gcp-pde-hands-on)** covering **dbt / Dataform transformations**, **Airflow orchestration**, **PySpark / Beam distributed compute**, and **modern storage & governance**.

- **Live Visual Lab:** https://amirthaganeshp.github.io/modern-data-engineering-lab/
- **Hands-On GCP Companion:** https://github.com/amirthaganeshp/gcp-pde-hands-on

## Modules

| Folder | What You Learn | `gcp-pde-hands-on` Bridge |
|---|---|---|
| [`00_start_here_plain_english_glossary/`](00_start_here_plain_english_glossary/README.md) | **Start Here!** Zero-jargon glossary of data engineering terms | `00_setup/` |
| [`01_ingestion_and_storage/`](01_ingestion_and_storage/README.md) | Batch vs Streaming, ETL vs ELT, Medallion layers, Parquet/Iceberg/BigQuery, CDC | `01_ingestion/`, `06_storage_decisions/`, `07_migration_cdc/` |
| [`02_transformations_dbt_and_dataform/`](02_transformations_dbt_and_dataform/README.md) | dbt models/`ref()`/tests vs Dataform SQLX, materializations, SCD Type 2 | `03_bigquery/` |
| [`03_orchestration_airflow_and_composer/`](03_orchestration_airflow_and_composer/README.md) | DAGs, Tasks, Operators, Sensors, Retries, Backfills, Idempotency | `05_orchestration/` |
| [`04_distributed_compute_pyspark_and_beam/`](04_distributed_compute_pyspark_and_beam/README.md) | Driver/Executors, Partitions, Narrow vs Wide Shuffles, PySpark & Beam/Dataflow | `02_beam_dataflow/`, `04_managed_spark/` |
| [`05_governance_cost_and_pde_bridge/`](05_governance_cost_and_pde_bridge/README.md) | IAM, PII masking, Lineage, BigQuery partitioning/clustering & full PDE map | `08_`–`12_capstone/`, `99_reference/` |

## Quickstart

```bash
uv sync --dev
uv run ruff check .
uv run pytest -v
```
