// 1. Point to the custom bypass folder, NOT @prisma/client!
import { PrismaClient } from '../../prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

// 2. Create a database connection pool using the pg driver
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

// 3. Wrap the pool in Prisma's Postgres adapter
const adapter = new PrismaPg(pool)

// 4. FORCE a brand new client (Bypassing all Next.js / Turbopack memory caches)
export const prisma = new PrismaClient({ adapter })