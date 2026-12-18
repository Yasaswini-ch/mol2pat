.PHONY: help test lint data splits profiles pipeline clean

help:
	@echo "make test      run the test suite (no data needed)"
	@echo "make data      pull raw data and build the frozen splits"
	@echo "make splits    rebuild splits only - DO NOT run after week 3"
	@echo "make pipeline  end-to-end demo run"
	@echo "make clean     remove caches, never data"

test:
	python -m pytest

lint:
	python -m ruff check src tests || true

data:
	python scripts/01_pull_data.py
	python scripts/02_standardize.py
	python scripts/03_make_splits.py

splits:
	@echo "Splits are FROZEN from week 3 (DECISIONS.md D-003)."
	@echo "Rebuilding invalidates every result reported against them."
	@read -p "Type FROZEN to continue: " ok; [ "$$ok" = "FROZEN" ] || exit 1
	python scripts/03_make_splits.py

pipeline:
	python scripts/04_run_pipeline.py

clean:
	find . -name __pycache__ -type d -exec rm -rf {} + 2>/dev/null || true
	rm -rf .pytest_cache
