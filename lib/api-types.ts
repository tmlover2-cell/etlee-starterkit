/**
 * API 응답 표준 타입 정의
 */

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: ApiError
  meta?: ApiMeta
}

export interface ApiError {
  message: string
  code?: string
  details?: unknown
}

export interface ApiMeta {
  timestamp?: string
  requestId?: string
  [key: string]: unknown
}

/**
 * Settings 관련 응답 타입
 */
export interface ProfileSettingsResponse {
  id: string
  name: string
  email: string
  username: string
  updatedAt: string
}

export interface PasswordChangeResponse {
  message: string
}
