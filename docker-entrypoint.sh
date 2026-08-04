#!/bin/sh
set -e

echo "Syncing database schema with Prisma (db push)..."
npx prisma db push

echo "Seeding database with initial users and announcements..."
npx prisma migrate deploy

echo "Starting application..."
exec "$@"
