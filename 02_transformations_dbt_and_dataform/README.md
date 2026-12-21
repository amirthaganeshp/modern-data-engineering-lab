# 02 · Transformations: dbt & Dataform (SQLX)

Mirrors `03_bigquery/` ELT patterns in **`gcp-pde-hands-on`**.

## 1. Why Not Just Run Loose SQL Scripts?
**dbt** (open-source, works with BigQuery/Snowflake/Databricks/DuckDB) and **Dataform** (native Google Cloud SQLX) turn SQL into tested, version-controlled engineering:
- **Dependency Graph (`ref()`):** Write `FROM {{ ref('stg_orders') }}` (dbt) or `FROM ${ref('stg_orders')}` (Dataform) — tables run in the exact right order automatically!
- **Automated Data Quality Tests:** Assert `not_null`, `unique`, `accepted_values`, and `relationships` on every run.
- **Documentation & Lineage:** Auto-generates visual DAG lineage so you know which dashboards depend on any column.

## 2. Materializations (How Should Each Model Be Stored?)

| Type | What It Does | Best Used When |
|---|---|---|
| **View** | Saves only the SQL query (runs fresh on read) | Lightweight renaming / staging (`stg_*`) |
| **Table** | Rebuilds the entire physical table every run | Small–medium business marts queried often |
| **Incremental** | Processes & appends/merges **only new rows** | Huge event/log tables (saves 90% cost!) |
| **Ephemeral** | Compiled as a CTE inside downstream queries | Tiny reusable helper logic |

## 3. Minimal dbt Model Example
```sql
-- models/marts/mart_daily_revenue.sql
{{ config(materialized='incremental', unique_key='order_date') }}

SELECT
    DATE(created_at) AS order_date,
    SUM(amount_usd)  AS revenue_usd,
    COUNT(*)         AS order_count
FROM {{ ref('stg_orders') }}
WHERE status = 'COMPLETED'
{% if is_incremental() %}
  AND DATE(created_at) >= (SELECT MAX(order_date) FROM {{ this }})
{% endif %}
GROUP BY 1
```
