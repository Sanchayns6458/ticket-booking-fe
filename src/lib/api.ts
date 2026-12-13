import type { ApiResponse } from '../types/api'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// request calls the API and returns the `data` field, or throws ApiError
// with the server's message.
export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(BASE_URL + path, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init.headers,
      },
    })
  } catch {
    // Offline, or the server is down. Status 0 marks it as a network error.
    throw new ApiError(0, 'could not reach the server')
  }

  let body: ApiResponse<T> | null = null
  try {
    body = await res.json()
  } catch {
    // Not JSON, e.g. the Go mux's plain "404 page not found".
  }

  if (!res.ok || !body?.status) {
    throw new ApiError(res.status, body?.message || res.statusText || 'Something went wrong')
  }

  return body.data as T
}
