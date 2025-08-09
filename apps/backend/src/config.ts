import * as process from 'process'
import { DataSource } from 'typeorm'
import * as path from 'node:path'

const config = () => ({
  port: parseInt(process.env.PORT ?? '3000'),

  db: {
    host: process.env.POSTGRES_HOST ?? 'localhost',
    port: parseInt(process.env.POSTGRES_PORT, 10) ?? 5432,
    user: process.env.POSTGRES_USER ?? 'postgres',
    pass: process.env.POSTGRES_PASSWORD ?? 'postgres',
    name: process.env.POSTGRES_DB ?? 'postgres'
  },

  redis: {
    host: process.env.REDIS_HOST ?? 'localhost',
    port: parseInt(process.env.REDIS_PORT ?? '6379'),
    password: process.env.REDIS_PASSWORD
  },

  coinMarketCap: {
    url: process.env.COIN_MARKET_CAP_URL,
    token: process.env.COIN_MARKET_CAP_TOKEN ?? ''
  }
})

export default config

export const connectionSource = new DataSource({
  type: 'postgres',
  host: config().db.host,
  port: config().db.port,
  username: config().db.user,
  password: config().db.pass,
  database: config().db.name,
  migrations: [path.join(__dirname, 'db', 'migration', '**', '*.js')]
})
