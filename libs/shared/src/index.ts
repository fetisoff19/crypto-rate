export const currencies = [
	'TON',
	'USDT',
	'BTC',
	'ETH'
] as const

export type Currency = typeof currencies[number]

export interface CoinMarketConversionResponse {
	status: Status;
	data: Data[];
}

interface Status {
	timestamp:      string;
	error_code:     number;
	error_message:  null | string;
	elapsed:        number;
	credit_count:   number;
	notice:         null | string;
}

interface Data {
	id:           number;
	symbol:       Currency;
	name:         string;
	amount:       number;
	last_updated: string;
	quote:        { [key: string]: QuoteItem };
}

interface QuoteItem {
	price:        number;
	last_updated: string;
}

export interface ApiGetPairResponse {
	currency: Currency
	convertTo: Currency
	last_updated: string
	price: number;
}


export interface ApiGetPairParam {
	currency: Currency;
	convertTo: Currency;
}
