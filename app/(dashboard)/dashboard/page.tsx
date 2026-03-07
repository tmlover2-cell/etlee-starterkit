import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const stats = [
    {
      id: "total-projects",
      title: "총 프로젝트",
      value: "12",
      description: "지난 달 대비 +2",
      trend: "up",
    },
    {
      id: "active-users",
      title: "활성 사용자",
      value: "573",
      description: "지난 주 대비 +48",
      trend: "up",
    },
    {
      id: "completion-rate",
      title: "완료율",
      value: "87%",
      description: "지난 달 대비 +5%",
      trend: "up",
    },
    {
      id: "response-time",
      title: "응답 시간",
      value: "234ms",
      description: "지난 주 대비 -12ms",
      trend: "down",
    },
  ]

  return (
    <div className="space-y-8">
      {/* 헤더 섹션 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="mt-2 text-muted-foreground">
          프로젝트 현황과 주요 지표를 한눈에 확인하세요
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Badge variant={stat.trend === "up" ? "default" : "secondary"}>
                {stat.trend === "up" ? "↑" : "↓"}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 환영 메시지 */}
      <Card>
        <CardHeader>
          <CardTitle>환영합니다!</CardTitle>
          <CardDescription>
            Web Starter Kit으로 빠르게 웹 개발을 시작하세요
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            이 대시보드는 Next.js App Router, TailwindCSS v4, Shadcn/ui로 구성되어 있습니다.
          </p>
          <div className="space-y-2">
            <h4 className="font-medium">시작하기:</h4>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
              <li>
                <code className="rounded bg-muted px-1 py-0.5">app/(dashboard)/dashboard/page.tsx</code> 파일을 수정하여 대시보드를 커스터마이징하세요
              </li>
              <li>
                <code className="rounded bg-muted px-1 py-0.5">components/layout/app-sidebar.tsx</code>에서 사이드바 메뉴를 추가하세요
              </li>
              <li>설정 페이지에서 애플리케이션 설정을 관리하세요</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* 최근 활동 */}
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>최근 프로젝트 변경 사항</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: "activity-1", action: "프로젝트 생성", detail: "새로운 웹사이트 프로젝트", time: "2시간 전" },
              { id: "activity-2", action: "설정 변경", detail: "다크모드 활성화", time: "5시간 전" },
              { id: "activity-3", action: "컴포넌트 추가", detail: "Button 컴포넌트 스타일 업데이트", time: "1일 전" },
            ].map((activity) => (
              <div
                key={activity.id}
                className="flex items-start justify-between border-b pb-4 last:border-0"
              >
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.detail}</p>
                </div>
                <span className="text-sm text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
