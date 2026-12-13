import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

type ApiErrorResponse = {
  error?: string
}

export class ApiError extends Error {
  readonly status?: number

  constructor(
    message: string,
    status?: number,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const apiClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  config.withCredentials = true
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    const message = error.response?.data?.error ?? error.message
    return Promise.reject(new ApiError(message || 'The request could not be completed.', error.response?.status))
  },
)

export default apiClient
