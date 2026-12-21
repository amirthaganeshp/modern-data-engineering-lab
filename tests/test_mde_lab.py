import pytest

from mde_lab import (
    estimate_spark_shuffle,
    idempotent_upsert,
    propagate_dag_states,
    resolve_execution_order,
)


def test_topological_order_and_cycle_detection():
    deps = {
        "raw_orders": [],
        "stg_orders": ["raw_orders"],
        "mart_revenue": ["stg_orders"],
    }
    assert resolve_execution_order(deps) == ["raw_orders", "stg_orders", "mart_revenue"]
    with pytest.raises(ValueError, match="Cycle detected"):
        resolve_execution_order({"a": ["b"], "b": ["a"]})


def test_airflow_failure_propagation():
    deps = {
        "extract": [],
        "validate": ["extract"],
        "transform": ["validate"],
        "publish": ["transform"],
    }
    states = propagate_dag_states(deps, failed_tasks={"transform"})
    assert states["extract"] == "SUCCESS"
    assert states["validate"] == "SUCCESS"
    assert states["transform"] == "FAILED"
    assert states["publish"] == "UPSTREAM_FAILED"


def test_idempotent_upsert_no_duplicates():
    batch = [{"order_id": "1", "amount": 50}, {"order_id": "2", "amount": 25}]
    once = idempotent_upsert({}, batch)
    twice = idempotent_upsert(once, batch)
    assert once == twice
    assert len(twice) == 2


def test_spark_narrow_vs_wide_shuffle():
    narrow = estimate_spark_shuffle(1000, partitions=4, transform_type="narrow")
    wide = estimate_spark_shuffle(1000, partitions=4, transform_type="wide")
    wide_bcast = estimate_spark_shuffle(
        1000, partitions=4, transform_type="wide", broadcast_small_table=True
    )
    assert narrow["network_shuffled_rows"] == 0
    assert wide["network_shuffled_rows"] == 750
    assert wide_bcast["network_shuffled_rows"] == 0
