#!/usr/bin/env bash
set -o errexit
python backend/manage.py migrate --noinput
if [ "${SEED_DEMO_DATA:-false}" = "true" ]; then
  python backend/manage.py seed_sample_data
fi
exec python -m gunicorn config.wsgi:application --chdir backend --bind 0.0.0.0:$PORT --workers 1 --threads 4 --timeout 120
