# SterlingByte Technologies Limited — E-Commerce Platform

A high-performance Next.js e-commerce storefront with admin panel, PostgreSQL backend, AWS S3 image storage, and multi-currency support.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the storefront.

Admin panel is at [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

## First-Time Setup

See [PLAYBOOK.md](PLAYBOOK.md) for the complete developer guide including:
- Environment variable configuration
- Database schema migration
- Sample data seeding
- Admin account bootstrap

## Docker Deployment

See [DOCKER_README.md](DOCKER_README.md) for Docker and Docker Compose instructions.

## CI/CD

See [GITHUB_ACTIONS_SETUP.md](GITHUB_ACTIONS_SETUP.md) for GitHub Actions staging and production deployment setup.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + HeroUI
- **Database**: PostgreSQL (via `pg`)
- **Auth**: JWT + bcrypt
- **Storage**: AWS S3
- **State**: Redux Toolkit + Redux Persist
- **Payments**: Paystack / AlliancePay
