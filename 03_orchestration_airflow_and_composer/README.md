# 03 · Orchestration: Apache Airflow & Cloud Composer

Mirrors `05_orchestration/` in **`gcp-pde-hands-on`**.

## 1. What Is a Data Orchestrator (and What Is It *Not*)?
An **orchestrator** (Apache Airflow / Cloud Composer / Dagster / Prefect) is the **conductor of an orchestra** — it does **not** play the instruments (heavy compute). It tells **dbt, BigQuery, Spark, and Dataflow** *when* to run, *in what order*, handles *failures & retries*, and *alerts* your team.

## 2. Deep Dive: Core Airflow DAG Concepts
- **DAG (Directed Acyclic Graph):** A Python file defining *what* tasks run, *in what order*, and *on what schedule* (with no loops/cycles!).
- **Task / Operator:** One unit of work:
  - `BashOperator` / `PythonOperator` — quick shell or Python glue.
  - `BigQueryInsertJobOperator` / `DataprocCreateBatchOperator` — triggers heavy cloud engines cleanly.
- **Sensor (`poke` vs `reschedule`):** Waits until an external file/table is ready. Use `mode="reschedule"` in production so it frees its worker slot while waiting!
- **XCom (Cross-Communication):** Tiny mailbox for small metadata (row count, GCS path) — **never** pass big DataFrames through XCom!
- **Execution Date (`{{ ds }}` / `logical_date`):** The data interval being processed — makes **backfills** deterministic and reproducible.
- **Task State Lifecycle:** `None → Scheduled → Queued → Running → Success` (or `Up for Retry → Failed → Upstream Failed`).
- **Pools & Concurrency:** Limits how many heavy tasks hit your database or API at the same time so you don't overwhelm production!

## 2. Production Best Practices
1. **Idempotency:** Always write to a date partition (`DELETE + INSERT` or `MERGE`) so retries never duplicate rows.
2. **Retries & Alerts:** Configure `retries=2`, `retry_delay`, and Slack/email callbacks on failure.
3. **Backfills:** Design tasks using `logical_date` (`{{ ds }}`) — never `datetime.now()` — so historical reruns produce identical results.
4. **Thin Orchestrator:** Airflow *schedules* work; let **BigQuery / dbt / Spark / Dataflow** do the heavy crunching!

## 3. Minimal Airflow DAG Pattern
```python
from airflow import DAG
from airflow.operators.bash import BashOperator
from datetime import datetime

with DAG("daily_orders_pipeline", start_date=datetime(2026, 1, 1), schedule="@daily", catchup=False) as dag:
    extract = BashOperator(task_id="extract", bash_command="echo extracting {{ ds }}")
    dbt_run = BashOperator(task_id="dbt_run", bash_command="dbt build --select +mart_daily_revenue")
    extract >> dbt_run
```
