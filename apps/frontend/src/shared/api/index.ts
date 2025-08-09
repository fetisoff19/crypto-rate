import axios, { type AxiosInstance } from 'axios'
import { onRequest, onRequestError, onResponse, onResponseError, } from '@/shared/api/helpers'

export const SERVER_URL: string = import.meta.env.VITE_SERVER_URL ?? '3000'

const api: AxiosInstance = axios.create({
	baseURL: `${SERVER_URL}/api/`,
	headers: {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	}
})

api.interceptors.request.use(onRequest, onRequestError)
api.interceptors.response.use(onResponse, onResponseError)

export default api
