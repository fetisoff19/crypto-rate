import { AxiosError } from 'axios'


export const onResponseError = async (
	e: AxiosError<{ message: string }>
): Promise<AxiosError> => {
	console.error('onResponseError', e)
	return Promise.reject(e)
}
