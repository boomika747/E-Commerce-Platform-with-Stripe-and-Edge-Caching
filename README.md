# Next.js 14 Headless CMS E-Commerce Platform

## Setup Instructions

1.  **Environment Variables:**
    Copy `.env.example` to `.env` and fill in the required variables (Stripe keys, DB credentials, CMS keys).

2.  **Run with Docker Compose:**
    ```bash
    docker-compose up --build
    ```

3.  **Access the Application:**
    - App: `http://localhost:3000`
    - API endpoints are available at `/api/...`

## Features Implemented
- Next.js 14 App Router
- Postgres Database with Prisma (auto migrated and seeded via docker-entrypoint)
- Stripe Integration
- Tailwind CSS
- High Performance & SEO Optimization
- Docker Containerization
