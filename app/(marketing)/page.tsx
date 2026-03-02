import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Layers, Zap, Palette } from "lucide-react"

export default function Home() {
  return (
    <div className="container py-16 md:py-24">
      {/* 히어로 섹션 */}
      <section className="flex flex-col items-center gap-8 text-center">
        <div className="flex gap-2">
          <Badge variant="secondary">Next.js 16</Badge>
          <Badge variant="secondary">TailwindCSS v4</Badge>
          <Badge variant="secondary">Shadcn/ui</Badge>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          빠르게 시작하는
          <br />
          웹 개발 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Next.js App Router, TailwindCSS v4, Shadcn/ui가 사전 설정된 현대적인 웹 개발 스타터킷입니다.
          다크모드, 반응형 레이아웃, 필수 컴포넌트가 모두 준비되어 있습니다.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/dashboard">시작하기</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">더 알아보기</Link>
          </Button>
        </div>
      </section>

      {/* 기능 섹션 */}
      <section className="mt-24 grid gap-8 md:grid-cols-3">
        <Card>
          <CardHeader>
            <Layers className="mb-2 h-10 w-10" />
            <CardTitle>현대적인 스택</CardTitle>
            <CardDescription>
              Next.js 16 App Router, React Server Components, TailwindCSS v4를 사용한 최신 웹 개발 환경
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Zap className="mb-2 h-10 w-10" />
            <CardTitle>빠른 개발</CardTitle>
            <CardDescription>
              사전 구성된 레이아웃, UI 컴포넌트, 라우팅으로 즉시 개발을 시작할 수 있습니다
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Palette className="mb-2 h-10 w-10" />
            <CardTitle>다크모드 지원</CardTitle>
            <CardDescription>
              next-themes를 활용한 완벽한 다크모드 지원. 라이트, 다크, 시스템 모드 전환 가능
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* 기술 스택 섹션 */}
      <section className="mt-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold">포함된 기술 스택</h2>
          <p className="mt-4 text-muted-foreground">
            프로덕션 준비가 완료된 최고의 도구들
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next.js 16</CardTitle>
              <CardDescription>App Router & Server Components</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">TailwindCSS v4</CardTitle>
              <CardDescription>유틸리티 우선 CSS 프레임워크</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Shadcn/ui</CardTitle>
              <CardDescription>재사용 가능한 UI 컴포넌트</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">TypeScript</CardTitle>
              <CardDescription>타입 안정성 보장</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  )
}
