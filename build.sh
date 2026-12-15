#!/usr/bin/env bash
set -o errexit
python -m pip install -r backend/requirements-lock.txt
npm ci --prefix frontend
npm run build --prefix frontend
mkdir -p backend/static
cp -R frontend/dist/. backend/static/
python backend/manage.py collectstatic --noinput
