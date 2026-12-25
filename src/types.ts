export interface Pagination {
  page: number
  size: number
  totalItems: number
  totalPages: number
}

export interface APIError {
  code: string
  timestamp: string
}

export interface APIResponse<T> {
  success: boolean
  message: string
  data: T | null
  pagination?: Pagination
  error?: APIError
}
