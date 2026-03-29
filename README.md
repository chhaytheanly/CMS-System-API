# CMS System API

A NestJS-based API service with Sequelize ORM (`sequelize-typescript`) supporting MySQL/PostgreSQL, migrations, and seeders.

## 🚀 Features

- **NestJS** framework (v11)
- **Sequelize ORM** with TypeScript decorators
- **Role-based user model** (User, Role, UserRole)
- **Database migrations and seeders**
- **Environment configuration** with `.env`
- **PostgreSQL** and **MySQL** drivers included

---

## 📦 Installation

```bash
# Install dependencies
npm install
```

## ⚙️ Environment Setup

1. Copy the example environment file:

```bash
cp .env.example .env
```

## 🛠️ Running the Application

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod

# Database Operations
npm run migrate
npm run seeder
```
