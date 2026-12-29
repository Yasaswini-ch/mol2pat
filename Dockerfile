# Dev environment for mol2pat: Linux, Python 3.12, the pinned requirements.
# For machines where the native install is the problem (e.g. macOS).
#
# The image holds the DEPENDENCIES only. The repository is mounted at run
# time, so edits stay on your own disk and nothing here goes stale.
#
#   docker build -t mol2pat .
#   docker run --rm -v "$PWD":/app mol2pat                      # run the tests
#   docker run --rm -v "$PWD":/app mol2pat make baseline        # fit the forests
#   docker run --rm -it -v "$PWD":/app mol2pat bash             # a shell
#
# On Windows PowerShell use ${PWD} in place of "$PWD".
#
# models/ is git-ignored, so a fresh clone has no fitted models: run
# `make baseline` once (minutes, CPU) or the model-dependent tests skip.
# Docker on a Mac has no GPU, so the Chemprop ensemble fits on CPU only.
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONPATH=src \
    PIP_NO_CACHE_DIR=1

# make: the Makefile is the documented workflow.
# libxrender1, libexpat1: runtime libraries the rdkit wheel can want.
RUN apt-get update \
    && apt-get install -y --no-install-recommends make libxrender1 libexpat1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# CPU-only torch first. The default Linux wheel pulls GPU libraries that
# are gigabytes and useless in a container with no GPU. chemprop then sees
# torch already satisfied.
RUN pip install torch --index-url https://download.pytorch.org/whl/cpu

# Copy only the requirements so this layer is cached until they change.
COPY requirements.txt .
RUN pip install -r requirements.txt

CMD ["python", "-m", "pytest"]
