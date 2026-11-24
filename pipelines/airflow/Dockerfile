FROM apache/airflow:2.7.3-python3.11

USER root
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    tesseract-ocr \
    tesseract-ocr-eng \
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

USER airflow
COPY requirements-airflow.txt /tmp/
RUN pip install --no-cache-dir -r /tmp/requirements-airflow.txt

COPY pipelines/airflow/dags /opt/airflow/dags
COPY parsers /opt/airflow/parsers
COPY core /opt/airflow/core
COPY scripts /opt/airflow/scripts
RUN mkdir -p /opt/airflow/data

ENV PYTHONPATH=/opt/airflow \
    AIRFLOW__CORE__EXECUTOR=LocalExecutor \
    AIRFLOW__CORE__LOAD_EXAMPLES=false \
    AIRFLOW__CORE__DAGS_ARE_PAUSED_AT_CREATION=false \
    _AIRFLOW_DB_MIGRATE=true \
    _AIRFLOW_WWW_USER_CREATE=true
WORKDIR /opt/airflow

# Vercel routes container traffic to port 80 by default. The Airflow image
# only allows that bind when the process runs as root (GID 0).
USER root
