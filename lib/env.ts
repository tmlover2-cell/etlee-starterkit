/**
 * 환경 변수 타입 정의
 */
interface Env {
  APP_NAME: string
  APP_URL: string
  API_BASE_URL: string
}

/**
 * 환경 변수 검증 함수
 */
function validateEnv(): Env {
  const requiredEnvVars = [
    'NEXT_PUBLIC_APP_NAME',
    'NEXT_PUBLIC_APP_URL',
    'NEXT_PUBLIC_API_BASE_URL',
  ]

  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  )

  if (missingVars.length > 0) {
    throw new Error(
      `다음 환경 변수가 설정되지 않았습니다: ${missingVars.join(', ')}`
    )
  }

  return {
    APP_NAME: process.env.NEXT_PUBLIC_APP_NAME!,
    APP_URL: process.env.NEXT_PUBLIC_APP_URL!,
    API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL!,
  }
}

// 타입 안전한 환경 변수 객체 export
export const env = validateEnv()
