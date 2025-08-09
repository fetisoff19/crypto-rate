import api from '@/shared/api'
import type { ApiGetPairParam, ApiGetPairResponse } from '@crypto-rate/shared'

export class CurrenciesApi {
	
	static async getPair(params: ApiGetPairParam): Promise<ApiGetPairResponse> {
		return api.get('pair', { params })
	}
}
