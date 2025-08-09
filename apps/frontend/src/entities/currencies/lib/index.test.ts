import { describe, expect, it } from 'vitest'
import { roundTo, isCurrency } from './index'
import { currencies } from '../../../../../../libs/shared'

describe('roundTo', () => {
	it('should round a positive number down to the specified precision', () => {
		expect(roundTo(3.14159, 2)).toBe(3.14)
	})
	it('should round a positive number up to the specified precision', () => {
		expect(roundTo(3.14159, 3)).toBe(3.142)
	})
	it('should correctly round a negative number', () => {
		expect(roundTo(-3.14159, 2)).toBe(-3.14)
		expect(roundTo(-3.146, 2)).toBe(-3.15)
	})
	it('should use the default precision of 5 when none is provided', () => {
		expect(roundTo(1.23456789)).toBe(1.23457)
	})
	it('should round to the nearest integer when precision is 0', () => {
		expect(roundTo(5.67, 0)).toBe(6)
		expect(roundTo(5.49, 0)).toBe(5)
	})
	it('should handle floating-point inaccuracies correctly when rounding', () => {
		expect(roundTo(1.005, 2)).toBe(1.01)
	})
	it('should return 0 when the input number is 0', () => {
		expect(roundTo(0, 3)).toBe(0)
	})
	it('should not change the number if it already has the desired precision', () => {
		expect(roundTo(1.23, 2)).toBe(1.23)
	})
	it('should handle integer inputs correctly', () => {
		expect(roundTo(10, 2)).toBe(10)
	})
})

describe('isCurrency', () => {
	it('should return true for valid currency codes present in the currencies array', () => {
		for (const currency of currencies) {
			expect(isCurrency(currency)).toBe(true)
		}
	})
	it('should return false for currency codes not in the currencies array', () => {
		expect(isCurrency('CAD')).toBe(false)
		expect(isCurrency('JPY')).toBe(false)
		expect(isCurrency('SOME_RANDOM_STRING')).toBe(false)
	})
	it('should be case-sensitive and return false for lowercase or mixed-case codes', () => {
		expect(isCurrency('usd')).toBe(false)
		expect(isCurrency('Eur')).toBe(false)
	})
	it('should return false for empty or non-currency strings', () => {
		expect(isCurrency('')).toBe(false)
		expect(isCurrency('123')).toBe(false)
		expect(isCurrency(' ')).toBe(false)
	})
})
