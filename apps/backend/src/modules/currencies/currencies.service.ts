import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import {
  ApiGetPairResponse,
  CoinMarketConversionResponse,
  Currency
} from '@crypto-rate/shared'
import * as _ from 'lodash'
import { FetchService } from '../fetch/fetch.service'
import { PairRepository } from '../../db/repository'

@Injectable()
export class CurrenciesService {
  constructor(
    private readonly configService: ConfigService,
    private readonly fetchService: FetchService,
    private readonly pairRepository: PairRepository
  ) {}
  public readonly ttl: number = 15 * 60 * 1000

  public async getPair(
    currency: Currency,
    convertTo: Currency
  ): Promise<ApiGetPairResponse | null> {
    try {
      const result = await this.getFromApi(currency, convertTo)
      if (result) {
        const model = this.pairRepository.create({
          convert_to: result.convertTo,
          currency: result.currency,
          price: result.price,
          amount: 1
        })
        await this.pairRepository.save(model)
        return result
      }
      const lastPairFromDb = await this.pairRepository.getLastPair(
        currency,
        convertTo
      )
      if (lastPairFromDb) {
        return {
          convertTo: lastPairFromDb.convert_to,
          currency: lastPairFromDb.currency,
          last_updated: lastPairFromDb.created_at.toISOString(),
          price: lastPairFromDb.price
        }
      }
    } catch (e) {
      console.log(51)
      return null
    }
  }

  private async getFromApi(currency: Currency, convertTo: Currency) {
    try {
      const token = this.configService.get<string>('coinMarketCap.token')
      const url = this.configService.get<string>('coinMarketCap.url')
      const urlWithParams = this.fetchService.buildUrl(url, {
        amount: 1,
        symbol: currency,
        convert: convertTo
      })
      const response =
        await this.fetchService.fetch<CoinMarketConversionResponse>(
          urlWithParams,
          {
            'X-CMC_PRO_API_KEY': token
          }
        )
      return this.convertResponse(response, convertTo)
    } catch (e) {
      return null
    }
  }

  public convertResponse(
    response: CoinMarketConversionResponse | undefined,
    convertTo: Currency
  ): ApiGetPairResponse {
    const data = response?.data?.[0]
    if (!data) {
      return null
    }
    const currency = _.get(data, 'symbol')
    const quote = _.get(data, `quote.${convertTo}`)
    const last_updated = _.get(quote, 'last_updated')
    const price = _.get(quote, 'price')
    if (!last_updated || !currency || price === undefined) {
      return null
    }
    return {
      last_updated,
      currency,
      convertTo,
      price
    }
  }
}
