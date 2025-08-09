import { currencies, type Currency } from '@crypto-rate/shared'

export function roundTo(num: number, precision = 5) {
	return Math.round((num + Number.EPSILON) * Math.pow(10, precision)) / Math.pow(10, precision)
}

export function isCurrency(value: string): value is Currency {
	return currencies.includes(value as never)
}
