#!/bin/sh
set -e

echo "📡 Esperando a que PostgreSQL esté disponible en $DB_HOST:$DB_PORT ..."
until nc -z "$DB_HOST" "$DB_PORT"; do
  sleep 1
done

echo "✅ PostgreSQL está listo. Iniciando aplicación..."
exec "$@"
