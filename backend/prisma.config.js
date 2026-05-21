import 'dotenv/config'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  migrations: {
    seed: 'node seed.js',
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
})