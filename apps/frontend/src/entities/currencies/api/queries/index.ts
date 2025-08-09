import { useQuery } from '@tanstack/react-query'
import { QUERY_KEY_GET_PAIR } from '@/entities/currencies/model'
import { CurrenciesApi } from '@/entities/currencies/api/api.ts'
import type { ApiGetPairParam } from '@crypto-rate/shared'

export function useWorkoutGetOne(params: ApiGetPairParam, enabled = true) {
	const { isLoading, isError, data, error, refetch } = useQuery({
		queryKey: [QUERY_KEY_GET_PAIR, params],
		queryFn: () => CurrenciesApi.getPair(params),
		staleTime: 60 * 60 * 1000,
		enabled,
	})
	return { isLoading, isError, data, error, refetch }
}
