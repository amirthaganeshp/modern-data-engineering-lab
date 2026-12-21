"""Core pure-Python models of modern data engineering concepts."""

from __future__ import annotations

from collections import deque


def resolve_execution_order(deps: dict[str, list[str]]) -> list[str]:
    """Return topological execution order for a dbt/Airflow DAG, raising on cycles."""
    indegree: dict[str, int] = {node: 0 for node in deps}
    children: dict[str, list[str]] = {node: [] for node in deps}
    for node, parents in deps.items():
        for parent in parents:
            if parent not in deps:
                raise ValueError(f"Unknown upstream dependency '{parent}' for '{node}'")
            children[parent].append(node)
            indegree[node] += 1

    queue = deque(sorted(n for n, deg in indegree.items() if deg == 0))
    order: list[str] = []
    while queue:
        cur = queue.popleft()
        order.append(cur)
        for nxt in sorted(children[cur]):
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    if len(order) != len(deps):
        raise ValueError("Cycle detected: DAGs must be acyclic!")
    return order


def propagate_dag_states(
    deps: dict[str, list[str]],
    failed_tasks: set[str] | None = None,
) -> dict[str, str]:
    """Simulate Airflow task states: SUCCESS, FAILED, or UPSTREAM_FAILED."""
    failed = failed_tasks or set()
    states: dict[str, str] = {}
    for task in resolve_execution_order(deps):
        if task in failed:
            states[task] = "FAILED"
        elif any(states[p] in {"FAILED", "UPSTREAM_FAILED"} for p in deps[task]):
            states[task] = "UPSTREAM_FAILED"
        else:
            states[task] = "SUCCESS"
    return states


def idempotent_upsert(
    existing: dict[str, dict[str, object]],
    incoming: list[dict[str, object]],
    key_col: str = "order_id",
) -> dict[str, dict[str, object]]:
    """Apply an idempotent MERGE/upsert keyed on key_col (safe to re-run)."""
    result = {k: dict(v) for k, v in existing.items()}
    for row in incoming:
        key = str(row[key_col])
        result[key] = dict(row)
    return result


def estimate_spark_shuffle(
    total_rows: int,
    partitions: int,
    transform_type: str = "narrow",
    broadcast_small_table: bool = False,
) -> dict[str, int | str]:
    """Estimate rows moved across the network for narrow vs wide PySpark operations."""
    if total_rows < 0 or partitions < 1:
        raise ValueError("total_rows must be >= 0 and partitions must be >= 1")
    rows_per_partition = (total_rows + partitions - 1) // partitions
    if transform_type == "narrow":
        return {
            "transform_type": "narrow",
            "rows_per_partition": rows_per_partition,
            "network_shuffled_rows": 0,
        }
    if transform_type == "wide":
        shuffled = 0 if broadcast_small_table else total_rows * (partitions - 1) // partitions
        return {
            "transform_type": "wide",
            "rows_per_partition": rows_per_partition,
            "network_shuffled_rows": shuffled,
        }
    raise ValueError("transform_type must be 'narrow' or 'wide'")
