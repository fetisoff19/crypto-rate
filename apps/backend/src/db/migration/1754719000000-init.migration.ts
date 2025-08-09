import { MigrationInterface, QueryRunner } from 'typeorm'

export class migration1754719000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

      CREATE TABLE IF NOT EXISTS public."pair" (
        "uuid" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "currency" TEXT NOT NULL,
        "convert_to" TEXT NOT NULL,
        "amount" REAL NOT NULL DEFAULT 1,
        "price" REAL NOT NULL,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_pair_currency ON public."pair" USING hash (currency);
      CREATE INDEX IF NOT EXISTS idx_pair_convert_to ON public."pair" USING hash (convert_to);
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS public."pair";')
  }
}
