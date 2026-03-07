import { ApiError, handleError, logError } from './error-handler'

/**
 * API 응답 타입
 */
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code?: string
  }
}

/**
 * API 클라이언트 설정
 */
interface ApiClientOptions extends RequestInit {
  baseUrl?: string
}

/**
 * fetch를 래핑한 API 클라이언트
 * 자동으로 JSON 변환 및 에러 처리를 수행합니다.
 *
 * @param endpoint - API 엔드포인트 (예: '/api/users')
 * @param options - fetch 옵션
 * @returns API 응답 데이터
 */
export async function apiClient<T>(
  endpoint: string,
  options: ApiClientOptions = {}
): Promise<ApiResponse<T>> {
  const { baseUrl = '', ...fetchOptions } = options

  try {
    const url = `${baseUrl}${endpoint}`

    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        'Content-Type': 'application/json',
        ...fetchOptions.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      const error = new ApiError(
        data.error?.message || '요청 처리 중 에러가 발생했습니다.',
        response.status,
        data.error?.code
      )
      logError(error, `API ${endpoint}`)

      return {
        success: false,
        error: {
          message: error.message,
          code: error.code,
        },
      }
    }

    return {
      success: true,
      data: data.data || data,
    }
  } catch (error) {
    logError(error, `API ${endpoint}`)
    const handledError = handleError(error)

    return {
      success: false,
      error: {
        message: handledError.message,
        code: handledError.code,
      },
    }
  }
}
