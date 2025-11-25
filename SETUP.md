# Waitlist Backend Setup

## Database Setup Instructions

### 1. Set up Supabase PostgreSQL Database

1. Go to [Supabase](https://supabase.com) and create a new project
2. Wait for the database to be provisioned
3. Go to Settings > Database
4. Copy the connection string under "Connection string" section
5. Make sure to replace `[YOUR-PASSWORD]` with your actual database password

### 2. Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your actual Supabase database URLs:
   ```
   DATABASE_URL="postgresql://postgres:your_password@db.your-project.supabase.co:5432/postgres"
   DIRECT_URL="postgresql://postgres:your_password@db.your-project.supabase.co:5432/postgres"
   ```

### 3. Database Migration

Run the following commands to set up the database:

```bash
# Generate Prisma client
npx prisma generate

# Push the schema to your database (for development)
npx prisma db push

# Or create and run migrations (for production)
npx prisma migrate dev --name init
```

### 4. View your data

You can view your waitlist users in several ways:

1. **Supabase Dashboard**: Go to Table Editor in your Supabase project
2. **Prisma Studio**: Run `npx prisma studio` to open a web interface
3. **Direct database query** in Supabase SQL Editor

## API Endpoints

- `POST /` - Submit waitlist form (handled by React Router action)

## Features

- ✅ Form validation (email format, required fields)
- ✅ Duplicate email prevention
- ✅ Error handling with user-friendly messages
- ✅ Loading states during form submission
- ✅ Success feedback with automatic modal close
- ✅ PostgreSQL database storage via Prisma
- ✅ Supabase integration ready

## Database Schema

```sql
CREATE TABLE waitlist_users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```
