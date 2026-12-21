# 00 · Start Here: Plain-English Glossary (Zero Jargon!)

Every core **Modern Data Engineering** term explained simply with an everyday analogy.

| Term | Plain-English Meaning | Everyday Example |
|---|---|---|
| **ETL vs ELT** | **ETL:** Transform *before* loading into warehouse. **ELT:** Load raw first, transform inside BigQuery/Snowflake! | Wash & chop veggies before putting in fridge (ETL) vs store whole veggies and chop when cooking (ELT). |
| **Batch vs Streaming** | **Batch:** Big chunks on a schedule (hourly/nightly). **Streaming:** One event at a time, live in seconds! | Nightly bank statement (batch) vs instant credit-card fraud alert (streaming). |
| **Medallion Architecture** | 3-layer data quality funnel: **Bronze** (raw) → **Silver** (cleaned) → **Gold** (business-ready). | Crude oil (Bronze) → Refined fuel (Silver) → Car gas tank (Gold). |
| **CDC (Change Data Capture)** | Streams only *new/changed/deleted* database rows instead of copying the whole table every night. | Tracking only the lines changed in a Google Doc instead of re-emailing the entire book. |
| **Parquet / Iceberg** | Columnar compressed file formats (`Parquet`) + table layer with time-travel & safe updates (`Iceberg`). | Storing each spreadsheet column together makes sums & filters 10× faster and cheaper. |
| **dbt / Dataform** | Tools that organize SQL transformations like real software: version control, tests, lineage graphs, docs. | Instead of 50 messy saved SQL scripts, every table knows its upstream `ref()` and passes unit tests! |
| **Materialization** | *How* a dbt/Dataform model is stored: **View** (virtual query), **Table** (saved copy), **Incremental** (append only new rows). | Recipe card (View) vs cooked meal in freezer (Table) vs adding today's leftovers (Incremental). |
| **DAG (Airflow)** | **Directed Acyclic Graph** — a flowchart of tasks with arrows showing order and **no infinite loops**. | Bake cake: `mix → pour → bake → frost` (can't frost before baking!). |
| **Idempotency** | Running the same job twice produces the **exact same result** with zero duplicate rows. | Pressing an elevator button 5 times still calls just 1 elevator! |
| **Partition & Shuffle (Spark)** | **Partition:** Slice of big data on 1 worker. **Shuffle:** Expensive copying of rows *across the network* between workers. | Sorting playing cards by suit across 4 desks — tossing hearts to Desk 2 is a shuffle! |
| **Backfill** | Re-running a pipeline for past dates after fixing a bug or adding a new column. | Re-generating last month's invoices with the corrected tax formula. |
| **Data Lineage** | Map showing where a table came from and which dashboards break if you change a column. | Family tree for your data! |
