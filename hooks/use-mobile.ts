import * as React from "react"
import { logError } from "@/lib/error-handler"
import { BREAKPOINTS } from "@/lib/constants"

const MOBILE_BREAKPOINT = BREAKPOINTS.MOBILE

/**
 * 현재 화면이 모바일 크기인지 확인하는 훅
 * SSR 환경에서도 안전하게 동작합니다.
 *
 * @returns 모바일 여부 (768px 미만)
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    // SSR 방어: window 객체 존재 여부 확인
    if (typeof window === 'undefined') {
      return
    }

    try {
      // matchMedia 지원 여부 확인
      if (!window.matchMedia) {
        setIsMobile(false)
        return
      }

      const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
      const onChange = () => {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
      }

      mql.addEventListener("change", onChange)
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)

      return () => mql.removeEventListener("change", onChange)
    } catch (error) {
      // matchMedia 실패 시 Fallback
      logError(error, 'useIsMobile')
      setIsMobile(false)
    }
  }, [])

  // Hydration mismatch 방지: undefined일 때는 false 반환
  return !!isMobile
}
