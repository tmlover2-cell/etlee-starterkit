/**
 * API 에러를 나타내는 커스텀 에러 클래스
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * 에러를 일관된 형식으로 처리하는 함수
 * @param error - 처리할 에러 객체
 * @returns 표준화된 에러 객체
 */
export function handleError(error: unknown): {
  message: string
  statusCode: number
  code?: string
} {
  // ApiError 인스턴스인 경우
  if (error instanceof ApiError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
      code: error.code,
    }
  }

  // 표준 Error 인스턴스인 경우
  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: 500,
    }
  }

  // 기타 알 수 없는 에러
  return {
    message: '알 수 없는 에러가 발생했습니다.',
    statusCode: 500,
  }
}

/**
 * 개발 환경에서 에러를 로깅하는 함수
 * @param error - 로깅할 에러
 * @param context - 에러 발생 컨텍스트
 */
export function logError(error: unknown, context?: string): void {
  if (process.env.NODE_ENV === 'development') {
    console.error(`[Error${context ? ` in ${context}` : ''}]:`, error)
  }
}
