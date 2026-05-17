#!/bin/sh
set -e

# Wait for postgres to be ready (handled by depends_on in docker-compose, but just in case)
echo "Generating Prisma Client..."
npx prisma generate

echo "Running migrations..."
npx prisma db push --accept-data-loss

echo "Seeding database..."
npx prisma db seed

echo "Starting application..."
exec "$@"
