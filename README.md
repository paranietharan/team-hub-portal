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
   *The container automatically pushes database migrations and seeds initial demo users and announcements.*
2. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option B: Local Dev Mode (Database in Docker + `npm run dev`)

1. **Start PostgreSQL Database**:
   ```bash
   docker compose -f docker-compose.db.yml up -d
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
