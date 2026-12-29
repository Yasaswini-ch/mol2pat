# The package is never installed, so the scripts need src/ on the path.
# `make test` works without it only because pytest.ini sets pythonpath.
export PYTHONPATH := src

.PHONY: help test lint data splits profiles pipeline baseline results study frontend clean

help:
	@echo "make test      run the test suite (no data needed)"
	@echo "make data      pull raw data and build the frozen splits"
	@echo "make splits    rebuild splits only - DO NOT run after week 3"
	@echo "make baseline  fit the Stage 1 baseline on both splits"
	@echo "make results   regenerate results/ (headline, one split)"
	@echo "make study     regenerate studies/ (the split comparison)"
	@echo "make frontend  regenerate frontend/data/ from the committed numbers"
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

baseline:
	python scripts/07_fit_baseline.py data/splits
	python scripts/07_fit_baseline.py data/splits_scaffold_balanced

# Both read the committed splits and models, so their numbers agree. Run
# `make baseline` first if the model code changed.
results:
	python scripts/10_make_results.py

study:
	python scripts/11_make_split_study.py

# Reads the same splits, model and study CSVs that results/ and studies/
# were built from, so the page cannot drift from them. Run it after
# `make results` or `make study`; it fits nothing and writes only
# frontend/data/.
frontend:
	python scripts/25_build_frontend.py

pipeline:
	python scripts/04_run_pipeline.py

clean:
	find . -name __pycache__ -type d -exec rm -rf {} + 2>/dev/null || true
	rm -rf .pytest_cache
