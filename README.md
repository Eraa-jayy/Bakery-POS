# Modern Bakery POS System

A professional, full-stack Point of Sale system built with Next.js, Prisma, and MySQL.

## Features

- **Authentication**: Role-based access for Admin and Cashier roles.
- **POS Billing**: Touch-friendly interface with real-time cart and tax calculation.
- **Dashboard**: Visual analytics for sales and revenue tracking.
- **Inventory Management**: Track stock levels and low stock alerts.
- **Product Management**: Complete CRUD for bakery items and categories.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: MySQL with Prisma ORM
- **State Management**: Zustand
- **Auth**: Auth.js / NextAuth
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Setup**:
   - Ensure you have a MySQL server running.
   - Create a database named `bakery_pos`.
   - Update `DATABASE_URL` in the `.env` file.

3. **Run Migrations**:
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed Data**:
   ```bash
   npx prisma db seed
   ```

5. **Start Development Server**:
   ```bash
   npm run dev
   ```

## Default Credentials

- **Admin**:
  - Email: `admin@bakery.com`
  - Password: `admin123`
- **Cashier**:
  - Email: `cashier@bakery.com`
  - Password: `cashier123`
