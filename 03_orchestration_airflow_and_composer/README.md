# 03 · Orchestration: Apache Airflow & Cloud Composer

Mirrors `05_orchestration/` in **`gcp-pde-hands-on`**.

## 1. Core Building Blocks
- **DAG (Directed Acyclic Graph):** A Python file defining *what* tasks run, *in what order*, and *on what schedule* (with no cycles!).
- **Task / Operator:** One unit of work (e.g., `BashOperator`, `PythonOperator`, `BigQueryInsertJobOperator`, `DataprocCreateBatchOperator`).
- **Sensor:** Waits politely until an external condition is true (e.g., a CSV landed in GCS).
- **XCom:** Tiny message box for passing small metadata (like a row count or filename — **never** pass big DataFrames!).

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
