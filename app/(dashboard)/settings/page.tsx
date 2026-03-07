"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  profileSettingsSchema,
  notificationSettingsSchema,
  passwordChangeSchema,
  type ProfileSettingsFormData,
  type NotificationSettingsFormData,
  type PasswordChangeFormData,
} from "@/lib/validation-schemas"
import { apiClient } from "@/lib/api-client"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function SettingsPage() {
  const { toast } = useToast()
  const [isProfileLoading, setIsProfileLoading] = useState(false)
  const [isPasswordLoading, setIsPasswordLoading] = useState(false)

  // 프로필 폼
  const profileForm = useForm<ProfileSettingsFormData>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: {
      name: "홍길동",
      email: "example@email.com",
      username: "username",
    },
  })

  // 알림 폼
  const notificationForm = useForm<NotificationSettingsFormData>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: {
      emailNotifications: true,
      pushNotifications: false,
      weeklyDigest: true,
    },
  })

  // 비밀번호 폼
  const passwordForm = useForm<PasswordChangeFormData>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  // 프로필 저장 핸들러
  const handleProfileSave = async (data: ProfileSettingsFormData) => {
    setIsProfileLoading(true)

    try {
      const response = await apiClient<ProfileSettingsFormData>(
        "/api/settings/profile",
        {
          method: "POST",
          body: JSON.stringify(data),
        }
      )

      if (response.success) {
        toast({
          title: "성공",
          description: "프로필이 성공적으로 저장되었습니다.",
          variant: "default",
        })
      } else {
        toast({
          title: "오류",
          description: response.error?.message || "프로필 저장에 실패했습니다.",
          variant: "destructive",
        })
      }
    } catch {
      toast({
        title: "오류",
        description: "프로필 저장 중 오류가 발생했습니다.",
        variant: "destructive",
      })
    } finally {
      setIsProfileLoading(false)
    }
  }

  // 알림 설정 저장 핸들러
  const handleNotificationSave = async () => {
    // TODO: 실제 API 호출로 알림 설정 저장
    // const data = notificationForm.getValues()

    toast({
      title: "성공",
      description: "알림 설정이 저장되었습니다.",
      variant: "default",
    })
  }

  // 비밀번호 변경 핸들러
  const handlePasswordChange = async (data: PasswordChangeFormData) => {
    setIsPasswordLoading(true)

    try {
      const response = await apiClient("/api/settings/password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        }),
      })

      if (response.success) {
        toast({
          title: "성공",
          description: "비밀번호가 성공적으로 변경되었습니다.",
          variant: "default",
        })
        passwordForm.reset()
      } else {
        toast({
          title: "오류",
          description: response.error?.message || "비밀번호 변경에 실패했습니다.",
          variant: "destructive",
        })
      }
    } catch {
      toast({
        title: "오류",
        description: "비밀번호 변경 중 오류가 발생했습니다.",
        variant: "destructive",
      })
    } finally {
      setIsPasswordLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* 헤더 섹션 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">설정</h1>
        <p className="mt-2 text-muted-foreground">
          애플리케이션 설정을 관리하세요
        </p>
      </div>

      {/* 프로필 설정 */}
      <form onSubmit={profileForm.handleSubmit(handleProfileSave)}>
        <Card>
          <CardHeader>
            <CardTitle>프로필 설정</CardTitle>
            <CardDescription>
              사용자 프로필 정보를 업데이트하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input
                id="name"
                placeholder="홍길동"
                {...profileForm.register("name")}
                aria-invalid={!!profileForm.formState.errors.name}
                aria-describedby={
                  profileForm.formState.errors.name ? "name-error" : undefined
                }
              />
              {profileForm.formState.errors.name && (
                <p
                  id="name-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {profileForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                {...profileForm.register("email")}
                aria-invalid={!!profileForm.formState.errors.email}
                aria-describedby={
                  profileForm.formState.errors.email ? "email-error" : undefined
                }
              />
              {profileForm.formState.errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {profileForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">사용자명</Label>
              <Input
                id="username"
                placeholder="username"
                {...profileForm.register("username")}
                aria-invalid={!!profileForm.formState.errors.username}
                aria-describedby={
                  profileForm.formState.errors.username
                    ? "username-error"
                    : undefined
                }
              />
              {profileForm.formState.errors.username && (
                <p
                  id="username-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {profileForm.formState.errors.username.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={isProfileLoading}>
                {isProfileLoading ? "저장 중..." : "프로필 저장"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* 알림 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>알림 설정</CardTitle>
          <CardDescription>알림 수신 방법을 선택하세요</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="emailNotifications">이메일 알림</Label>
              <p className="text-sm text-muted-foreground">
                중요한 업데이트를 이메일로 받습니다
              </p>
            </div>
            <input
              id="emailNotifications"
              type="checkbox"
              className="h-4 w-4"
              {...notificationForm.register("emailNotifications")}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="pushNotifications">푸시 알림</Label>
              <p className="text-sm text-muted-foreground">
                새로운 기능과 업데이트 소식을 받습니다
              </p>
            </div>
            <input
              id="pushNotifications"
              type="checkbox"
              className="h-4 w-4"
              {...notificationForm.register("pushNotifications")}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="weeklyDigest">주간 요약</Label>
              <p className="text-sm text-muted-foreground">
                매주 활동 요약을 받습니다
              </p>
            </div>
            <input
              id="weeklyDigest"
              type="checkbox"
              className="h-4 w-4"
              {...notificationForm.register("weeklyDigest")}
            />
          </div>

          <div className="flex justify-end">
            <Button type="button" onClick={handleNotificationSave}>
              알림 설정 저장
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 보안 설정 */}
      <form onSubmit={passwordForm.handleSubmit(handlePasswordChange)}>
        <Card>
          <CardHeader>
            <CardTitle>보안</CardTitle>
            <CardDescription>계정 보안을 관리하세요</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">현재 비밀번호</Label>
              <Input
                id="current-password"
                type="password"
                {...passwordForm.register("currentPassword")}
                aria-invalid={!!passwordForm.formState.errors.currentPassword}
                aria-describedby={
                  passwordForm.formState.errors.currentPassword
                    ? "current-password-error"
                    : undefined
                }
              />
              {passwordForm.formState.errors.currentPassword && (
                <p
                  id="current-password-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {passwordForm.formState.errors.currentPassword.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-password">새 비밀번호</Label>
              <Input
                id="new-password"
                type="password"
                {...passwordForm.register("newPassword")}
                aria-invalid={!!passwordForm.formState.errors.newPassword}
                aria-describedby={
                  passwordForm.formState.errors.newPassword
                    ? "new-password-error"
                    : undefined
                }
              />
              {passwordForm.formState.errors.newPassword && (
                <p
                  id="new-password-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {passwordForm.formState.errors.newPassword.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">비밀번호 확인</Label>
              <Input
                id="confirm-password"
                type="password"
                {...passwordForm.register("confirmPassword")}
                aria-invalid={!!passwordForm.formState.errors.confirmPassword}
                aria-describedby={
                  passwordForm.formState.errors.confirmPassword
                    ? "confirm-password-error"
                    : undefined
                }
              />
              {passwordForm.formState.errors.confirmPassword && (
                <p
                  id="confirm-password-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {passwordForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="outline" disabled={isPasswordLoading}>
                {isPasswordLoading ? "변경 중..." : "비밀번호 변경"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
