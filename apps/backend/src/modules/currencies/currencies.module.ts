import { Module } from '@nestjs/common'
import { CurrenciesController } from './currencies.controller'
import { CurrenciesService } from './currencies.service'
import { CacheModule } from '@/modules/cache/cache.module'
import { BullModule } from '@nestjs/bull'
import { CurrenciesProcessor } from '@/modules/currencies/currencies.processor'
import { CURRENCIES_QUEUE } from '@/common'
import { FetchModule } from '@/modules/fetch/fetch.module'
import { PairRepository } from '@/db/repository/pair.repository'
import { TypeOrmModule } from '@nestjs/typeorm'
import { PairModel } from '@/db/model'

@Module({
  imports: [
    CacheModule,
    FetchModule,
    BullModule.registerQueue({ name: CURRENCIES_QUEUE }),
    TypeOrmModule.forFeature([PairModel])
  ],
  controllers: [CurrenciesController],
  providers: [CurrenciesService, CurrenciesProcessor, PairRepository]
})
export class CurrenciesModule {}
