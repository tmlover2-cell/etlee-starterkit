/**
 * 애플리케이션 전역 상수 정의
 */

/**
 * 반응형 브레이크포인트 (픽셀 단위)
 */
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1280,
} as const

/**
 * 애니메이션 지속 시간 (밀리초)
 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const

/**
 * Toast 알림 지속 시간 (밀리초)
 */
export const TOAST_DURATION = 3000

/**
 * 입력값 검증 제한
 */
export const VALIDATION_LIMITS = {
  NAME: {
    MIN: 2,
    MAX: 50,
  },
  EMAIL: {
    MIN: 1,
    MAX: 100,
  },
  USERNAME: {
    MIN: 3,
    MAX: 20,
  },
  PASSWORD: {
    MIN: 8,
    MAX: 100,
  },
} as const
