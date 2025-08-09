import { Module } from '@nestjs/common'
import { HttpModule } from '@nestjs/axios'
import { ConfigModule, ConfigService } from '@nestjs/config'
import config from '@/config'
import { DbConfig } from '@/db/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { BullModule } from '@nestjs/bull'
import { CacheModule } from './modules/cache/cache.module'
import { CurrenciesModule } from '@/modules/currencies/currencies.module'
import { FetchModule } from '@/modules/fetch/fetch.module'

@Module({
  imports: [
    CurrenciesModule,
    FetchModule,
    HttpModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config]
    }),
    TypeOrmModule.forRootAsync({
      useClass: DbConfig
    }),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const host = configService.get<string>('redis.host')
        const port = configService.get<string>('redis.port')
        const url = `redis://${host}:${port}`
        return {
          redis: url,
          defaultJobOptions: {
            removeOnComplete: true,
            removeOnFail: true,
            timeout: 30 * 1000
          }
        }
      }
    }),
    CacheModule
  ]
})
export class AppModule {}
