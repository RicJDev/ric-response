import type { NextFunction, Request, Response } from 'express'
import { fail, success } from './envelope'
import type { Pagination } from './types'

type SuccessParams<T> = {
  message?: string
  status?: number
  data: T
  pagination?: undefined
}

type PaginatedSuccessParams<T> = {
  message?: string
  status?: number
  data: T[]
  pagination: Pagination
}

type FailParams = {
  message: string
  status: number
}

declare global {
  namespace Express {
    interface Response {
      success: {
        <T>(params: SuccessParams<T>): Response
        <T>(params: PaginatedSuccessParams<T>): Response
      }
      fail: ({ message, status }: FailParams) => Response
    }
  }
}

export const envelopeMiddleware = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  function sendSuccess<T>(params: SuccessParams<T>): Response
  function sendSuccess<T>(params: PaginatedSuccessParams<T>): Response
  function sendSuccess<T>(
    params: SuccessParams<T> | PaginatedSuccessParams<T>,
  ): Response {
    const { message = 'Ok', status = 200 } = params

    if (params.pagination !== undefined) {
      if (!Array.isArray(params.data)) {
        throw new TypeError('Pagination requires data to be an array')
      }

      return res
        .status(status)
        .json(success(message, params.data as T[], params.pagination))
    }

    return res.status(status).json(success(message, params.data))
  }

  res.success = sendSuccess

  res.fail = ({ message, status = 400 }) =>
    res.status(status).json(fail(status, message))

  next()
}
