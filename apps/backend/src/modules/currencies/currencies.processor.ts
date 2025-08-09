import { OnQueueError, OnQueueStalled, Process, Processor } from '@nestjs/bull'
import { type Job } from 'bull'
import _ from 'lodash'
import { CacheService } from '@/modules/cache/cache.service'
import { CurrenciesService } from '@/modules/currencies/currencies.service'
import { GetPairDto } from './dto'
import { CURRENCIES_QUEUE } from '@/common'
import { type ApiGetPairResponse } from '@crypto-rate/shared'

@Processor(CURRENCIES_QUEUE)
export class CurrenciesProcessor {
  constructor(
    private readonly currenciesService: CurrenciesService,
    private readonly cacheService: CacheService
  ) {}

  @OnQueueStalled()
  @OnQueueError()
  public async OnQueueError(job: Job): Promise<void> {
    try {
      await job.remove()
    } catch (e: unknown) {
      console.error(e)
    }
  }

  @Process('pair')
  async getPair(job: Job) {
    try {
      const dto: GetPairDto = _.get(job, 'data')
      const cacheKey = `${dto?.currency}_${dto?.convertTo}`
      //get from cache
      let result = await this.cacheService.get<ApiGetPairResponse | null>(
        cacheKey
      )
      if (result) {
        return result
      }
      //get from api or db
      result = await this.currenciesService.getPair(
        dto.currency,
        dto.convertTo
      )
      if (result) {
        await this.cacheService.save(
          cacheKey,
          result,
          this.currenciesService.ttl
        )
      }
      return result
    } catch (e: unknown) {
      console.error(e)
      return null
    }
  }
}
