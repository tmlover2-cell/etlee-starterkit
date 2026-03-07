import { NextRequest, NextResponse } from 'next/server'
import { handleError, logError } from '@/lib/error-handler'

/**
 * 비밀번호 변경 API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { currentPassword, newPassword } = body

    // TODO: 실제 비밀번호 검증 및 변경 로직 구현
    // 1. 현재 비밀번호 확인
    // 2. 새 비밀번호 해싱
    // 3. 데이터베이스 업데이트

    // 현재는 모의 응답
    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        {
          success: false,
          error: {
            message: '현재 비밀번호와 새 비밀번호를 모두 입력해주세요.',
            code: 'MISSING_FIELDS',
          },
        },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        message: '비밀번호가 성공적으로 변경되었습니다.',
      },
    })
  } catch (error) {
    logError(error, 'POST /api/settings/password')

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
