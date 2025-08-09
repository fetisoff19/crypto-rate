import { Test, TestingModule } from '@nestjs/testing'
import { CurrenciesController } from './currencies.controller'
import { getQueueToken } from '@nestjs/bull'
import { CURRENCIES_QUEUE } from '../../common/queue.constants'

const mockBullQueue: any = {
  add: jest.fn(),
  process: jest.fn()
}

describe('CurrenciesController', () => {
  let controller: CurrenciesController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CurrenciesController],
      providers: [
        {
          provide: getQueueToken(CURRENCIES_QUEUE),
          useValue: mockBullQueue
        }
      ]
    }).compile()

    controller = module.get<CurrenciesController>(CurrenciesController)
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })
})
