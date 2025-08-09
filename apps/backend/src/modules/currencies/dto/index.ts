import {
  ApiGetPairParam,
  currencies,
  type Currency
} from '@crypto-rate/shared'
import { IsIn } from 'class-validator'

export class GetPairDto implements ApiGetPairParam {
  @IsIn(currencies)
  currency: Currency

  @IsIn(currencies)
  convertTo: Currency
}
