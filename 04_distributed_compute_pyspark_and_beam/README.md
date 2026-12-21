# 04 · Distributed Compute: PySpark & Apache Beam / Dataflow

Mirrors `02_beam_dataflow/` and `04_managed_spark/` in **`gcp-pde-hands-on`**.

## 1. PySpark Architecture (How Big Data Scales)
- **Driver:** The "manager" planning your job (DAG of stages) and collecting small results.
- **Executors:** Worker nodes processing slices of data (**partitions**) in parallel across RAM & CPU.
- **Lazy Evaluation:** Transformations (`select`, `filter`, `withColumn`) only build a *plan*. Nothing actually runs until an **Action** (`count()`, `show()`, `write()`) is called!

## 2. Narrow vs Wide Transformations (Why Shuffles Matter!)
| Type | Operations | Network Shuffle? | Speed |
|---|---|---|---|
| **Narrow** | `map`, `filter`, `select`, `withColumn` | **No!** Each partition works alone | **Very Fast** |
| **Wide** | `groupBy`, `join`, `distinct`, `orderBy` | **Yes!** Data must cross the network between workers | **Expensive / Slow** |

### Performance Golden Rules
- **Filter early** (push filters down before joins/groupBys!).
- **Broadcast tiny lookup tables** (`F.broadcast(small_df)`) to eliminate huge shuffles.
- **Watch Data Skew:** If 90% of rows share one key (e.g. `user_id = NULL`), 1 executor stalls while others sit idle!

## 3. Data Processing: Batch vs Micro-Batch vs True Streaming
| Mode | How It Works | Latency | Typical Tools | Best For |
|---|---|---|---|---|
| **Batch** | Processes a big chunk of stored data on a schedule | Minutes – Hours | `BigQuery`, `dbt`, `PySpark`, `Polars` | Daily KPIs, monthly billing, ML retraining |
| **Micro-Batch** | Slices streams into tiny 1–30 sec batches | Seconds | `Spark Structured Streaming` | Near-real-time dashboards |
| **True Streaming** | Processes every single event as it arrives | Milliseconds | `Apache Beam / Dataflow`, `Apache Flink` | Fraud blocking, live surge pricing, IoT alerts |

## 4. Apache Beam / Dataflow (Unified Batch + Streaming)
- **Beam Model:** One Python/Java pipeline runs identically on **batch** files AND live **streaming** Pub/Sub events.
- **Windowing & Watermarks:** Groups endless streams into time buckets (Fixed, Sliding, Session) while handling late-arriving events gracefully.
