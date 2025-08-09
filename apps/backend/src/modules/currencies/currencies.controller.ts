import { Controller, Get, Query, Res } from '@nestjs/common'
import { GetPairDto } from './dto'
import { type ApiGetPairResponse } from '@crypto-rate/shared'
import { InjectQueue } from '@nestjs/bull'
import { type Queue } from 'bull'
import { type FastifyReply } from 'fastify'

@Controller('')
export class CurrenciesController {
  constructor(
    @InjectQueue('currencies') private readonly currenciesQueue: Queue
  ) {}

  @Get('pair')
  async getPair(
    @Query() dto: GetPairDto,
    @Res() res: FastifyReply
  ): Promise<ApiGetPairResponse | null> {
    try {
      const job = await this.currenciesQueue.add('pair', { ...dto })
      const result: ApiGetPairResponse | null = await job.finished()
      if (result) {
        return res.status(200).send(result)
      }
      return res.status(404).send(result)
    } catch (e: unknown) {
      return res.status(500).send({ message: 'Server error' })
    }
  }
}
