import { NextRequest, NextResponse } from 'next/server'
import { profileSettingsSchema } from '@/lib/validation-schemas'
import { handleError, logError } from '@/lib/error-handler'

/**
 * 프로필 설정 업데이트 API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Zod 스키마로 입력값 검증
    const validatedData = profileSettingsSchema.parse(body)

    // TODO: 실제 데이터베이스에 저장
    // 현재는 모의 데이터 반환
    const savedProfile = {
      id: '1',
      ...validatedData,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      data: savedProfile,
    })
  } catch (error) {
    logError(error, 'POST /api/settings/profile')

    // Zod 검증 에러인 경우
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        {
          success: false,
          error: {
            message: '입력값이 올바르지 않습니다.',
            code: 'VALIDATION_ERROR',
          },
        },
        { status: 400 }
      )
    }

    const handledError = handleError(error)
    return NextResponse.json(
      {
        success: false,
        error: {
          message: handledError.message,
          code: handledError.code,
        },
      },
      { status: handledError.statusCode }
    )
  }
}
