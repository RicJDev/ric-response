import { STATUS_CODES } from 'node:http'
import type { APIResponse, Pagination } from './types'

export function success<T>(
  message: string,
  data: T,
  pagination?: undefined,
): APIResponse<T>
export function success<T>(
  message: string,
  data: T[],
  pagination: Pagination,
): APIResponse<T[]>
export function success<T>(
  message: string,
  data: T | T[],
  pagination?: Pagination,
): APIResponse<T | T[]> {
  if (pagination !== undefined && !Array.isArray(data)) {
    throw new TypeError('Pagination requires data to be an array')
  }

  return {
    success: true,
    message,
    data,
    pagination,
  }
}

export function fail(statusCode: number, message: string): APIResponse<null> {
  return {
    success: false,
    message,
    data: null,
    error: {
      code: STATUS_CODES[statusCode] ?? 'Internal Server Error',
      timestamp: new Date().toISOString(),
    },
  }
}
