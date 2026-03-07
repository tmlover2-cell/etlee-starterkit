import { z } from 'zod'
import { VALIDATION_LIMITS } from './constants'

/**
 * 프로필 설정 스키마
 */
export const profileSettingsSchema = z.object({
  name: z
    .string()
    .min(VALIDATION_LIMITS.NAME.MIN, `이름은 최소 ${VALIDATION_LIMITS.NAME.MIN}자 이상이어야 합니다.`)
    .max(VALIDATION_LIMITS.NAME.MAX, `이름은 최대 ${VALIDATION_LIMITS.NAME.MAX}자까지 가능합니다.`)
    .regex(
      /^[가-힣a-zA-Z\s]+$/,
      '이름은 한글, 영문, 공백만 사용 가능합니다.'
    ),
  email: z
    .string()
    .min(VALIDATION_LIMITS.EMAIL.MIN, '이메일을 입력해주세요.')
    .email('올바른 이메일 형식이 아닙니다.')
    .max(VALIDATION_LIMITS.EMAIL.MAX, `이메일은 최대 ${VALIDATION_LIMITS.EMAIL.MAX}자까지 가능합니다.`),
  username: z
    .string()
    .min(VALIDATION_LIMITS.USERNAME.MIN, `사용자명은 최소 ${VALIDATION_LIMITS.USERNAME.MIN}자 이상이어야 합니다.`)
    .max(VALIDATION_LIMITS.USERNAME.MAX, `사용자명은 최대 ${VALIDATION_LIMITS.USERNAME.MAX}자까지 가능합니다.`)
    .regex(
      /^[a-z0-9_]+$/,
      '사용자명은 소문자, 숫자, 언더스코어만 사용 가능합니다.'
    ),
})

/**
 * 알림 설정 스키마
 */
export const notificationSettingsSchema = z.object({
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  weeklyDigest: z.boolean(),
})

/**
 * 비밀번호 변경 스키마
 */
export const passwordChangeSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, '현재 비밀번호를 입력해주세요.'),
    newPassword: z
      .string()
      .min(VALIDATION_LIMITS.PASSWORD.MIN, `비밀번호는 최소 ${VALIDATION_LIMITS.PASSWORD.MIN}자 이상이어야 합니다.`)
      .max(VALIDATION_LIMITS.PASSWORD.MAX, `비밀번호는 최대 ${VALIDATION_LIMITS.PASSWORD.MAX}자까지 가능합니다.`)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        '비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.'
      ),
    confirmPassword: z
      .string()
      .min(1, '비밀번호 확인을 입력해주세요.'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다.',
    path: ['confirmPassword'],
  })

// TypeScript 타입 자동 생성
export type ProfileSettingsFormData = z.infer<typeof profileSettingsSchema>
export type NotificationSettingsFormData = z.infer<
  typeof notificationSettingsSchema
>
export type PasswordChangeFormData = z.infer<typeof passwordChangeSchema>
