import { Injectable } from '@nestjs/common'
import { DataSource, Repository, SelectQueryBuilder } from 'typeorm'

import { PairModel } from '../model'
import { type Currency } from '@crypto-rate/shared'

@Injectable()
export class PairRepository extends Repository<PairModel> {
  constructor(private dataSource: DataSource) {
    super(PairModel, dataSource.createEntityManager())
  }

  protected getBaseQuery(): SelectQueryBuilder<PairModel> {
    return this.createQueryBuilder('pair')
  }

  public async getLastPair(
    currency: Currency,
    convert_to: Currency
  ): Promise<PairModel | null> {
    return this.findOne({
      where: { currency, convert_to },
      order: { created_at: 'DESC' }
    })
  }
}
