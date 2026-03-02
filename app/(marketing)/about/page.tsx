import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

export default function AboutPage() {
  const techStack = [
    { name: "Next.js 16", description: "React 기반 풀스택 프레임워크" },
    { name: "TailwindCSS v4", description: "유틸리티 우선 CSS 프레임워크" },
    { name: "Shadcn/ui", description: "Radix UI 기반 컴포넌트 라이브러리" },
    { name: "next-themes", description: "다크모드 구현 라이브러리" },
    { name: "TypeScript", description: "타입 안정성을 위한 자바스크립트 슈퍼셋" },
    { name: "Lucide Icons", description: "아름다운 오픈소스 아이콘 세트" },
  ]

  const features = [
    "App Router 기반 파일 시스템 라우팅",
    "Server Components & Client Components 구분",
    "Route Groups를 통한 레이아웃 분리",
    "다크모드 완벽 지원 (라이트/다크/시스템)",
    "반응형 사이드바 (모바일 drawer, 데스크톱 고정)",
    "10개 이상의 재사용 가능한 UI 컴포넌트",
    "TypeScript로 타입 안정성 보장",
    "TailwindCSS v4 최신 기능 활용",
  ]

  return (
    <div className="container py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        {/* 소개 섹션 */}
        <section className="space-y-4">
          <Badge>About</Badge>
          <h1 className="text-4xl font-bold tracking-tight">Web Starter Kit</h1>
          <p className="text-lg text-muted-foreground">
            초보자부터 숙련된 개발자까지 누구나 빠르게 웹 프로젝트를 시작할 수 있도록 설계된
            Next.js 기반 스타터킷입니다. 현대적인 웹 개발에 필요한 모든 기본 설정과 컴포넌트가
            사전 구성되어 있어, 프로젝트 설정에 시간을 낭비하지 않고 즉시 개발을 시작할 수 있습니다.
          </p>
        </section>

        {/* 기술 스택 섹션 */}
        <section className="mt-16 space-y-6">
          <h2 className="text-2xl font-bold">기술 스택</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {techStack.map((tech) => (
              <Card key={tech.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{tech.name}</CardTitle>
                  <CardDescription>{tech.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* 주요 기능 섹션 */}
        <section className="mt-16 space-y-6">
          <h2 className="text-2xl font-bold">주요 기능</h2>
          <Card>
            <CardHeader>
              <CardTitle>포함된 기능들</CardTitle>
              <CardDescription>
                프로덕션 준비가 완료된 기능들이 모두 포함되어 있습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* 시작하기 섹션 */}
        <section className="mt-16 space-y-6">
          <h2 className="text-2xl font-bold">시작하기</h2>
          <Card>
            <CardHeader>
              <CardTitle>설치 및 실행</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 font-medium">1. 의존성 설치</p>
                <code className="block rounded-lg bg-muted p-4">npm install</code>
              </div>
              <div>
                <p className="mb-2 font-medium">2. 개발 서버 실행</p>
                <code className="block rounded-lg bg-muted p-4">npm run dev</code>
              </div>
              <div>
                <p className="mb-2 font-medium">3. 프로덕션 빌드</p>
                <code className="block rounded-lg bg-muted p-4">npm run build</code>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
