# 코칭 상담 기록 (Coaching Session Log)

> 코디세이 미션 **「버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기」** 수행 결과물
> React SPA + Supabase로 만든 **제조기업 코칭 상담 기록 관리 서비스**

| 항목 | 링크 |
|---|---|
| 🌐 배포 URL | https://react-crud-app-sandy-nine.vercel.app |
| 💻 GitHub | https://github.com/kimjeongkuk/react-crud-app |
| 🧾 배포 실행 로그 | [docs/DEPLOY_LOG.md](docs/DEPLOY_LOG.md) — 배포 URL 접속 로그 + CRUD 요청 로그(POST 201 · GET 200 · PATCH 200 · DELETE 204) |
| 📘 작업 과정 기록 | [docs/PROCESS.md](docs/PROCESS.md) — 단계별 개념·명령어·전체 코드·확인·실수와 해결·예상 질문, **평가 대비 심화 Q&A 14개**, **역방향 학습 과제 8개** |

### 진행 현황

| 단계 | 내용 | 상태 |
|---|---|---|
| 1 | 프로젝트 기본 구성 (Vite, 폴더 구조, `.env` 보호) | ✅ 완료 |
| 2 | 라우팅 7개 + 공통 레이아웃 + 404 | ✅ 완료 |
| 3 | 재사용 컴포넌트 8개 | ✅ 완료 |
| 4 | Supabase 연결 (테이블, RLS, `.env`, 클라이언트) | ✅ 완료 |
| 5 | 커스텀 훅으로 목록·상세 조회 + 분류 필터 | ✅ 완료 |
| 6 | 등록·수정 폼(검증·제출 중 상태) + 삭제 + 성공 알림 | ✅ 완료 |
| 7 | 이벤트 → 상태 → 렌더링 지점 정리 (8곳) | ✅ 완료 |
| 8 | Vercel 배포 + 환경변수 등록 + 최종 점검 | ✅ 완료 |

---

## 목차

1. [미션 소개](#1-미션-소개)
2. [최종 결과물](#2-최종-결과물)
3. [과제 목표 — 스스로 설명하기](#3-과제-목표--스스로-설명하기)
4. [기능 요구 사항 — 구현 내용과 증적](#4-기능-요구-사항--구현-내용과-증적)
5. [보너스 과제](#5-보너스-과제)
6. [개발 환경](#6-개발-환경)
7. [제약 사항 준수](#7-제약-사항-준수)
8. [결과 화면](#8-결과-화면)
9. [트러블슈팅](#9-트러블슈팅)
10. [커밋 기록](#10-커밋-기록)

---

## 1. 미션 소개

### 서비스 주제
제조기업 코칭 현장에서 진행한 **상담 내용과 다음 액션(Next Action)을 기록·관리**하는 서비스입니다.
핵심 데이터는 **「상담 기록(session)」 한 종류**이며, 이것을 등록·조회·수정·삭제(CRUD)합니다.

### 이 미션에서 확인하고 싶은 것
> 사용자 이벤트 → 상태(state) 변화 → 렌더링 변화

이론으로만 알던 React의 동작 원리를 **직접 만든 화면에서 눈으로 확인**하는 것이 목표입니다.

### 핵심 데이터 설계

| 필드 | 타입 | 의미 | 필수 |
|---|---|---|---|
| `id` | bigint (자동 증가) | 고유 번호 | 자동 |
| `client_name` | text | 코칭 대상 회사 | ✅ |
| `title` | text | 상담 주제 | ✅ |
| `session_date` | date | 상담 날짜 (기본값: 오늘) | ✅ |
| `category` | text | 분류: 납기 / 원가 / 수익성 / TOC / 기타 | ✅ (기본값: 기타) |
| `content` | text | 상담 내용 | ✅ |
| `next_action` | text | 다음 할 일 | |
| `created_at` | timestamptz | 작성 시각 | 자동 |

> ⚠️ 배포된 사이트는 누구나 접속할 수 있으므로 **실제 고객 정보는 넣지 않고 가상의 샘플 데이터만** 사용합니다.

---

## 2. 최종 결과물

### 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프레임워크 | React **19.3.1** · react-dom **19.3.1** (Vite 템플릿) |
| 빌드 도구 | Vite v8.4.2 (create-vite v9.4.0) |
| 라우팅 | react-router-dom **7.18.7** |
| 백엔드(BaaS) | Supabase (PostgreSQL, Seoul 리전) — `@supabase/supabase-js` **2.120.0** |
| 언어 | JavaScript (JSX) |
| 스타일 | 순수 CSS (`src/index.css`) |
| 배포 | Vercel (GitHub `main` push 시 자동 배포) |

> 버전 확인 명령: `npm list react react-dom react-router-dom @supabase/supabase-js --depth=0` (2026-12-20 기준)

### 백엔드 선택 이유: 왜 Supabase인가 (평가 #16 보완)

미션 조건은 「Supabase 또는 Firebase 중 하나」. 상담 기록 데이터의 성격과 학습 목표를 기준으로 비교해 **Supabase**를 선택했습니다.

| 기준 | Supabase (선택) | Firebase | 내 판단 |
|---|---|---|---|
| 데이터 모양 | 관계형 DB(PostgreSQL), 행·열이 고정된 표 | 문서형 NoSQL(Firestore), 문서마다 구조 자유 | 상담 기록은 고객사명·제목·상담일·분류·내용처럼 **열이 고정된 표 데이터** → 표 구조가 자연스러움 |
| 정렬·조회 | `.order("session_date")`, `.eq("id", id)` — SQL처럼 읽힘 | 정렬·복합 조건에 인덱스 설정이 필요할 수 있음 | 최신순 정렬 + id 조회만 필요 → 코드가 짧고 설명하기 쉬움 |
| 테이블 준비 | SQL 편집기에서 `create table` + 샘플 데이터 한 번에 | 콘솔에서 컬렉션·문서 하나씩 생성 | 만든 과정을 SQL 그대로 기록해 **누구나 재현** 가능 |
| 결과 확인 | Table Editor에서 엑셀처럼 확인 | 문서 트리 형태 | CRUD가 DB에 반영됐는지 표로 증명하기 쉬움 (캡처 16) |
| React 연결 | `@supabase/supabase-js` + URL·publishable key 2개 | SDK 설정값 여러 개 | `.env` 변수 2개만 관리 → 보안 점검이 단순 |
| 확장성 | Auth·RLS를 같은 프로젝트에서 사용 | Auth·Rules 제공 | 보너스(로그인·보호 라우트)로 이어 가기 좋음 |

> Firebase가 나쁘다는 뜻이 아니라, 「열이 고정된 표 데이터 + SQL로 재현 가능한 설정」이라는 이 서비스의 조건에 Supabase가 더 맞았다는 판단입니다.

### Supabase 연동 어려움 사례 (선택 이유와 분리)

| # | 어려움 | 원인 | 해결 | 배운 점 | 상세 |
|---|---|---|---|---|---|
| 1 | `non ISO-8859-1 code point` 오류, 데이터 안 나옴 | `.env` 키 자리에 한글 안내 문구가 남아 HTTP 헤더에 한글이 들어감 | Connect 화면에서 다시 복사, `Select-String`으로 한글 2개 → 0개 확인 | 환경변수는 눈이 아니라 명령으로 검증 | T8 |
| 2 | 키 값이 `undefined` | `.env` 변수 이름과 코드의 `import.meta.env.VITE_…` 이름 불일치 | `VITE_SUPABASE_PUBLISHABLE_KEY`로 통일 (Vite는 `VITE_` 변수만 공개) | 이름 하나 차이도 「연결 안 됨」 → 누락 시 console.error | T8 |
| 3 | `relation "sessions" already exists` | 테이블 생성 SQL을 두 번 실행 | Table Editor에서 테이블·샘플 3건 확인 → 재실행 불필요 | 「이미 있음」 오류는 상태 확인부터 | T9 |
| 4 | Vercel 「already exists」 | 같은 환경변수를 두 번 등록 | 중복 행 삭제 후 재배포 → 배포 URL CRUD 정상 | `.env`는 GitHub에 안 올라가므로 대시보드에 정확히 한 번 | T12 |
| 5 | `/sessions/abcd` → bigint 오류 노출 | id 열(bigint)에 문자로 조회 | 조회 전 숫자 검사 → 「찾을 수 없음」 처리 | DB 타입을 알고 프론트에서 먼저 거르기 | T16 |
| 6 | 로그인 없이 CRUD 하려면 쓰기 권한 필요 | 미션은 RLS 필수 아님 | anon 허용 정책 + **가상 데이터만** 사용, secret·service_role 키 미사용 | Auth 도입 시 「본인 기록만」 정책으로 좁힐 계획 | — |

### 실행 방법 (로컬)

```bash
# 1. 저장소 복제
git clone https://github.com/kimjeongkuk/react-crud-app.git
cd react-crud-app

# 2. 의존성 설치
npm install

# 3. 환경변수 파일 만들기 (.env — GitHub에는 올라가지 않음)
#    Supabase 대시보드 → Connect → Framework: React / Vite 에서 값 복사
VITE_SUPABASE_URL=https://<프로젝트ID>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable 키>

# 4. 개발 서버 실행
npm run dev
# → http://localhost:5173
```

### 폴더 구조

```
react-crud-app/
├─ .env                  # Supabase 주소·키 (Git 제외)
├─ .gitignore            # .env 포함 확인 (25번째 줄)
├─ vercel.json           # SPA 새로고침 404 방지 (모든 경로 → index.html)
├─ index.html            # lang="ko", 제목 「코칭 상담 기록」
├─ package.json
└─ src/
   ├─ main.jsx           # BrowserRouter로 App 감싸기
   ├─ App.jsx            # 라우트 정의 (주소 → 페이지 지도)
   ├─ index.css          # 전역·컴포넌트 스타일
   ├─ pages/             # 라우트 단위 화면 (7개)
   │  ├─ HomePage.jsx
   │  ├─ SessionListPage.jsx
   │  ├─ SessionDetailPage.jsx
   │  ├─ SessionNewPage.jsx
   │  ├─ SessionEditPage.jsx
   │  ├─ AboutPage.jsx
   │  └─ NotFoundPage.jsx
   ├─ components/        # 재사용 UI 컴포넌트
   │  ├─ Layout.jsx      # 공통 헤더 + Outlet
   │  ├─ Button.jsx
   │  ├─ Loading.jsx
   │  ├─ ErrorState.jsx
   │  ├─ EmptyState.jsx
   │  ├─ Input.jsx
   │  ├─ TextArea.jsx
   │  ├─ Select.jsx
   │  ├─ SessionCard.jsx
   │  ├─ SessionList.jsx
   │  ├─ SessionForm.jsx  # 등록·수정 공용 폼
   │  └─ Notice.jsx       # 성공 알림
   ├─ hooks/             # 커스텀 훅
   │  ├─ useSessions.js       # 목록 조회
   │  └─ useSessionDetail.js  # 상세 1건 조회
   └─ lib/
      ├─ supabase.js     # Supabase 클라이언트 (앱 전체 공용)
      └─ sessionsApi.js  # 등록·수정·삭제 함수
```

---

## 3. 과제 목표 — 스스로 설명하기

### 3-1. 컴포넌트가 왜 필요하고, 어떤 기준으로 쪼갰나?
- **왜:** 버튼·로딩 표시·입력칸처럼 여러 화면에서 반복되는 모양을 **한 번 만들어 재사용**하면, 수정할 때 한 곳만 고치면 되고 화면마다 모양이 통일됩니다.
- **쪼갠 기준:**

| 기준 | 폴더 | 예 |
|---|---|---|
| **주소(URL) 하나에 대응하는 화면** | `pages/` | `SessionListPage`, `SessionDetailPage` |
| **두 곳 이상에서 쓰이는 UI 조각** | `components/` | `Button`, `Loading`, `Input` |
| **모든 페이지에 공통인 틀** | `components/Layout.jsx` | 헤더 + `Outlet` |
| **화면을 그리지 않는 로직·설정** | `hooks/`, `lib/` | `lib/supabase.js` |

### 3-2. props와 state의 차이, 상태를 어디에 두었나?

| | props | state |
|---|---|---|
| 누가 정하나 | **부모**가 넘겨줌 | 컴포넌트 **자신**이 기억 |
| 바꿀 수 있나 | 받는 쪽에서는 읽기 전용 | `setState`로 변경 → 다시 렌더링 |
| 비유 | 주문서 | 요리사의 메모 |

- **상향(끌어올리기):** `Input`은 값을 스스로 기억하지 않고, 부모 페이지의 state를 `value`·`onChange` props로 받습니다 → **controlled input**
- **하향(내려주기):** 부모의 state(`title`, `category` 등)를 `SessionCard`에 `session` prop으로 내려주면, 입력하는 즉시 카드가 바뀝니다.

### 3-3. useEffect는 언제 실행되고 데이터 요청과 어떤 관계인가?
- `useEffect(() => { ... }, [])` — 화면이 **처음 나타난 직후 한 번** 실행됩니다. (`[]` = 의존성 없음)
- 렌더링 중에 바로 데이터를 요청하면 요청 → state 변경 → 다시 렌더링 → 또 요청… 의 반복이 생길 수 있어, **데이터 요청은 useEffect 안에서** 합니다.
- 4단계 연결 테스트(`SessionListPage`)에서 `useEffect` 안에서 `supabase.from("sessions").select("*")`를 호출해 3건을 불러왔습니다.
- 5단계: 커스텀 훅 `useSessionDetail(id)`는 `useCallback(..., [id])`로 만든 요청 함수를 useEffect 의존성에 두어, **주소의 id가 바뀔 때마다 다시 요청**합니다.

### 3-4. 비동기 흐름의 로딩/성공/실패/빈 상태를 어떻게 표현했나?

| 상태 | 조건 | 표시 컴포넌트 |
|---|---|---|
| 로딩 | 응답을 기다리는 중 | `<Loading />` — 회전 스피너 + 문구 |
| 실패 | 요청 에러 | `<ErrorState onRetry={...} />` — 에러 문구 + 「다시 시도」 |
| 빈 상태 | 성공했지만 0건 | `<EmptyState />` — 📭 안내 문구 |
| 성공 | 데이터 1건 이상 | `<SessionList />` 카드 목록 |
| (상세) 없는 번호 | `maybeSingle()` 결과 `null` | `<EmptyState>` "N번 상담 기록을 찾을 수 없습니다" |

> 같은 UI 패턴을 페이지마다 따로 만들지 않고 **재사용 컴포넌트 3개로 통일**했습니다.

### 3-5. 「하나의 기능」이 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링으로 어떻게 이어지나?
「새 상담 기록 등록」을 예로 들면:

| 단계 | 내용 |
|---|---|
| **라우팅** | `/sessions/new` → `SessionNewPage` |
| **컴포넌트** | `SessionNewPage`가 `SessionForm`에 빈 `initialValues`와 `handleCreate`를 props로 전달. 폼은 `Input`·`Select`·`TextArea`·`Button`·`ErrorState`로 구성 |
| **상태** | `values`(입력값), `errors`(검증), `submitting`(저장 중), `submitError`(실패) |
| **이벤트** | 입력 `onChange` → `setValues` / 제출 `onSubmit` → `validate` → `createSession` |
| **렌더링** | 입력값·에러 문구·「저장 중...」 버튼이 상태에 따라 다시 그려지고, 성공 시 `navigate`로 상세 화면 + ✅ 등록 알림 |

---

## 4. 기능 요구 사항 — 구현 내용과 증적

### 4-1. 프로젝트 기본 구성 ✅

| 요구사항 | 구현 | 상태 |
|---|---|---|
| React 프로젝트로 시작 | Vite React 템플릿 | ✅ |
| `pages` / `components` / `hooks` 또는 `lib` 분리 | 4개 폴더 생성 | ✅ |
| 공통 레이아웃(헤더/네비게이션) | `Layout.jsx` + `Outlet` | ✅ |
| 단일 핵심 데이터 CRUD 주제 | 상담 기록(session) | ✅ |

**증적 — 프로젝트 생성 및 설치**
```powershell
PS> node -v
v26.13.0
PS> npm -v
11.20.0

PS> npm create vite@latest react-crud-app -- --template react
PS> cd react-crud-app
PS> npm install
PS> npm run dev
  VITE v8.4.2  ready in 375 ms
  ➜  Local:   http://localhost:5173/
```

**증적 — 라이브러리 설치**
```powershell
PS> npm install react-router-dom @supabase/supabase-js
added 13 packages, and audited 39 packages in 1s
found 0 vulnerabilities
```

**증적 — 역할별 폴더 생성**
```powershell
PS> mkdir src\pages, src\components, src\hooks, src\lib
PS> ls src
d-----   assets
d-----   components
d-----   hooks
d-----   lib
d-----   pages
-a----   App.css / App.jsx / index.css / main.jsx
```

**증적 — `.env` 보호 및 첫 커밋**
```powershell
PS> Add-Content .gitignore ".env"
PS> Select-String -Path .gitignore -Pattern "env"
.gitignore:25:.env

PS> git init
PS> git add .
PS> git commit -m "Feat: Vite 기반 React 프로젝트 초기 구성"
[master (root-commit) 88d9cb9] Feat: Vite 기반 React 프로젝트 초기 구성
 16 files changed, 2071 insertions(+)
```
→ 커밋 목록에 `node_modules`, `.env`가 포함되지 않음을 확인

### 4-2. 라우팅 ✅

| 요구사항 | 구현 | 상태 |
|---|---|---|
| 최소 5개 라우트 | **7개** | ✅ |
| 목록/상세 라우트 | `/sessions`, `/sessions/:id` | ✅ |
| Not Found 페이지 | `path="*"` → `NotFoundPage` | ✅ |
| 네비게이션 링크 | `Layout`의 `NavLink` 4개 (현재 메뉴 노란색 강조) | ✅ |

| 주소 | 화면 | 파일 |
|---|---|---|
| `/` | 홈 | `HomePage.jsx` |
| `/sessions` | 상담 기록 목록 | `SessionListPage.jsx` |
| `/sessions/new` | 새 기록 등록 | `SessionNewPage.jsx` |
| `/sessions/:id` | 기록 상세 | `SessionDetailPage.jsx` |
| `/sessions/:id/edit` | 기록 수정 | `SessionEditPage.jsx` |
| `/about` | 사용 안내 | `AboutPage.jsx` |
| `*` | 404 | `NotFoundPage.jsx` |

**증적 — 동작 확인**

| 확인 | 결과 |
|---|---|
| 헤더 메뉴 클릭 | 새로고침 없이 화면 전환, 현재 메뉴 노란색 |
| `/sessions/123` 직접 입력 | "상담 기록 상세 (id: 123)" — `useParams()`로 id 추출 |
| `/abcd` 직접 입력 | 404 페이지 + 「홈으로 돌아가기」 |

```powershell
PS> git commit -m "Feat: 라우팅 7개 및 공통 레이아웃 구성"
[master aeac1b0] Feat: 라우팅 7개 및 공통 레이아웃 구성
 10 files changed, 113 insertions(+), 239 deletions(-)
 create mode 100644 src/components/Layout.jsx
 create mode 100644 src/pages/AboutPage.jsx
 create mode 100644 src/pages/NotFoundPage.jsx
 create mode 100644 src/pages/SessionDetailPage.jsx
 create mode 100644 src/pages/SessionEditPage.jsx
 create mode 100644 src/pages/SessionListPage.jsx
 create mode 100644 src/pages/SessionNewPage.jsx
```

### 4-3. 컴포넌트 설계 ✅

| 요구사항 | 구현 | 상태 |
|---|---|---|
| 재사용 컴포넌트 8개 이상 (prop으로 동작·표시가 달라짐) | **11개** | ✅ |
| 페이지 컴포넌트와 UI 컴포넌트 분리 | `pages/` ↔ `components/` | ✅ |
| 로딩/에러/빈 상태를 재사용 컴포넌트로 통일 | `Loading`, `ErrorState`, `EmptyState` | ✅ |

| # | 컴포넌트 | 주요 props | 달라지는 것 |
|---|---|---|---|
| 1 | `Button` | `variant`, `disabled`, `type`, `onClick` | 색상(primary/secondary/danger), 비활성화 |
| 2 | `Loading` | `message` | 안내 문구 |
| 3 | `ErrorState` | `message`, `onRetry` | 문구, 「다시 시도」 버튼 표시 여부 |
| 4 | `EmptyState` | `message`, `children` | 문구, 추가 버튼 |
| 5 | `Input` | `label`, `value`, `onChange`, `error`, `type`, `required` | 에러 시 빨간 테두리+메시지, 날짜 입력 |
| 6 | `TextArea` | `label`, `value`, `onChange`, `error`, `rows` | 높이, 에러 표시 |
| 7 | `Select` | `label`, `value`, `onChange`, `options` | 선택지 목록 |
| 8 | `SessionCard` | `session` | 카드에 표시되는 기록 내용, 상세 링크 |
| 9 | `SessionList` | `sessions` | 넘겨받은 배열만큼 카드 그리드 표시 |
| 10 | `SessionForm` | `initialValues`, `onSubmit`, `submitLabel` | 등록(빈칸)·수정(기존 값) 겸용, 버튼 문구 |
| 11 | `Notice` | `message` | 메시지가 있을 때만 초록 알림 표시 |


**증적 — 미리보기 화면(`/about`)에서 확인한 내용**
- 같은 `Button`이 `variant`에 따라 파랑·회색·빨강, `disabled`면 흐리게 표시
- `Loading` 2개가 `message`에 따라 서로 다른 문구 표시
- `ErrorState`에 `onRetry`를 넘기면 「다시 시도」 버튼이 나타나고, 클릭 시 부모 함수 실행
- `Input`이 비어 있으면 빨간 테두리 + "상담 주제를 입력해 주세요." 표시

```powershell
PS> git commit -m "Feat: 공통 UI 컴포넌트(Button, Loading, ErrorState, EmptyState) 추가"
PS> git push
   aeac1b0..441c22a  main -> main

PS> git commit -m "Feat: 폼·카드 컴포넌트(Input, TextArea, Select, SessionCard) 추가"
 create mode 100644 src/components/Select.jsx
 create mode 100644 src/components/SessionCard.jsx
 create mode 100644 src/components/TextArea.jsx
PS> git push
   441c22a..3f9db9c  main -> main
```

### 4-4. 상태 관리 (React 중심) ✅

| 요구사항 | 구현 | 상태 |
|---|---|---|
| 폼 입력 상태 (controlled input) | `SessionForm`의 `values` state + 공용 `handleChange` | ✅ |
| 목록/상세 데이터 상태 | `useSessions` → `sessions`, `useSessionDetail` → `session` | ✅ |
| 로딩/에러 상태 | 훅의 `loading`·`error` → `Loading`·`ErrorState(onRetry=refetch)` | ✅ |
| 커스텀 훅 1개 이상 | `useSessions()`, `useSessionDetail(id)` **2개** | ✅ |

### 4-5. CRUD (Supabase 원격 데이터) ✅

| 요구사항 | 상태 |
|---|---|
| 목록 조회 | ✅ 카드 목록(샘플 3건 → 현재 4건), 최근 날짜 순 정렬 |
| 상세 조회 (라우트 파라미터) | ✅ `/sessions/:id` → `useParams` → `.eq("id", id)` |
| 등록 | ✅ 폼 → `createSession` → 새 기록 상세로 이동 + 알림 |
| 수정 | ✅ 기존 값이 채워진 폼 → `updateSession` → 상세로 이동 + 알림 |
| 삭제 | ✅ 확인창 → `deleteSession` → 목록으로 이동 + 알림, 카드 갱신 |

**증적 — Supabase 프로젝트**
- 조직: Free 플랜 / 프로젝트: `coaching-log`
- 리전: **Northeast Asia (Seoul)** `ap-northeast-2` / 상태: Healthy

**증적 — 테이블 생성 SQL (SQL Editor 실행)**
```sql
create table public.sessions (
  id bigint generated always as identity primary key,
  client_name text not null,
  title text not null,
  session_date date not null default current_date,
  category text not null default '기타',
  content text not null,
  next_action text,
  created_at timestamptz not null default now()
);

alter table public.sessions enable row level security;

create policy "sessions_select" on public.sessions for select to anon using (true);
create policy "sessions_insert" on public.sessions for insert to anon with check (true);
create policy "sessions_update" on public.sessions for update to anon using (true) with check (true);
create policy "sessions_delete" on public.sessions for delete to anon using (true);

grant select, insert, update, delete on public.sessions to anon;
```

**증적 — 샘플 데이터 확인**
```sql
select * from public.sessions;
```
| id | client_name | title | session_date | category |
|---|---|---|---|---|
| 1 | 샘플전자(가상) | 납기 지연 원인 분석 | 2026-12-01 | 납기 |
| 2 | 가나정밀(가상) | 제품별 수익성 점검 | 2026-12-05 | 수익성 |
| 3 | 다라부품(가상) | TOC 사고 프로세스 소개 | 2026-12-10 | TOC |

→ **3 rows**

**증적 — React 앱에서 원격 조회 성공**
```js
// src/lib/supabase.js — 앱 전체 공용 접속 창구
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const supabase = createClient(supabaseUrl, supabaseKey);
```
```powershell
PS> (Select-String -Path .env -Pattern '[^\x00-\x7F]').Count
0
```
브라우저 `/sessions` 화면:
```
✅ Supabase 연결 성공! 상담 기록 3건을 불러왔습니다.
```

### 4-6. 폼 UX ✅

| 요구사항 | 상태 |
|---|---|
| 필수값 검증 (비어 있으면 제출 불가) | ✅ `validate()` — 회사명·상담 주제·상담 날짜·상담 내용 |
| 에러 메시지를 입력 필드 근처에 표시 | ✅ 빨간 테두리 + 입력칸 바로 아래 문구 |
| 제출 중 버튼 비활성화 / 진행 표시 | ✅ 「저장 중...」, 「삭제 중...」 |
| 요청 실패 시 화면에 실패 사실 표시 | ✅ `try/catch` → `ErrorState` 「저장(삭제)에 실패했습니다」 |

### 4-7. React 이벤트 & 렌더링 ✅ (8곳 — 상세는 [PROCESS 7단계](docs/PROCESS.md#7단계-이벤트--상태--렌더링-지점-정리))

상태 변경이 렌더링 변화로 이어지는 지점 (최소 3곳):

| # | 이벤트 | 상태 변경 | 렌더링 변화 | 위치 | 상태 |
|---|---|---|---|---|---|
| 1 | 상담 주제 입력 | `setTitle` | 카드 제목 실시간 변경 + 에러 메시지 사라짐 | `/about` 미리보기 | ✅ |
| 2 | 분류 선택 | `setCategory` | 카드 배지 변경 | `/about` 미리보기 | ✅ |
| 3 | 메모 입력 | `setMemo` | 글자 수 실시간 증가 | `/about` 미리보기 | ✅ |
| 4 | 분류 필터 변경 | `setFilter` | 카드 목록·건수 라벨 변경, 0건이면 빈 상태 | `/sessions` | ✅ |
| 5 | 빈 칸으로 제출 | `setErrors` | 빨간 테두리 + 필드 아래 에러 문구 | `/sessions/new` | ✅ |
| 6 | 「등록하기」 클릭 | `setSubmitting(true)` | 버튼 비활성화 + 「저장 중...」 | `/sessions/new` | ✅ |
| 7 | 저장 성공 | `navigate(..., { state })` | 상세 화면 + ✅ 알림 | `/sessions/:id` | ✅ |
| 8 | 「삭제」 확인 | `setDeleting(true)` → 이동 | 「삭제 중...」 → 목록 + ✅ 삭제 알림 | `/sessions` | ✅ |

### 4-8. 배포 ✅

| 요구사항 | 상태 |
|---|---|
| 외부 접속 가능한 URL (Vercel) | ✅ https://react-crud-app-sandy-nine.vercel.app |
| GitHub 저장소 URL | ✅ https://github.com/kimjeongkuk/react-crud-app |
| README에 실행 방법·기술 스택 | ✅ (2장) |
| 배포 환경에서 목록/상세/등록/수정/삭제 동작 | ✅ 배포 URL에서 전부 확인 (404·새로고침 포함) |
| Vercel 대시보드에 Environment Variables 등록 | ✅ `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (Production·Preview) |

**증적 — GitHub 원격 저장소 연결**
```powershell
PS> git remote set-url origin https://github.com/kimjeongkuk/react-crud-app.git
PS> git remote -v
origin  https://github.com/kimjeongkuk/react-crud-app.git (fetch)
origin  https://github.com/kimjeongkuk/react-crud-app.git (push)
PS> git branch -M main
PS> git push -u origin main
Writing objects: 100% (41/41), 38.12 KiB | 5.45 MiB/s, done.
To https://github.com/kimjeongkuk/react-crud-app.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

---

## 5. 보너스 과제

| 과제 | 상태 |
|---|---|
| 전역 상태 (Context): 로그인 사용자 / 테마 / 알림 중 1개 | ⏳ |
| 성능 최적화: `useMemo` / `useCallback` / `React.memo` 중 1개 | ✅ `useCallback` — `useSessions`·`useSessionDetail`의 요청 함수를 메모이제이션해 useEffect가 불필요하게 다시 실행되지 않게 함 |
| 인증: Supabase Auth 로그인 + 보호 라우트 | ⏳ |

---

## 6. 개발 환경

| 항목 | 내용 |
|---|---|
| OS | Windows |
| 터미널 | PowerShell (VS Code 통합 터미널) |
| 에디터 | Visual Studio Code |
| 브라우저 | Microsoft Edge (DevTools Console로 오류 확인) |
| Node.js | v26.13.0 |
| npm | 11.20.0 |
| Vite | v8.4.2 |
| React | **19.3.1** (미션 조건 「18 이상」 충족) |
| Git / GitHub | `main` 브랜치, 원격 `origin` |
| Supabase | Free 플랜, Seoul 리전 |

---

## 7. 제약 사항 준수

| 제약 | 준수 내용 | 상태 |
|---|---|---|
| React 기반 | Vite React 템플릿 | ✅ |
| Supabase 사용 | `@supabase/supabase-js` | ✅ |
| 라우팅 존재 | react-router-dom, 7개 라우트 | ✅ |
| 페이지/컴포넌트/훅(lib) 분리 | `pages/`, `components/`, `hooks/`, `lib/` | ✅ |
| 백엔드 서버 직접 구현 안 함 | Supabase(BaaS)만 사용 | ✅ |
| JavaScript 사용 (TS 선택) | JavaScript(JSX) | ✅ |
| API Key는 `.env`에 저장 | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | ✅ |
| `.gitignore`에 `.env` 포함 | `.gitignore:25:.env` | ✅ |
| API Key를 GitHub에 푸시하지 않음 | `git status`·GitHub 저장소에서 `.env` 없음 확인 | ✅ |
| 배포 시 대시보드에 환경변수 등록 | Vercel Environment Variables | ✅ |

**보안 메모**
- 브라우저 앱에는 **publishable 키만** 사용합니다. `secret` / `service_role` 키는 사용하지 않습니다.
- 학습용으로 RLS 정책을 「누구나 CRUD 가능」으로 열어 두었기 때문에 **가상 데이터만** 넣습니다.
- DB 비밀번호는 코드·README·캡처 어디에도 포함하지 않았습니다.

---

## 8. 결과 화면

> 배포 사이트(https://react-crud-app-sandy-nine.vercel.app)에서 캡처한 화면입니다. 이미지는 `docs/screenshots/`에 있습니다.

### 8-1. 홈 + 공통 헤더
![홈 화면](docs/screenshots/01-home.png)

### 8-2. 목록 — 카드 목록과 분류 필터
![목록 화면](docs/screenshots/02-list.png)

### 8-3. 빈 상태 — 해당 분류의 기록이 없을 때
![빈 상태](docs/screenshots/03-empty.png)

### 8-4. 상세 — 라우트 파라미터(`/sessions/:id`)로 조회
![상세 화면](docs/screenshots/04-detail.png)

### 8-5. 등록 폼 — 필수값 검증 에러
![폼 검증 에러](docs/screenshots/05-form-validation.png)

### 8-6. 수정 저장 후 — 성공 알림
![수정 성공 알림](docs/screenshots/06-notice.png)

### 8-7. 삭제 — 확인창
![삭제 확인창](docs/screenshots/07-delete-confirm.png)

### 8-8. 404 페이지
![404 페이지](docs/screenshots/08-notfound.png)

### 8-9. 배포 환경 CRUD 실행 검증 (평가 #5 보완)

> **검증 환경:** https://react-crud-app-sandy-nine.vercel.app (Microsoft Edge) · **검증일:** 2026-12-20 · **데이터:** 가상 데이터만 사용
> 모든 캡처는 **주소창에 `vercel.app` 주소가 보이도록** 배포 사이트에서 찍었습니다. (localhost 아님)

| # | 기능 | 배포 URL에서 한 동작 | 기대 결과 | 결과 | 캡처 |
|---|---|---|---|---|---|
| 1 | **R** 목록 조회 | `/sessions` 접속 | Supabase 데이터가 카드 목록으로 표시 | ✅ | 09 |
| 2 | **R** 상세 조회 | 카드 클릭 → `/sessions/:id` → **F5 새로고침** | 상세 내용 표시, 새로고침해도 404 없음 | ✅ | 10 |
| 3 | **C** 등록 | `/sessions/new`에서 입력 → 「등록」 | 새 기록 상세로 이동 + 「새 상담 기록이 등록되었습니다」 | ✅ | 11, 12 |
| 4 | **U** 수정 | 상세 → 「수정」 → 내용 변경 → 「저장」 | 바뀐 내용 + 「수정 내용이 저장되었습니다」 | ✅ | 13 |
| 5 | **D** 삭제 | 상세 → 「삭제」 → 확인 창 「확인」 | 목록으로 이동 + 삭제 알림, 해당 카드 사라짐 | ✅ | 14, 15 |
| 6 | 원격 저장 확인 | Supabase Table Editor에서 `sessions` 확인 | 등록·수정·삭제가 DB에 그대로 반영 | ✅ | 16 |

**① 목록 (R)**
![배포-목록](docs/screenshots/09-deploy-list.png)

**② 상세 + 새로고침 (R)**
![배포-상세](docs/screenshots/10-deploy-detail.png)

**③ 등록 (C) — 입력 / 저장 후 알림**
![배포-등록-입력](docs/screenshots/11-deploy-create-form.png)
![배포-등록-완료](docs/screenshots/12-deploy-create-done.png)

**④ 수정 (U)**
![배포-수정-완료](docs/screenshots/13-deploy-update-done.png)

**⑤ 삭제 (D) — 확인 창 / 삭제 후 목록**
![배포-삭제-확인](docs/screenshots/14-deploy-delete-confirm.png)
![배포-삭제-완료](docs/screenshots/15-deploy-delete-done.png)

**⑥ Supabase에 실제 반영 (원격 데이터 증거)**
![Supabase-반영](docs/screenshots/16-supabase-table.png)

> 🔒 캡처에 API Key·DB 비밀번호·이메일은 포함하지 않았습니다. (Supabase 화면은 표 영역만 잘라서 저장)

### 8-10. 배포 환경 실행 로그 (텍스트 증거) — 평가 #5 보완

> 전체 로그와 해석: **[docs/DEPLOY_LOG.md](docs/DEPLOY_LOG.md)** · 측정: 2026-12-20, Microsoft Edge, 배포 URL에서 실행

**① 배포 URL 접속 로그** (PowerShell `Invoke-WebRequest`)
```text
2026-12-20 14:31:14
/               HTTP 200  root=True
/sessions       HTTP 200  root=True
/sessions/4     HTTP 200  root=True   ← 상세 주소 직접 접속·새로고침해도 404 없음 (vercel.json)
/sessions/new   HTTP 200  root=True
/about          HTTP 200  root=True
/abcd           HTTP 200  root=True   ← 서버는 index.html 반환, 화면은 React Router가 404 페이지 표시
```

**② CRUD 요청 로그** (Edge DevTools → 네트워크, 필터 `sessions` · Fetch/XHR, 초기자: 배포 번들 `index-B84XL85n.js`)
```text
요청 이름                                   메서드   상태
sessions?select=*&order=session_date.desc   GET      200   ← R 목록 조회
sessions?select=*                           POST     201   ← C 등록 (새 id 9)
sessions?select=*&id=eq.9                   GET      200   ← R 상세 조회
sessions?id=eq.9&select=*                   PATCH    200   ← U 수정 (분류 → TOC)
sessions?id=eq.9                            DELETE   204   ← D 삭제
sessions?select=*&order=session_date.desc   GET      200   ← 삭제 후 목록 재조회 (4건)
```

| CRUD | 요청 → 상태 코드 | 화면 결과 |
|---|---|---|
| C | `POST` → **201 Created** | 「✅ 새 상담 기록이 등록되었습니다.」 |
| R | `GET` → **200 OK** | 카드 목록 / 상세 내용 표시 |
| U | `PATCH` → **200 OK** | 「✅ 수정 내용이 저장되었습니다.」 |
| D | `DELETE` → **204 No Content** | 「✅ 상담 기록이 삭제되었습니다.」, 목록 4건 |

![네트워크 CRUD 로그](docs/screenshots/17-network-crud.png)

> 요청이 Vercel 배포 번들에서 Supabase로 나갔으므로, 배포 환경 변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`)가 정상 등록되어 있음도 함께 증명됩니다. 🔒 로그에는 키·프로젝트 ID를 넣지 않았습니다.

---

## 9. 트러블슈팅

### T1. PowerShell에서 `npm` 실행이 차단됨
- **문제:** `npm -v` 실행 시 `이 시스템에서 스크립트를 실행할 수 없으므로 npm.ps1 파일을 로드할 수 없습니다` (UnauthorizedAccess)
- **원인:** Windows 실행 정책이 `Restricted`라서 `npm.ps1` 스크립트 실행이 막힘 (`node.exe`는 프로그램이라 정상 실행)
- **확인:** `Get-ExecutionPolicy` → `Restricted`
- **해결:** 내 계정에만 허용
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  npm -v   # 11.20.0
  ```
  (대안: `npm.cmd -v`)

### T2. `git add` 시 LF/CRLF 경고
- **문제:** `warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it`
- **원인:** Vite가 만든 파일은 LF 줄바꿈, Windows Git의 `core.autocrlf` 설정이 CRLF로 변환하겠다고 알림
- **영향:** 경고일 뿐 실행·커밋에 문제 없음 → 그대로 진행

### T3. `create-vite` 재실행 시 "Target directory is not empty"
- **문제:** 이미 만든 프로젝트 이름으로 `npm create vite@latest`를 다시 실행
- **원인:** 같은 이름의 폴더가 이미 존재
- **해결:** **Cancel operation** 선택 (Remove/Ignore를 고르면 기존 프로젝트가 지워지거나 덮어써짐) → `cd react-crud-app`

### T4. 흰 화면 — `does not provide an export named 'default'`
- **문제:** 브라우저가 빈 화면, Console에
  `The requested module '/src/pages/AboutPage.jsx' does not provide an export named 'default' (at App.jsx:8:8)`
- **원인:** 새 파일을 만들고 코드를 붙여 넣지 않았거나 저장하지 않아 `export default`가 없음 → `App.jsx`의 `import`가 실패해 앱 전체가 멈춤
- **확인:** F12 → Console에서 문제 파일 이름 확인 (AboutPage → NotFoundPage → SessionDetailPage → SessionNewPage 순서로 하나씩 나타남)
- **해결:** 각 파일에 코드 붙여 넣기 → 저장(`Ctrl+S`) → 새로고침
- **예방:** VS Code **File → Auto Save** 켜기, 탭의 ● 표시 확인

### T5. `git push` 실패 — 원격 저장소 미연결 / `Repository not found`
- **문제 1:** `git push` → `Either specify the URL from the command-line or configure a remote repository`
  - **원인:** `git init`만 하고 GitHub 원격 저장소를 연결하지 않음
- **문제 2:** `remote: Repository not found.`
  - **원인:** 안내 예시의 `내아이디`를 실제 아이디로 바꾸지 않고 `remote add` 함
- **해결:**
  ```powershell
  git remote set-url origin https://github.com/kimjeongkuk/react-crud-app.git
  git branch -M main
  git push -u origin main
  ```
  (이미 등록된 origin의 주소만 바꿀 때는 `remote add`가 아니라 `set-url`)

### T6. `ERR_CONNECTION_REFUSED` — localhost 연결 거부
- **문제:** `localhost:5173` 접속 시 "이 페이지에 연결할 수 없습니다"
- **원인:** 커밋하면서 터미널을 닫거나 `q`를 눌러 **개발 서버가 꺼짐**
- **해결:** `npm run dev`로 서버 재실행
- **예방:** 터미널 2개 사용 — ① `npm run dev` 전용 ② git 명령 전용

### T7. `npm run dev` 실패 — `vite:command-lock`
- **문제:** `Pass --bypass-lock to bypass this check.` / `plugin: 'vite:command-lock'`
- **원인:** 다른 터미널에서 실행했던 이전 개발 서버(node 프로세스)가 종료되지 않고 백그라운드에 남아 잠금을 유지
- **확인:**
  ```powershell
  PS> Get-Process node
  Handles  NPM(K)  PM(K)   WS(K)  CPU(s)    Id  ProcessName
      206      20  58192   48920    0.09  4296  node
      330      64 128892  119616    1.45 11080  node
  ```
- **해결:**
  ```powershell
  Stop-Process -Name node
  npm run dev
  ```
  (`--bypass-lock`은 서버가 2개 동시에 떠 혼란을 주므로 사용하지 않음)

### T8. Supabase 요청 실패 — `String contains non ISO-8859-1 code point`
- **문제:** 목록 화면에 `TypeError: Failed to execute 'set' on 'Headers': String contains non ISO-8859-1 code point.`
- **원인:**
  1. `.env`에 예시 문구(`여기에_...키`)가 한글 그대로 남아 있음 → 키는 HTTP 헤더로 전송되는데 헤더에는 영문·숫자·기호만 허용
  2. Supabase가 안내한 변수 이름(`VITE_SUPABASE_PUBLISHABLE_KEY`)과 코드의 변수 이름이 달라 값을 찾지 못함
- **확인 (키 값을 노출하지 않는 방법):**
  ```powershell
  # 변수 이름만 출력
  Get-Content .env | ForEach-Object { ($_ -split '=')[0] }
  # 영문이 아닌 글자가 있는 줄 수
  (Select-String -Path .env -Pattern '[^\x00-\x7F]').Count   # 2 → 문제
  ```
- **해결:** Supabase **Connect → React / Vite** 화면의 복사 버튼으로 `.env` 전체를 덮어쓰기 → `supabase.js`의 변수 이름을 맞춤 → **개발 서버 재시작**(`.env`는 서버 시작 시에만 읽힘)
  ```powershell
  (Select-String -Path .env -Pattern '[^\x00-\x7F]').Count   # 0 → 해결
  ```

### T9. Supabase SQL 재실행 시 `relation "sessions" already exists`
- **문제:** `ERROR: 42P07: relation "sessions" already exists`
- **원인:** 같은 SQL을 두 번 실행 — 첫 실행에서 이미 테이블과 데이터가 만들어짐 (두 번째는 첫 줄에서 멈춰 데이터 중복 없음)
- **확인:** `select * from public.sessions;` → 3 rows
- **해결:** 추가 조치 불필요

### T10. JSX 빨간 물결선 — 최상위 요소가 2개
- **문제:** `SessionListPage.jsx`에 알림을 추가한 뒤 return 안 전체에 빨간 물결선
- **원인:** `<Notice />`를 `</section>` **바깥**에 넣어 return 안의 최상위 요소가 `<section>`과 `<Notice>` 2개가 됨 (JSX는 최상위 요소가 하나여야 함)
- **해결:** `<Notice />`를 `<section>` 안쪽 맨 위로 이동 (파일 전체 교체)

### T11. 코드를 바꿨는데 「삭제」 버튼이 안 보임
- **문제:** 상세 화면 코드를 교체했는데 화면이 그대로
- **확인:** VS Code 탭의 ●(미저장) 여부, 파일 안에서 `Ctrl+F` → `handleDelete` 검색으로 코드 반영 여부 확인
- **해결:** 저장 후 브라우저 `F5` 새로고침 → 「삭제」 버튼 표시

### T12. Vercel — 환경변수 중복으로 「Create Project」 진행 안 됨
- **문제:** `Environment variable "VITE_SUPABASE_PUBLISHABLE_KEY" is invalid` / `A variable with the name ... already exists for the targets production and preview`
- **원인:** `.env` 두 줄을 붙여 넣어 자동 등록된 변수를 수동으로 한 번 더 입력해 이름이 중복됨
- **해결:** 중복 줄을 「—」로 삭제 → Create Project → Deploy

### T13. 배포 사이트 대신 localhost를 보고 있었음
- **문제:** 배포 확인 중 `ERR_CONNECTION_REFUSED`
- **원인:** 브라우저 탭이 `localhost:5173`(내 PC 개발 서버, 꺼져 있음)
- **해결:** 주소가 `vercel.app`인 탭에서 확인 — 배포 사이트는 내 PC와 무관하게 항상 열림

### T14. 한국어 문구가 다르게 보임 (Chrome 자동 번역)
- **문제:** 배포 사이트 홈 문구가 「제조기업…액션」이 아니라 「기술기업…조치」로 표시
- **원인:** Vite 기본 `index.html`이 `<html lang="en">` → Chrome이 영어 페이지로 판단해 한국어를 자동 번역
- **해결:** `<html lang="ko">`, `<title>코칭 상담 기록</title>`로 수정 → push → 자동 재배포

### T15. 헤더 위에 `<` 한 글자가 보임
- **원인:** `index.html` 수정 중 꺾쇠 하나가 남음
- **해결:** `index.html` 전체를 올바른 내용으로 교체

### T16. `/sessions/abcd` 접근 시 DB 에러 표시
- **문제:** 숫자가 아닌 주소(`/sessions/abcd`)로 접근하면 `기록을 불러오지 못했습니다. (invalid input syntax for type bigint: "abcd")`
- **원인:** `/sessions/:id` 라우트에 걸려 `id="abcd"`로 Supabase에 조회 → `id` 열은 숫자(bigint)라 DB가 에러 반환
- **해결:** `useSessionDetail`에서 요청 전에 `/^\d+$/.test(id)`로 숫자인지 검사 → 숫자가 아니면 DB에 묻지 않고 `session = null` → 「abcd번 상담 기록을 찾을 수 없습니다」 빈 상태로 처리
- **구분:** `/abcd`처럼 어떤 라우트에도 맞지 않는 주소는 `path="*"` → 404 페이지

### T17. 수정한 파일이 커밋에서 빠짐
- **문제:** 6단계에서 고친 `SessionNewPage.jsx`(등록 성공 알림 전달)가 커밋되지 않아, 배포 사이트에서 등록 후 초록 알림이 나오지 않음
- **발견:** VS Code Explorer에서 파일 옆 **`M`**(수정됨) 표시 → `git diff src/pages/SessionNewPage.jsx`로 바뀐 줄 확인
- **원인:** 여러 파일을 고치는 중 일부만 저장·커밋된 상태로 다음 단계로 넘어감
- **해결:** 의도한 변경임을 확인 후 커밋·push (`80794c1`) → 자동 재배포
- **예방:** 커밋 전에 **`git status --short`**로 `M`/`??` 목록을 확인하고, 커밋 후 `git status`가 `working tree clean`인지 확인
- **참고:** 의도하지 않은 변경이었다면 `git restore <파일>`로 마지막 커밋 상태로 되돌림

---

## 10. 커밋 기록

> `git log --oneline` 기준 **24개** (오래된 순, `84d9c51`까지). 이 README를 갱신한 커밋 이후의 기록은 `git log --oneline`으로 확인합니다.
> 메시지 머리말: `Feat` 기능 / `Fix` 수정 / `Refactor` 정리 / `Docs` 문서 / `Chore` 설정

| # | 해시 | 메시지 | 단계 |
|---|---|---|---|
| 1 | `88d9cb9` | Feat: Vite 기반 React 프로젝트 초기 구성 | 1 |
| 2 | `1bd9fdb` | Feat: 홈 페이지 컴포넌트 추가 | 2 |
| 3 | `aeac1b0` | Feat: 라우팅 7개 및 공통 레이아웃 구성 | 2 |
| 4 | `441c22a` | Feat: 공통 UI 컴포넌트(Button, Loading, ErrorState, EmptyState) 추가 | 3 |
| 5 | `3f9db9c` | Feat: 폼·카드 컴포넌트(Input, TextArea, Select, SessionCard) 추가 | 3 |
| 6 | `40f9de6` | Feat: Supabase 클라이언트 설정 및 연결 테스트 | 4 |
| 7 | `7f0e281` | Docs: README 및 작업 과정 기록(PROCESS.md) 작성 | 문서 |
| 8 | `1b26c1e` | Feat: 커스텀 훅(useSessions, useSessionDetail)으로 목록·상세 조회 구현 | 5 |
| 9 | `e17a6d3` | Feat: 상담 기록 등록 폼(검증·제출 중 상태) 구현 | 6 |
| 10 | `957e0b9` | Feat: 상담 기록 수정 기능 구현 (등록 폼 재사용) | 6 |
| 11 | `b54ff15` | Feat: 상담 기록 삭제 및 성공 알림(Notice) 구현 - CRUD 완성 | 6 |
| 12 | `2519a15` | Chore: SPA 새로고침 404 방지를 위한 vercel.json 추가 | 8 |
| 13 | `b1edbcf` | Refactor: 페이지 언어(ko)·제목 설정 및 안내 화면 정리 | 8 |
| 14 | `7b9b72a` | Fix: index.html에 남은 불필요한 문자 제거 | 8 |
| 15 | `fb18021` | Docs: 최종 README 및 작업 과정 기록(PROCESS.md) 정리 | 최종 점검 |
| 16 | `8286df5` | Docs: 최종 README 및 작업 과정 기록(PROCESS.md) 정리 | 최종 점검 |
| 17 | `de3a937` | Docs: 문서 파일을 docs 폴더로 정리하고 중복 파일 삭제 | 최종 점검 |
| 18 | `1c0bfa5` | Fix: README·PROCESS.md를 올바른 원본 내용으로 교체 | 최종 점검 |
| 19 | `2fb7b33` | Fix: 숫자가 아닌 id 접근 시 에러 대신 '찾을 수 없음' 표시 | 최종 점검 (T16) |
| 20 | `089acf3` | Docs: 결과 화면 캡처 8장 추가 및 최종 README·PROCESS 정리 | 최종 점검 |
| 21 | `45af0d0` | Docs: 평가 대비 심화 Q&A와 역방향 학습 과제 추가 | 최종 점검 |
| 22 | `80794c1` | Fix: 새 기록 등록 성공 시 알림 메시지 전달 (누락분 반영) | 최종 점검 (T17) |
| 23 | `e7198e1` | Docs: 배포 환경 CRUD 실행 증거(캡처 8장) 추가 - 평가 #5 보완 | 평가 보완 |
| 24 | `84d9c51` | Docs: Supabase 선택 이유·어려움 사례 분리 및 배포 캡처 09·10 교체 - 평가 #5·#16 보완 | 평가 보완 |
