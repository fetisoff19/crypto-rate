import { Injectable } from '@nestjs/common'
import { HttpService } from '@nestjs/axios'
import { URL, URLSearchParams } from 'url'

@Injectable()
export class FetchService {
  constructor(private readonly httpService: HttpService) {}

  public buildUrl(baseUrl: string, params?: Record<string, any>): string {
    if (!params || Object.keys(params).length === 0) {
      return baseUrl
    }

    const url = new URL(baseUrl)
    const searchParams = new URLSearchParams()

    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value))
      }
    }

    url.search = searchParams.toString()
    return url.toString()
  }

  public async fetch<T>(url: string, headers?: Record<string, any>) {
    try {
      const res = await this.httpService.axiosRef.get<T>(url, {
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      })
      return res.data
    } catch (e: unknown) {
      return null
    }
  }
}
