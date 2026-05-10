import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { Account, Session, User, Verification } from './entities/index.ts'

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env['DATABASE_URL']!,
  ssl: process.env['NODE_ENV'] === 'production' ? { rejectUnauthorized: true } : false,
  entities: [User, Session, Account, Verification],
  migrations: ['dist/migrations/*.js'],
  synchronize: process.env['DB_SYNCHRONIZE'] === 'true',
  logging: process.env['NODE_ENV'] !== 'production',
  poolSize: 10,
})
