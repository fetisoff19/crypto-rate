import { Test, TestingModule } from '@nestjs/testing'
import { CurrenciesService } from './currencies.service'
import { HttpService } from '@nestjs/axios'
import { ConfigService } from '@nestjs/config'
import { CoinMarketConversionResponse } from '@crypto-rate/shared'
import { FetchService } from '../fetch/fetch.service'
import { PairRepository } from '../../db/repository'

const dateAsString = new Date().toISOString()

describe('CurrenciesService', () => {
  let service: CurrenciesService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CurrenciesService,
        {
          provide: HttpService,
          useValue: {}
        },
        {
          provide: ConfigService,
          useValue: {}
        },
        {
          provide: FetchService,
          useValue: {}
        },
        {
          provide: PairRepository,
          useValue: {}
        }
      ]
    }).compile()
    service = module.get<CurrenciesService>(CurrenciesService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
  it('should return null', () => {
    const result = service.convertResponse(undefined, 'TON')
    expect(result).toBe(null)
  })
  it('should return null', () => {
    expect(
      service.convertResponse(
        { data: null } as CoinMarketConversionResponse,
        'TON'
      )
    ).toBe(null)
  })
  it('should return null', () => {
    expect(
      service.convertResponse(
        { data: [] } as CoinMarketConversionResponse,
        'TON'
      )
    ).toBe(null)
  })
  it('should return null', () => {
    expect(
      service.convertResponse(
        {
          data: [
            {
              id: 0,
              symbol: 'USDT',
              name: '',
              amount: 0,
              last_updated: '',
              quote: {}
            }
          ]
        } as CoinMarketConversionResponse,
        'TON'
      )
    ).toBe(null)
  })
  it('should return current result', () => {
    const response: CoinMarketConversionResponse = {
      data: [
        {
          id: 0,
          symbol: 'USDT',
          name: '',
          amount: 0,
          last_updated: dateAsString,
          quote: {
            TON: {
              last_updated: dateAsString,
              price: 0
            }
          }
        }
      ],
      status: {
        timestamp: dateAsString,
        error_code: 0,
        error_message: '',
        elapsed: 0,
        credit_count: 0,
        notice: ''
      }
    }
    expect(service.convertResponse(response, 'TON')).toStrictEqual({
      price: 0,
      last_updated: dateAsString,
      currency: 'USDT',
      convertTo: 'TON'
    })
  })
})
