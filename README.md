# Team Hub Portal

## Pre-seeded Demo Credentials

For quick evaluation, pre-configured accounts are seeded into PostgreSQL with 1-click fill buttons on the login page:

| User | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Admin User** | `admin@teamhub.com` | `password123` | `ADMIN` |
| **Member User** | `jane@teamhub.com` | `password123` | `MEMBER` |


## Quick Start Guide

### Prerequisites
- [Node.js 20+](https://nodejs.org/)
- [Docker](https://www.docker.com/) & Docker Compose

### Option A: Full-Stack Docker (Recommended - Auto-Migrates & Auto-Seeds!)

1. **Build and Launch Everything**:
   ```bash
   docker compose up --build
   ```
   *The container automatically syncs the database schema (Prisma `db push`) and seeds initial demo users and announcements.*
2. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option B: Local Dev Mode (Database in Docker + `npm run dev`)

1. **Start PostgreSQL Database**:
   ```bash
   docker compose -f docker-compose.yml up -d postgres
   ```

2. **Run Migrations & Seed Sample Data**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Example .env file
```bash
# PostgreSQL Database Credentials
POSTGRES_USER="teamhub"
POSTGRES_PASSWORD="teamhub_password"
POSTGRES_DB="teamhub_db"
POSTGRES_PORT="5432"

# Database Connection String for Prisma/App
DATABASE_URL="postgresql://teamhub:teamhub_password@localhost:5432/teamhub_db?schema=public"

# JWT Secret Key for Session Authentication (Mandatory, minimum 32 characters for production)
JWT_SECRET="e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8"

# Application Environment
NODE_ENV="development"
```