# Web Starter Kit

초보자부터 숙련된 개발자까지 누구나 빠르게 웹 프로젝트를 시작할 수 있도록 설계된 Next.js 기반 스타터킷입니다.

## ✨ 주요 기능

- 🚀 **Next.js 16** - App Router와 Server Components 지원
- 🎨 **TailwindCSS v4** - 최신 CSS 프레임워크로 스타일링
- 🧩 **Shadcn/ui** - 10개 이상의 재사용 가능한 UI 컴포넌트
- 🌓 **다크모드** - 라이트/다크/시스템 모드 완벽 지원
- 📱 **반응형 레이아웃** - 모바일부터 데스크톱까지 대응
- 🎯 **TypeScript** - 타입 안정성 보장
- 🗂️ **Route Groups** - 효율적인 레이아웃 분리

## 🛠️ 기술 스택

- **프레임워크**: Next.js 16.1.6 (App Router)
- **언어**: TypeScript
- **스타일링**: TailwindCSS v4
- **UI 컴포넌트**: Shadcn/ui (Radix UI 기반)
- **아이콘**: Lucide Icons
- **다크모드**: next-themes

## 📦 포함된 컴포넌트

- Button - 다양한 스타일의 버튼
- Card - 콘텐츠 카드
- Input / Label - 폼 입력 요소
- Dropdown Menu - 드롭다운 메뉴
- Avatar - 사용자 아바타
- Separator - 구분선
- Badge - 뱃지/태그
- Dialog - 모달 다이얼로그
- Sidebar - 반응형 사이드바
- Sheet - 슬라이드 패널

## 🚀 시작하기

### 설치

```bash
# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 프로덕션 빌드

```bash
# 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📁 프로젝트 구조

```
.
├── app/
│   ├── (marketing)/          # 마케팅 페이지 (사이드바 없음)
│   │   ├── layout.tsx        # 마케팅 레이아웃
│   │   ├── page.tsx          # 랜딩 페이지
│   │   └── about/
│   │       └── page.tsx      # About 페이지
│   ├── (dashboard)/          # 대시보드 (사이드바 포함)
│   │   ├── layout.tsx        # 대시보드 레이아웃
│   │   ├── dashboard/
│   │   │   └── page.tsx      # 대시보드 메인
│   │   └── settings/
│   │       └── page.tsx      # 설정 페이지
│   ├── layout.tsx            # 루트 레이아웃 (다크모드 Provider)
│   └── globals.css           # 전역 스타일
├── components/
│   ├── ui/                   # Shadcn UI 컴포넌트
│   ├── layout/               # 레이아웃 컴포넌트
│   │   ├── app-sidebar.tsx   # 사이드바
│   │   ├── header.tsx        # 헤더
│   │   └── footer.tsx        # 푸터
│   ├── theme-provider.tsx    # 다크모드 Provider
│   └── theme-toggle.tsx      # 다크모드 토글
├── lib/
│   └── utils.ts              # 유틸리티 함수
└── hooks/
    └── use-mobile.ts         # 모바일 감지 훅
```

## 🎯 주요 페이지

- `/` - 랜딩 페이지 (기능 소개, 기술 스택)
- `/about` - 프로젝트 정보
- `/dashboard` - 대시보드 (통계, 최근 활동)
- `/settings` - 설정 페이지 (프로필, 알림, 보안)

## 🎨 커스터마이징

### 색상 변경

`app/globals.css` 파일에서 CSS 변수를 수정하여 색상 테마를 변경할 수 있습니다.

```css
@theme {
  --color-primary: oklch(0.6 0.2 260);
  --color-secondary: oklch(0.7 0.15 300);
}
```

### 사이드바 메뉴 추가

`components/layout/app-sidebar.tsx` 파일의 `menuItems` 배열에 새로운 메뉴를 추가하세요.

```tsx
const menuItems = [
  {
    title: "대시보드",
    url: "/dashboard",
    icon: Home,
  },
  // 여기에 새 메뉴 추가
]
```

### 새 페이지 추가

1. `app/(dashboard)` 또는 `app/(marketing)` 디렉토리에 새 폴더 생성
2. `page.tsx` 파일 추가
3. 필요한 경우 사이드바 메뉴 업데이트

## 📚 더 알아보기

- [Next.js 문서](https://nextjs.org/docs)
- [TailwindCSS 문서](https://tailwindcss.com/docs)
- [Shadcn/ui 문서](https://ui.shadcn.com)
- [Radix UI 문서](https://www.radix-ui.com)

## 📄 라이선스

MIT License

---

**Happy Coding! 🚀**
