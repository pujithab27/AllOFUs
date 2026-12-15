#!/usr/bin/env bash
set -o errexit
python backend/manage.py migrate --noinput
exec python -m gunicorn config.wsgi:application --chdir backend --bind 0.0.0.0:$PORT --workers 1 --threads 4 --timeout 120
