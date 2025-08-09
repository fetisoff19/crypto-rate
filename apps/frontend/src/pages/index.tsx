import { isCurrency, roundTo, useWorkoutGetOne } from '@/entities/currencies'
import { currencies, type Currency } from '@crypto-rate/shared'
import { type ChangeEvent, useState } from 'react'

const MainPage = () => {
	const [
		[convertTo, currency],
		setCurrencies
	] = useState<[Currency, Currency]>([currencies[0], currencies[1]])
	const [firstValue, setFirstValue] = useState<number>(1)
	const { data, isLoading, isError } = useWorkoutGetOne({ convertTo, currency } )
	
	function changeCurrency(value: string, type: 'first' | 'second') {
		if (isCurrency(value)){
			if (type === 'first') {
				setCurrencies(([_, second]) => [value, second])
			}
			if(type === 'second'){
				setCurrencies(([first]) => [first, value])
			}
		}
	}
	
	function handleInput (e: ChangeEvent<HTMLInputElement>, type: 'first' | 'second'){
		const valueAsNumber = Number(e.target.value)
		if (type === 'first') {
			setFirstValue(() => valueAsNumber)
		}
		if (type === 'second') {
			setFirstValue(() => valueAsNumber / (data?.price ?? 0))
		}
	}
	
	function swap() {
		setCurrencies(([first, second]) => [second, first])
	}
	
	return (
		<div className="relative min-h-screen flex flex-col items-center justify-center p-4 bg-base-200">
			<div className="fixed top-0 left-0 w-full p-4 bg-base-100 shadow-lg z-50">
				<div className="flex items-center justify-center">
					<h1 className="text-3xl font-bold text-primary text-left">
						Crypto Rate
					</h1>
				</div>
			</div>
			<div className="flex flex-col items-center gap-8 p-6 bg-base-100 rounded-lg shadow-xl">
				<div className="flex items-center gap-4">
					<div className="flex flex-col gap-2">
						<div className="flex items-end gap-2">
							<label className="select">
								<select
									value={convertTo}
									className="select"
									onChange={(e) => changeCurrency(e.target.value, 'first')}
								>
									{currencies.map((c) => (
										<option key={c}>{c}</option>
									))}
								</select>
							</label>
							<input
								value={roundTo(firstValue)}
								onChange={(e) => handleInput(e, 'first')}
								type="number"
								placeholder="Type here"
								className="input"
							/>
						</div>
						<div className="flex items-end gap-2">
							<label className="select">
								<select
									value={currency}
									className="select"
									onChange={(e) => changeCurrency(e.target.value, 'second')}
								>
									{currencies.map((c) => (
										<option key={c}>{c}</option>
									))}
								</select>
							</label>
							<input
								value={data?.price !== undefined ? roundTo(firstValue * data?.price) : 0}
								disabled={data?.price === undefined}
								onChange={(e) => handleInput(e, 'second')}
								type="number"
								className="input"
							/>
						</div>
					</div>
					<button className="btn btn-xl btn-accent" onClick={swap}>
						Swap
					</button>
				</div>
				{
					isError ?
						<div className="stat h-28">
							<div className="stat-title">Something went wrong...</div>
							<div className="stat-value">
								Try again later
							</div>
						</div>
						:
						isLoading ?
						<div className="stat flex flex-col gap-2 h-28">
							<div className="skeleton h-4 w-28 stat-title"></div>
							<div className="skeleton h-8 w-full stat-value"></div>
							<div className="skeleton h-4 w-full stat-desc"></div>
						</div>
						:
						<div className="stat h-28">
							<div className="stat-title">Last updated</div>
							<div className="stat-value">
								{data?.last_updated ? new Date(data?.last_updated).toLocaleTimeString() : 'no data'}
							</div>
							<div className="stat-desc">
								{data?.last_updated ? new Date(data?.last_updated).toLocaleDateString() : 'no data'}
							</div>
						</div>
				}
			</div>
		</div>
	)

}

export default MainPage
