import { Column, Entity } from 'typeorm'
import { DefaultFields } from './_default'
import { type Currency } from '@crypto-rate/shared'

@Entity('pair')
export class PairModel extends DefaultFields {
  @Column({ type: 'text', name: 'currency', nullable: false })
  currency: Currency

  @Column({ type: 'text', name: 'convert_to', nullable: false })
  convert_to: Currency

  @Column({ type: 'real', name: 'amount', nullable: false, default: 1 })
  amount: number

  @Column({ type: 'real', name: 'price', nullable: false })
  price: number
}
