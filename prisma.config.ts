import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // Supabase requires the DIRECT_URL for Prisma CLI commands like 'db push'
    url: env('DIRECT_URL'),
  },
})