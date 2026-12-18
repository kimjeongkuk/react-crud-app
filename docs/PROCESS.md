# 작업 과정 기록 (PROCESS)

> 미션 「버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기」를 **실제로 진행한 순서대로** 기록한 학습 일지입니다.
> 각 단계는 **① 개념 → ② 한 일(명령어) → ③ 작성한 코드 → ④ 확인 → ⑤ 실수와 해결 → ⑥ 예상 질문과 답**으로 정리했습니다.
> 결과 요약은 [README](../README.md)를 참고하세요.

## 목차
- [0단계. 준비: 개발 환경 확인](#0단계-준비-개발-환경-확인)
- [1단계. 프로젝트 기본 구성](#1단계-프로젝트-기본-구성)
- [2단계. 라우팅 + 공통 레이아웃](#2단계-라우팅--공통-레이아웃)
- [3단계. 재사용 컴포넌트 8개](#3단계-재사용-컴포넌트-8개)
- [4단계. Supabase 연결](#4단계-supabase-연결)
- [5단계. 커스텀 훅으로 목록·상세 조회](#5단계-커스텀-훅으로-목록상세-조회)
- [6단계. 등록·수정·삭제 (CRUD 완성)](#6단계-등록수정삭제-crud-완성)
- [7단계. 이벤트 → 상태 → 렌더링 지점 정리](#7단계-이벤트--상태--렌더링-지점-정리)
- [8단계. Vercel 배포 + 최종 점검](#8단계-vercel-배포--최종-점검)
- [평가 대비 심화 Q&A](#평가-대비-심화-qa)
- [역방향 학습 과제](#역방향-학습-과제)
- [자주 쓴 명령어 모음](#자주-쓴-명령어-모음)
- [용어 사전](#용어-사전)

---

## 0단계. 준비: 개발 환경 확인

### ① 개념
- **Node.js**: 브라우저 밖에서 JavaScript를 실행하는 프로그램. React 개발 도구(Vite)가 Node 위에서 돌아갑니다.
- **npm**: Node용 부품(라이브러리) 설치 도구.
- **터미널**: 명령어를 입력하는 창. 이 미션은 **Windows PowerShell**(VS Code 통합 터미널)을 사용했습니다.

### ② 한 일
- 터미널 여는 법: VS Code 메뉴 **Terminal → New Terminal**, 또는 `` Ctrl + ` ``
```powershell
node -v    # v26.13.0
npm -v     # 처음에는 오류 → 실행 정책 변경 후 11.20.0
```

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| `npm -v` 실행 시 "스크립트를 실행할 수 없으므로 npm.ps1 파일을 로드할 수 없습니다" | Windows 실행 정책이 `Restricted` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (관리자 권한 불필요, 내 계정에만 적용) |
| macOS 기준 명령어가 Windows에서 안 맞음 | OS마다 명령어가 다름 | `mkdir -p` → `mkdir a, b`, `grep` → `Select-String`, 경로 `/` → `\` |

### ⑥ 예상 질문
- **Q. `RemoteSigned`는 무슨 뜻인가요?**
  A. 내 컴퓨터에서 만든 스크립트는 실행하고, 인터넷에서 받은 스크립트는 서명이 있어야 실행하는 설정입니다. `-Scope CurrentUser`로 내 계정에만 적용해 다른 사용자에게 영향을 주지 않았습니다.

---

## 1단계. 프로젝트 기본 구성

### ① 개념
- **Vite**: React 프로젝트의 뼈대를 자동으로 만들고, 개발 서버(`localhost:5173`)를 띄워 주는 도구. (예전의 create-react-app 대신 요즘 많이 씀)
- **역할별 폴더 분리** (미션 요구사항)

| 폴더 | 역할 |
|---|---|
| `pages` | 주소(URL)마다 보여 줄 화면 |
| `components` | 여러 곳에서 다시 쓰는 부품 |
| `hooks` | 데이터 불러오기 같은 로직(커스텀 훅) |
| `lib` | 도구 설정 (Supabase 연결 등) |

- **`.env`와 `.gitignore`**: API 키 같은 비밀 값은 `.env`에 보관하고, `.gitignore`에 `.env`를 적어 **GitHub에 올라가지 않게** 합니다.

### ② 한 일
```powershell
# 프로젝트 생성 (Projects 폴더에서 실행)
npm create vite@latest react-crud-app -- --template react
#   - Use rolldown-vite (Experimental)? → No
#   - Install with npm and start now?   → No (직접 설치해 보기 위해)
cd react-crud-app
npm install

# 실행 확인
npm run dev            # → http://localhost:5173 (Vite + React 기본 화면, count 버튼)
# 서버 종료: q + Enter  (또는 Ctrl + C → Y)

# 라우팅·Supabase 라이브러리 설치
npm install react-router-dom @supabase/supabase-js
# added 13 packages, and audited 39 packages in 1s / found 0 vulnerabilities

# 역할별 폴더 만들기 (PowerShell은 쉼표로 여러 개)
mkdir src\pages, src\components, src\hooks, src\lib
ls src

# .env를 Git이 무시하도록 설정
Select-String -Path .gitignore -Pattern "env"   # 확인
Add-Content .gitignore ".env"                   # 없을 때만 추가
Select-String -Path .gitignore -Pattern "env"   # .gitignore:25:.env

# Git 시작 + 첫 커밋
git init
git add .
git status          # node_modules가 목록에 없으면 정상
git commit -m "Feat: Vite 기반 React 프로젝트 초기 구성"
# [master (root-commit) 88d9cb9] ... 16 files changed, 2071 insertions(+)

# VS Code로 프로젝트 폴더 열기
code .              # 또는 File → Open Folder → react-crud-app
```

### ④ 확인
- 브라우저에서 Vite + React 로고와 **count 버튼** 확인 → 버튼을 누르면 숫자가 오름
  = **이벤트(클릭) → 상태 변경(count) → 렌더링 변화(숫자)**: 이 미션 전체의 핵심 원리
- 빈 폴더(`pages` 등)는 커밋 목록에 없음 → **Git은 빈 폴더를 기록하지 않기 때문** (파일이 생기면 자동 포함)

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| `npm create vite`를 다시 실행 → "Target directory is not empty" | 이미 만든 프로젝트 이름으로 재실행 | **Cancel operation** 선택 (Remove를 고르면 기존 프로젝트가 삭제됨) |
| `git add` 시 `LF will be replaced by CRLF` 경고 | 줄바꿈 방식 차이(LF↔CRLF), Windows Git의 자동 변환 | 경고일 뿐, 무시하고 진행 |
| VS Code에 `portfolio` 폴더가 열려 있어 `src`가 안 보임 | 다른 프로젝트 폴더가 열린 상태 | **File → Open Folder → react-crud-app**, Restricted Mode는 **Manage → Trust** |

### ⑥ 예상 질문
- **Q. 왜 폴더를 pages / components / hooks / lib로 나눴나요?**
  A. 역할이 다른 코드를 섞지 않기 위해서입니다. 주소에 대응하는 화면은 `pages`, 여러 화면이 함께 쓰는 부품은 `components`, 화면을 그리지 않는 로직은 `hooks`, 외부 도구 설정은 `lib`에 두었습니다.
- **Q. `.env`가 GitHub에 올라가지 않았다는 걸 어떻게 확인했나요?**
  A. `.gitignore` 25번째 줄에 `.env`가 있고, `git status` 목록에 `.env`가 나오지 않으며, VS Code에서 `.env`가 회색(무시된 파일)으로 표시되고, GitHub 저장소에도 없습니다.

---

## 2단계. 라우팅 + 공통 레이아웃

### ① 개념
- **SPA(Single Page Application)**: HTML 파일은 `index.html` 하나뿐. 주소가 바뀌면 서버에서 새 페이지를 받지 않고 **React가 해당 컴포넌트로 화면만 바꿔 그림** → "스르륵" 바뀌는 화면
- **라우팅**: "어떤 주소 → 어떤 화면"을 정하는 것 (`react-router-dom`)
- **`:id` + `useParams()`**: 주소의 일부를 변수처럼 받아 씀. `/sessions/3` → `id === "3"` (주소에서 온 값이라 항상 문자열)
- **`Outlet`**: 공통 레이아웃 안에서 **현재 페이지가 끼워지는 빈자리**
- **`export default` ↔ `import`**: 파일의 대표 컴포넌트를 내보내고(export) 다른 파일에서 가져다 씀(import). 둘이 짝을 이뤄야 연결됨

### 설계: 서비스 주제와 라우트
- 주제: **코칭 상담 기록** (핵심 데이터 1종류: 상담 기록 session)

| 주소 | 화면 | 파일 |
|---|---|---|
| `/` | 홈 | `HomePage.jsx` |
| `/sessions` | 목록 | `SessionListPage.jsx` |
| `/sessions/new` | 등록 | `SessionNewPage.jsx` |
| `/sessions/:id` | 상세 | `SessionDetailPage.jsx` |
| `/sessions/:id/edit` | 수정 | `SessionEditPage.jsx` |
| `/about` | 안내 | `AboutPage.jsx` |
| `*` | 404 | `NotFoundPage.jsx` |

### ② 한 일 (VS Code에서 파일 만들기)
1. Explorer에서 `src` 펼치기 → `pages` **오른쪽 클릭 → New File...** → 파일 이름 입력 → Enter
2. 코드 붙여 넣기 → **`Ctrl + S` 저장** → 탭의 ● 표시가 사라졌는지 확인
3. 이미 있는 파일(`App.jsx`, `main.jsx`, `index.css`)은 열어서 **`Ctrl + A` → 붙여 넣기**로 내용 교체

### ③ 작성한 코드

**`src/pages/HomePage.jsx`**
```jsx
// 페이지 컴포넌트: 주소 "/"에 연결될 화면
export default function HomePage() {
  return (
    <section>
      <h1>코칭 상담 기록</h1>
      <p>제조기업 코칭 상담 내용을 기록하고 다음 액션을 관리합니다.</p>
    </section>
  );
}
```

**`src/pages/SessionDetailPage.jsx`** (`SessionEditPage.jsx`도 같은 방식)
```jsx
import { useParams } from "react-router-dom";

// 상세 화면: 주소의 :id 자리에 들어온 값을 꺼내 사용
export default function SessionDetailPage() {
  // /sessions/3 으로 접속하면 id === "3" (주소에서 온 값이라 항상 문자열)
  const { id } = useParams();
  return <h1>상담 기록 상세 (id: {id})</h1>;
}
```

**`src/pages/NotFoundPage.jsx`**
```jsx
import { Link } from "react-router-dom";

// 정의되지 않은 주소로 들어왔을 때 보여 줄 화면
export default function NotFoundPage() {
  return (
    <section>
      <h1>페이지를 찾을 수 없습니다 (404)</h1>
      {/* <a> 대신 <Link>: 새로고침 없이 이동하는 SPA 방식 */}
      <Link to="/">홈으로 돌아가기</Link>
    </section>
  );
}
```

**`src/components/Layout.jsx`** — 페이지가 아니라 여러 페이지가 함께 쓰는 부품이므로 `components`에 둠
```jsx
import { NavLink, Outlet } from "react-router-dom";

// 공통 레이아웃: 모든 주요 페이지에 같은 헤더(메뉴)를 보여 줌
export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <strong>코칭 상담 기록</strong>
        <nav className="nav">
          {/* NavLink: 현재 주소와 같으면 자동으로 class="active"가 붙음 */}
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/sessions" end>목록</NavLink>
          <NavLink to="/sessions/new">새 기록</NavLink>
          <NavLink to="/about">안내</NavLink>
        </nav>
      </header>
      <main className="main">
        {/* Outlet: 현재 주소에 맞는 페이지가 이 자리에 끼워짐 */}
        <Outlet />
      </main>
    </div>
  );
}
```

**`src/App.jsx`** — 주소와 페이지를 연결하는 "지도"
```jsx
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SessionListPage from "./pages/SessionListPage";
import SessionNewPage from "./pages/SessionNewPage";
import SessionDetailPage from "./pages/SessionDetailPage";
import SessionEditPage from "./pages/SessionEditPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      {/* Layout으로 감싼 라우트들은 모두 같은 헤더를 공유 */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/sessions" element={<SessionListPage />} />
        <Route path="/sessions/new" element={<SessionNewPage />} />
        <Route path="/sessions/:id" element={<SessionDetailPage />} />
        <Route path="/sessions/:id/edit" element={<SessionEditPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* 위 어느 것과도 맞지 않는 주소는 모두 여기로 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
```

**`src/main.jsx`** — 앱 전체를 `BrowserRouter`로 감쌈
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter: 브라우저 주소창과 React 화면을 연결해 주는 장치 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

**`src/index.css`** (헤더 부분)
```css
body { margin: 0; font-family: "Malgun Gothic", system-ui, sans-serif; color: #1b2a41; }
.header { display: flex; justify-content: space-between; align-items: center;
          padding: 12px 24px; background: #1b2a41; color: #fff; }
.nav { display: flex; gap: 16px; }
.nav a { color: #cfd8e3; text-decoration: none; }
.nav a.active { color: #ffbe0b; font-weight: 700; }  /* 현재 페이지 강조 */
.main { max-width: 900px; margin: 0 auto; padding: 24px; }
```

### ④ 확인
| 해 본 것 | 결과 |
|---|---|
| 헤더 메뉴 클릭 | 새로고침 아이콘이 돌지 않고 화면만 바뀜, 현재 메뉴가 노란색 |
| `localhost:5173/sessions/123` | "상담 기록 상세 (id: 123)" |
| `localhost:5173/abcd` | 404 페이지 → 「홈으로 돌아가기」 |

```powershell
git add .
git commit -m "Feat: 라우팅 7개 및 공통 레이아웃 구성"
# [master aeac1b0] 10 files changed, 113 insertions(+), 239 deletions(-)
#   (239 deletions = Vite 기본 App.jsx·index.css 내용을 지우고 교체한 것)
```

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| 파일 이름 오타 `SeeeionListPage`, 소문자 `sessionListPage.jsx` | 직접 타이핑 | 이름을 복사해 붙여 넣기, 틀린 이름은 **오른쪽 클릭 → Rename(F2)**. 컴포넌트 파일은 **대문자로 시작** |
| 코드 복사 시 빈 코드 상자만 복사됨 | 코드 상자의 틀만 복사 | 코드 상자 오른쪽 위 **복사 버튼** 사용 |
| **흰 화면** + Console: `does not provide an export named 'default'` | 새 파일에 코드를 붙여 넣지 않았거나 저장하지 않음 → `App.jsx`의 import 실패 → 앱 전체 멈춤 | F12 → Console에서 파일 이름 확인 → 코드 넣고 저장 → 새로고침. 오류가 AboutPage → NotFoundPage → SessionDetailPage → SessionNewPage 순으로 하나씩 나타남 |
| 예방책 | | **File → Auto Save** 켜기, `Ctrl + K → S`로 모두 저장 |

> 💡 **흰 화면 디버깅 순서**: ① F12 ② Console 탭 (Edge는 `Ctrl + Shift + J`) ③ 빨간 메시지의 파일 이름·줄 번호 확인

### ⑥ 예상 질문
- **Q. SPA는 일반 웹사이트와 무엇이 다른가요?**
  A. 일반 사이트는 링크를 누를 때마다 서버에서 새 HTML을 받아 페이지 전체를 다시 그립니다. SPA는 HTML이 하나이고, 주소가 바뀌면 React가 `Outlet` 자리의 컴포넌트만 바꿔 그려서 새로고침 없이 화면이 바뀝니다.
- **Q. `<a>` 대신 `<Link>`/`<NavLink>`를 쓴 이유는?**
  A. `<a>`는 페이지를 새로 불러오지만 `<Link>`는 새로고침 없이 라우터가 화면만 바꿉니다. `NavLink`는 현재 주소와 같으면 `active` 클래스를 붙여 메뉴 강조에 사용했습니다.
- **Q. `/sessions/new`가 `/sessions/:id`의 id로 잘못 인식되지 않나요?**
  A. React Router는 고정된 경로(`new`)를 변수 경로(`:id`)보다 우선해서 매칭하므로 `new`를 id로 착각하지 않습니다.
- **Q. 존재하지 않는 주소는 어떻게 처리했나요?**
  A. `path="*"` 라우트를 맨 마지막에 두어 나머지 모든 주소를 `NotFoundPage`로 보냈습니다.

---

## 3단계. 재사용 컴포넌트 8개

### ① 개념
- **컴포넌트 = 레고 블록**: 반복되는 모양을 블록 하나로 만들어 여러 화면에서 재사용
- **props = 블록에 넘겨주는 설정값**: 같은 `Button`도 `variant="danger"`면 빨간 버튼
- **props vs state**

| | props | state |
|---|---|---|
| 누가 정하나 | 부모가 넘겨줌 | 컴포넌트 자신이 기억 |
| 바꿀 수 있나 | 받는 쪽은 읽기 전용 | `setState`로 변경 → 다시 렌더링 |
| 비유 | 주문서 | 요리사의 메모 |

- **controlled input**: 입력칸의 값의 주인이 브라우저가 아니라 **React state**
  ```
  글자 입력(이벤트) → onChange → setState(상태 변경) → 다시 렌더링 → 입력칸에 새 값 표시
  ```
- **상태 끌어올리기(상향)**: `Input`은 값을 직접 기억하지 않고 부모의 state를 `value`/`onChange`로 받음
- **하향 흐름**: 부모의 state·함수를 props로 자식에게 내려줌 (`ErrorState`의 `onRetry` → `Button`의 `onClick`)
- **조건부 렌더링**: `{onRetry && <Button>다시 시도</Button>}` — 값이 있을 때만 그림
- **`map`과 `key`**: 배열의 항목마다 요소를 만들고, `key`로 React가 항목을 구분

### ② 한 일
- 묶음 A: `Button`, `Loading`, `ErrorState`, `EmptyState` (모든 화면 공통 상태 표시)
- 묶음 B: `Input`, `TextArea`, `Select`, `SessionCard` (폼과 목록)
- `index.css` **맨 아래에 이어 붙이기** (전체 교체 X — 헤더 스타일이 지워지므로)
- `AboutPage.jsx`를 임시 미리보기 화면으로 바꿔 동작 확인

### ③ 작성한 코드

**`src/components/Button.jsx`**
```jsx
// 재사용 버튼: variant prop에 따라 색이 달라짐 (primary / secondary / danger)
export default function Button({
  children,              // 버튼 안 글자
  variant = "primary",   // 값을 안 주면 기본값 primary
  type = "button",       // 폼 제출용이면 "submit"
  disabled = false,      // 제출 중에는 true → 중복 클릭 방지
  onClick,               // 클릭 시 실행할 함수 (부모가 넘겨줌)
}) {
  return (
    <button type={type} className={`btn btn-${variant}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
```

**`src/components/Loading.jsx`**
```jsx
// 로딩 상태: 데이터를 기다리는 동안 모든 화면에서 같은 모양으로 표시
export default function Loading({ message = "불러오는 중입니다..." }) {
  return (
    <div className="state">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
```

**`src/components/ErrorState.jsx`**
```jsx
import Button from "./Button";

// 에러 상태: 요청 실패를 알리고, 원하면 다시 시도할 수 있게 함
export default function ErrorState({
  message = "데이터를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요.",
  onRetry, // 넘겨주면 "다시 시도" 버튼이 보이고, 안 넘기면 숨김
}) {
  return (
    <div className="state state-error" role="alert">
      <p>⚠️ {message}</p>
      {/* onRetry가 있을 때만 버튼을 그림 (조건부 렌더링) */}
      {onRetry && <Button variant="secondary" onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}
```

**`src/components/EmptyState.jsx`**
```jsx
// 빈 상태: 불러오기는 성공했지만 보여줄 데이터가 0건일 때
export default function EmptyState({ message = "아직 등록된 상담 기록이 없습니다.", children }) {
  return (
    <div className="state">
      <p>📭 {message}</p>
      {children}
    </div>
  );
}
```

**`src/components/Input.jsx`** (`TextArea.jsx`는 `<textarea rows={rows}>`로 같은 구조)
```jsx
// 재사용 입력칸: 값(value)은 부모의 state가 관리 → controlled input
export default function Input({
  label, name, value, onChange,
  error,            // 검증 실패 메시지 (있을 때만 빨간 글씨)
  type = "text",    // "date"를 주면 날짜 선택칸
  placeholder = "", required = false,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={name} name={name} type={type}
        value={value} onChange={onChange} placeholder={placeholder}
        className={error ? "input input-error" : "input"}
      />
      {/* 에러가 있을 때만 입력칸 바로 아래에 표시 (미션: 필드 근처에 에러 표시) */}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
```

**`src/components/Select.jsx`**
```jsx
// 재사용 선택 상자: options 배열을 받아 <option>을 반복해서 그림
export default function Select({ label, name, value, onChange, options = [] }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={onChange} className="input">
        {/* map: 배열의 항목마다 <option>을 하나씩 만듦. key는 React가 항목을 구분하는 이름표 */}
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
```

**`src/components/SessionCard.jsx`**
```jsx
import { Link } from "react-router-dom";

// 상담 기록 1건을 카드로 표시. 클릭하면 상세 페이지(/sessions/:id)로 이동
export default function SessionCard({ session }) {
  return (
    <Link to={`/sessions/${session.id}`} className="card">
      <div className="card-top">
        <span className="badge">{session.category}</span>
        <span className="card-date">{session.session_date}</span>
      </div>
      <h3>{session.title || "(제목 없음)"}</h3>
      <p className="card-client">{session.client_name || "(회사명 없음)"}</p>
    </Link>
  );
}
```

**`src/pages/AboutPage.jsx`** (임시 미리보기 — useState 첫 사용)
```jsx
import { useState } from "react";
import Input from "../components/Input";
import TextArea from "../components/TextArea";
import Select from "../components/Select";
import SessionCard from "../components/SessionCard";

const CATEGORIES = ["납기", "원가", "수익성", "TOC", "기타"]; // 바뀌지 않는 값 → 일반 상수

export default function AboutPage() {
  // state: 이 화면이 스스로 기억하는 값. set함수로 바꾸면 화면이 다시 그려짐
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [category, setCategory] = useState("납기");
  const [memo, setMemo] = useState("");

  return (
    <section>
      <h1>사용 안내</h1>
      <h2>폼 미리보기 (임시)</h2>
      <Input label="상담 주제" name="title" required value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={title.trim() === "" ? "상담 주제를 입력해 주세요." : ""} />
      <Input label="회사명" name="client_name" value={clientName}
        onChange={(e) => setClientName(e.target.value)} placeholder="예: A전자 (샘플)" />
      <Select label="분류" name="category" options={CATEGORIES} value={category}
        onChange={(e) => setCategory(e.target.value)} />
      <TextArea label="메모" name="memo" rows={3} value={memo}
        onChange={(e) => setMemo(e.target.value)} />
      <p>메모 글자 수: {memo.length}자</p>

      <h2>카드 미리보기</h2>
      {/* 같은 state를 SessionCard에 props로 내려줌 (하향 흐름) */}
      <SessionCard session={{ id: 1, title, client_name: clientName, category, session_date: "2026-12-15" }} />
    </section>
  );
}
```
> `const [title, setTitle] = useState("")` — `title`: 현재 값 / `setTitle`: 값을 바꾸는 함수(호출하면 다시 렌더링) / `e.target.value`: 방금 입력한 글자

**`src/index.css`** (이어 붙인 부분)
```css
/* ===== 재사용 컴포넌트 ===== */
.btn { padding: 8px 16px; border: none; border-radius: 8px; font-size: 15px; cursor: pointer; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary { background: #3a86ff; color: #fff; }
.btn-secondary { background: #eef2f6; color: #1b2a41; }
.btn-danger { background: #e63946; color: #fff; }
.state { padding: 32px; text-align: center; background: #f7f9fb; border-radius: 12px; margin: 16px 0; }
.state-error { background: #fff1f0; color: #c0392b; }
.spinner { display: inline-block; width: 28px; height: 28px; border: 3px solid #d6dce4;
           border-top-color: #3a86ff; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ===== 폼 ===== */
.field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
.field label { font-weight: 700; font-size: 14px; }
.required { color: #e63946; }
.input { padding: 10px 12px; border: 1px solid #c5ccd6; border-radius: 8px; font-size: 15px; font-family: inherit; }
.input:focus { outline: 2px solid #3a86ff; border-color: transparent; }
.input-error { border-color: #e63946; }
.field-error { margin: 0; color: #e63946; font-size: 13px; }

/* ===== 카드 ===== */
.card { display: block; padding: 18px 20px; border: 1px solid #e3e8ef; border-radius: 12px;
        color: inherit; text-decoration: none; transition: box-shadow 0.2s; }
.card:hover { box-shadow: 0 4px 14px rgba(27, 42, 65, 0.12); }
.card h3 { margin: 10px 0 4px; }
.card-top { display: flex; justify-content: space-between; font-size: 13px; color: #6b7280; }
.badge { background: #eef2f6; color: #1b2a41; padding: 2px 10px; border-radius: 999px; font-weight: 700; }
.card-client { margin: 0; color: #6b7280; }
```

### ④ 확인 (`/about` 화면)
| 확인한 것 | 증명된 개념 |
|---|---|
| 파랑·회색·빨강·흐린 버튼 | 같은 `Button`이 `variant`·`disabled` props로 달라짐 |
| 로딩 2개의 문구가 다름 | `message` prop |
| 「다시 시도」 클릭 → 알림창 | 부모 함수가 props로 자식에게 전달(하향), 조건부 렌더링 |
| 상담 주제가 비면 빨간 테두리+메시지, 입력하면 사라짐 | `error` prop, 검증 미리보기 |
| 입력하는 즉시 카드 제목·회사명·배지가 바뀜, 글자 수 증가 | **이벤트 → state 변경 → 렌더링 변화** (3곳 이상) |

```powershell
git commit -m "Feat: 공통 UI 컴포넌트(Button, Loading, ErrorState, EmptyState) 추가"
git push      # aeac1b0..441c22a  main -> main
git commit -m "Feat: 폼·카드 컴포넌트(Input, TextArea, Select, SessionCard) 추가"
git push      # 441c22a..3f9db9c  main -> main
```

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| 코드를 바꿨는데 브라우저가 예전 화면 | 개발 서버가 꺼져 자동 반영이 멈춤 | `F5` → `ERR_CONNECTION_REFUSED`면 `npm run dev` |
| 서버 터미널에 `git add .`를 입력 → 실행 안 됨 | 서버가 실행 중인 터미널은 명령을 받지 않음 | 터미널 오른쪽 위 **`+`**로 새 터미널을 열어 git 명령 입력 |
| `git push` → "configure a remote repository" | GitHub 원격 저장소 미연결 | GitHub에서 **빈 저장소**(README 체크 X) 생성 → `git remote add origin <주소>` |
| `Repository not found` | 예시의 `내아이디`를 그대로 입력 | `git remote set-url origin https://github.com/kimjeongkuk/react-crud-app.git` → `git branch -M main` → `git push -u origin main` |

> 💡 **터미널 2개 습관**: ① `npm run dev` 전용(건드리지 않기) ② git 명령 전용

### ⑥ 예상 질문
- **Q. 재사용 컴포넌트의 기준(미션: prop을 받아 동작·표시가 달라짐)을 어떻게 만족했나요?**
  A. 8개 모두 props를 받습니다. 예: `Button`은 `variant`로 색, `disabled`로 활성 여부가 바뀌고, `ErrorState`는 `onRetry`를 넘길 때만 다시 시도 버튼이 나타납니다.
- **Q. props와 state의 차이를 이 프로젝트로 설명해 보세요.**
  A. `AboutPage`의 `title`은 state(화면이 스스로 기억, `setTitle`로 변경)이고, 그 값을 `Input`에는 `value`로, `SessionCard`에는 `session`으로 넘긴 것은 props(자식은 읽기만 함)입니다.
- **Q. controlled input이 뭔가요?**
  A. 입력칸의 값을 React state가 관리하는 방식입니다. 입력 → `onChange` → `setState` → 다시 렌더링 → state 값이 입력칸에 표시되는 흐름이라, 검증·미리보기를 실시간으로 할 수 있습니다.
- **Q. 로딩/에러/빈 상태를 어떻게 통일했나요?**
  A. 페이지마다 따로 만들지 않고 `Loading`, `ErrorState`, `EmptyState` 세 컴포넌트를 만들어 모든 화면에서 재사용합니다.

---

## 4단계. Supabase 연결

### ① 개념
- **Supabase**: 서버 코딩 없이 인터넷 위의 데이터베이스(PostgreSQL)를 빌려 쓰는 서비스(BaaS)
  ```
  React 화면 ──(@supabase/supabase-js)──▶ Supabase DB (sessions 표)
  ```
- **테이블 = 엑셀 시트**: 필드 = 열(column), 상담 기록 1건 = 행(row)
- **접속에 필요한 2가지**: Project URL(건물 주소), Publishable key(출입증)
- **`.env` + `VITE_` 접두어**: Vite는 `VITE_`로 시작하는 값만 React 코드에 전달하며, `.env`는 **서버를 켤 때 한 번만** 읽음
- **절대 쓰면 안 되는 키**: `secret`(`sb_secret_...`) / `service_role` — 모든 보안을 무시하는 마스터키
- **RLS(Row Level Security)**: 행 단위 접근 규칙. 이 미션은 RLS가 필수가 아니므로 학습용으로 「누구나 CRUD 허용」 정책 사용 → **가상 데이터만** 저장

### ② 한 일
1. supabase.com → **Continue with GitHub**로 가입
2. **New organization**: Name `kimjeongkuk's Org`, Plan **Free**, Type Personal
3. **New project**: `coaching-log`, Database Password는 **Generate** 후 안전한 곳에 보관(코드·README·캡처에 넣지 않음), Region **Northeast Asia (Seoul)**
4. 브라우저 창이 좁으면 왼쪽 메뉴가 숨음 → 창 최대화 또는 ≡ 메뉴
5. **SQL Editor → New query** → 아래 SQL 실행(Run, `Ctrl + Enter`)
6. 확인: `select * from public.sessions;` → **3 rows**
7. 프로젝트 루트에 `.env` 생성 (VS Code에서 파일이 선택된 상태로 새 파일을 누르면 그 폴더 안에 생기므로 터미널 사용)
   ```powershell
   New-Item .env
   ```
8. Supabase **Connect → Framework: React / Variant: Vite → `.env` 탭의 복사 버튼** → `.env`에 `Ctrl + A`, `Ctrl + V`, 저장
9. `src/lib/supabase.js` 작성 → `SessionListPage.jsx`를 연결 테스트용으로 교체
10. 개발 서버 재시작 → `/sessions`에서 연결 확인

### ③ 작성한 코드

**SQL (Supabase SQL Editor)**
```sql
-- ① 상담 기록 테이블
create table public.sessions (
  id bigint generated always as identity primary key,  -- 번호 자동 증가
  client_name text not null,                            -- 회사명
  title text not null,                                  -- 상담 주제
  session_date date not null default current_date,      -- 상담 날짜
  category text not null default '기타',                -- 분류
  content text not null,                                -- 상담 내용
  next_action text,                                     -- 다음 할 일
  created_at timestamptz not null default now()         -- 작성 시각
);

-- ② RLS 켜고, 학습용으로 누구나 CRUD 허용
alter table public.sessions enable row level security;
create policy "sessions_select" on public.sessions for select to anon using (true);
create policy "sessions_insert" on public.sessions for insert to anon with check (true);
create policy "sessions_update" on public.sessions for update to anon using (true) with check (true);
create policy "sessions_delete" on public.sessions for delete to anon using (true);
grant select, insert, update, delete on public.sessions to anon;

-- ③ 가상 샘플 데이터 3건
insert into public.sessions (client_name, title, session_date, category, content, next_action) values
  ('샘플전자(가상)', '납기 지연 원인 분석', '2026-12-01', '납기',
   '조립 2라인 앞 대기 재공이 많음. 병목 공정 후보 확인.', '병목 공정 가동률 1주일 측정'),
  ('가나정밀(가상)', '제품별 수익성 점검', '2026-12-05', '수익성',
   '매출 상위 제품의 실제 기여 이익이 낮다는 의견 공유.', '제품별 처리량(Throughput) 비교표 작성'),
  ('다라부품(가상)', 'TOC 사고 프로세스 소개', '2026-12-10', 'TOC',
   '현상 나무(CRT) 작성 방법 설명, 핵심 문제 후보 도출.', '현업 담당자와 2차 워크숍 일정 조율');
```

**`.env` 형식** (실제 값은 기록하지 않음)
```
VITE_SUPABASE_URL=https://<프로젝트ID>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable 키>
```
- `=` 앞뒤 띄어쓰기 없음, 따옴표 없음, 한글 없음

**`src/lib/supabase.js`** — 화면을 그리지 않으므로 `.js`
```js
import { createClient } from "@supabase/supabase-js";

// .env에 적은 값을 이름으로 불러옴 (이름이 .env와 정확히 같아야 함)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 값이 비어 있으면 원인을 바로 알 수 있도록 콘솔에 안내
if (!supabaseUrl || !supabaseKey) {
  console.error(".env의 VITE_SUPABASE_URL 또는 VITE_SUPABASE_PUBLISHABLE_KEY가 비어 있습니다.");
}

// 앱 전체에서 함께 쓰는 Supabase 접속 창구 (한 번만 만들어 재사용)
export const supabase = createClient(supabaseUrl, supabaseKey);
```

**`src/pages/SessionListPage.jsx`** (임시 연결 테스트 — useEffect 첫 사용)
```jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function SessionListPage() {
  const [count, setCount] = useState(null);  // 불러온 개수 (처음엔 모름 = null)
  const [error, setError] = useState(null);  // 실패 시 에러 메시지

  // useEffect: 화면이 처음 나타난 직후 한 번 실행 ([] = 의존성 없음)
  useEffect(() => {
    supabase
      .from("sessions")   // sessions 표에서
      .select("*")        // 모든 열을 가져와라
      .then(({ data, error }) => {
        if (error) setError(error.message);  // 실패 → 에러 state 변경 → 다시 렌더링
        else setCount(data.length);          // 성공 → 개수 state 변경 → 다시 렌더링
      });
  }, []);

  return (
    <section>
      <h1>상담 기록 목록</h1>
      {error && <p style={{ color: "red" }}>연결 실패: {error}</p>}
      {count === null && !error && <p>불러오는 중...</p>}
      {count !== null && <p>✅ Supabase 연결 성공! 상담 기록 {count}건을 불러왔습니다.</p>}
    </section>
  );
}
```

### ④ 확인
```powershell
(Select-String -Path .env -Pattern '[^\x00-\x7F]').Count   # 0 (한글 없음)
git status                                                  # .env가 목록에 없음
```
브라우저 `/sessions`: **✅ Supabase 연결 성공! 상담 기록 3건을 불러왔습니다.**

### ⑤ 실수와 해결
| 문제 | 원인 | 확인 | 해결 |
|---|---|---|---|
| Organization 화면이 먼저 나옴 | 첫 가입 시 조직이 없음 | — | New organization (Free) 생성 |
| `relation "sessions" already exists` | SQL을 두 번 실행 | `select * from public.sessions;` → 3 rows | 조치 불필요 (첫 실행에서 이미 성공, 두 번째는 첫 줄에서 멈춰 중복 없음) |
| `.env` 입력칸이 `components` 폴더 안에 생김 | 파일이 선택된 상태에서 새 파일 클릭 | — | `Esc` → 터미널에서 `New-Item .env` (현재 폴더=루트에 생성) |
| `ERR_CONNECTION_REFUSED` | 개발 서버 꺼짐 | — | `npm run dev` |
| `vite:command-lock` | 이전 서버(node)가 백그라운드에 남음 | `Get-Process node` → 2개 | `Stop-Process -Name node` → `npm run dev` |
| `non ISO-8859-1 code point` | `.env`에 예시 한글 문구가 남음 + 변수 이름 불일치 | 아래 명령(키 노출 없이) | Connect 화면 복사 버튼으로 `.env` 전체 덮어쓰기, `supabase.js` 변수 이름 맞춤, 서버 재시작 |

```powershell
# 키 값을 노출하지 않고 .env 점검하기
Get-Content .env | ForEach-Object { ($_ -split '=')[0] }      # 변수 이름만 출력
(Select-String -Path .env -Pattern '[^\x00-\x7F]').Count      # 한글 줄 수 (0이어야 정상)
```

### ⑥ 예상 질문
- **Q. API 키를 어떻게 관리했나요?**
  A. `.env`에 저장하고 `.gitignore`로 GitHub에서 제외했습니다. 코드에서는 `import.meta.env.VITE_...` 이름으로만 불러옵니다. 브라우저용 publishable 키만 쓰고 secret 키는 쓰지 않았습니다. 배포 시에는 Vercel 대시보드에 환경변수를 따로 등록합니다.
- **Q. 왜 `VITE_`로 시작하나요?**
  A. Vite는 보안상 `VITE_` 접두어가 붙은 환경변수만 브라우저 코드에 전달합니다.
- **Q. `.env`를 고쳤는데 반영이 안 되는 이유는?**
  A. `.env`는 개발 서버가 시작될 때 한 번만 읽기 때문에 서버를 재시작해야 합니다.
- **Q. `lib/supabase.js`를 따로 만든 이유는?**
  A. 접속 창구(클라이언트)를 한 번만 만들어 모든 화면이 공유하게 하려는 것입니다. 설정이 한 곳에 모여 있어 관리가 쉽습니다.
- **Q. useEffect에서 데이터를 요청한 이유와 실행 시점은?**
  A. 렌더링 중에 바로 요청하면 요청 → state 변경 → 다시 렌더링 → 또 요청이 반복될 수 있습니다. useEffect는 화면이 그려진 직후 실행되고, 의존성 배열이 `[]`이면 처음 한 번만 실행됩니다.
- **Q. RLS를 모두 허용한 것은 위험하지 않나요?**
  A. 미션 제약상 RLS는 필수가 아니어서 학습용으로 열어 두었고, 그래서 실제 고객 정보 없이 가상 데이터만 넣었습니다. 보너스 과제(인증)를 하면 「로그인한 사용자만 쓰기」로 강화할 수 있습니다.

---

## 5단계. 커스텀 훅으로 목록·상세 조회

### ① 개념
- **커스텀 훅**: 데이터를 불러오는 로직을 화면에서 떼어 낸 함수. 이름은 반드시 `use`로 시작
  ```
  [화면] SessionListPage ──"상담 기록 줘"──▶ [훅] useSessions() ──▶ Supabase
                         ◀── sessions, loading, error, refetch ──
  ```
  화면은 **보여 주기**, 훅은 **가져오기**만 담당 → 역할 분리 (미션: 조회 흐름 1개 이상 커스텀 훅 분리)
- **비동기 4가지 상태를 순서대로 판단**
  ```
  loading 중?  → <Loading />
  error 있음?  → <ErrorState onRetry={refetch} />
  0건?         → <EmptyState />
  그 외        → 카드 목록
  ```
- **`async` / `await`**: 응답이 올 때까지 기다렸다가 다음 줄 실행 (`.then()`을 읽기 쉽게 쓴 방식)
- **useEffect 의존성**: 상세 화면은 주소의 `id`가 바뀔 때마다 다시 불러와야 하므로 `id`에 의존
- **`useCallback`**: 렌더링될 때마다 함수를 새로 만들지 않고 재사용 (의존 값이 바뀔 때만 새로 만듦) → 보너스 과제의 메모이제이션에 해당
- **`.maybeSingle()`**: 결과가 1건이면 객체, 0건이면 `null` → "없는 번호"를 에러가 아니라 빈 상태로 처리
- **필터**: `sessions.filter((s) => s.category === filter)` — DB에 저장된 각 기록의 `category` 값과 사용자가 고른 필터 값을 비교
  - 필터 선택지 6개는 코드의 `FILTERS` 배열에 적어 둔 목록
  - 각 기록의 분류는 4단계 SQL `insert`로 DB에 저장한 값 (납기·수익성·TOC)

### ② 한 일 (작업 순서가 중요 — 불러다 쓰는 파일을 먼저 만들기)
| 순서 | 파일 | 작업 |
|---|---|---|
| 1 | `src/hooks/useSessions.js` | 새로 만들기 (`.js`) |
| 2 | `src/hooks/useSessionDetail.js` | 새로 만들기 (`.js`) |
| 3 | `src/components/SessionList.jsx` | 새로 만들기 (9번째 재사용 컴포넌트) |
| 4 | `src/pages/SessionListPage.jsx` | 연결 테스트 코드 → 실제 목록 화면으로 교체 |
| 5 | `src/pages/SessionDetailPage.jsx` | 내용 교체 |
| 6 | `src/index.css` | **맨 아래에 이어 붙이기** (`Ctrl + End` → Enter 2번 → 붙여 넣기) |

### ③ 작성한 코드

**`src/hooks/useSessions.js`**
```js
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// 커스텀 훅: 상담 기록 "목록"을 불러오는 로직을 화면에서 분리
export default function useSessions() {
  const [sessions, setSessions] = useState([]);  // 목록 데이터 (처음엔 빈 배열)
  const [loading, setLoading] = useState(true);  // 처음엔 불러오는 중
  const [error, setError] = useState(null);      // 실패 메시지

  // useCallback: 렌더링될 때마다 함수를 새로 만들지 않고 재사용
  const fetchSessions = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .order("session_date", { ascending: false }); // 최근 상담이 위로
    if (error) setError(error.message);
    else setSessions(data);
    setLoading(false); // 성공이든 실패든 로딩 끝
  }, []);

  // 화면이 처음 나타날 때 한 번 불러옴
  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  // refetch는 "다시 시도" 버튼용
  return { sessions, loading, error, refetch: fetchSessions };
}
```

**`src/hooks/useSessionDetail.js`** (최종 — 8단계 이후 숫자 검사 추가 반영)
```js
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// 커스텀 훅: 주소의 id에 해당하는 상담 기록 "1건"을 불러옴
export default function useSessionDetail(id) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    // id가 숫자가 아니면(예: /sessions/abcd) DB에 묻지 않고 "없음"으로 처리
    // ← 마지막 점검에서 추가 (README 트러블슈팅 T16)
    if (!/^\d+$/.test(id)) {
      setSession(null);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", id)      // id가 같은 행만
      .maybeSingle();    // 1건이면 객체, 없으면 null (에러 아님)
    if (error) setError(error.message);
    else setSession(data);
    setLoading(false);
  }, [id]);

  // id가 바뀌면 fetchSession도 새로 만들어지므로 다시 불러옴
  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  return { session, loading, error, refetch: fetchSession };
}
```

**`src/components/SessionList.jsx`**
```jsx
import SessionCard from "./SessionCard";

// 여러 건의 기록을 카드 그리드로 표시. sessions 배열만 받으면 어디서든 재사용 가능
export default function SessionList({ sessions }) {
  return (
    <div className="card-grid">
      {/* map으로 기록마다 카드 1장. key는 고유한 id 사용 */}
      {sessions.map((s) => (
        <SessionCard key={s.id} session={s} />
      ))}
    </div>
  );
}
```

**`src/pages/SessionListPage.jsx`**
```jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import useSessions from "../hooks/useSessions";
import SessionList from "../components/SessionList";
import Select from "../components/Select";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

const FILTERS = ["전체", "납기", "원가", "수익성", "TOC", "기타"];

export default function SessionListPage() {
  // 데이터 가져오기는 커스텀 훅에 맡김 → 이 화면은 "보여 주기"만
  const { sessions, loading, error, refetch } = useSessions();
  // 필터 선택값: 이 화면만 쓰는 상태라 여기에 둠
  const [filter, setFilter] = useState("전체");

  // 비동기 상태를 순서대로 판단 (로딩 → 에러)
  if (loading) return <Loading message="상담 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`목록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;

  // 필터 적용: "전체"면 그대로, 아니면 분류가 같은 것만
  const filtered =
    filter === "전체" ? sessions : sessions.filter((s) => s.category === filter);

  return (
    <section>
      <div className="page-head">
        <h1>상담 기록 목록</h1>
        <Link to="/sessions/new"><Button>+ 새 기록</Button></Link>
      </div>

      {/* 이벤트(선택) → setFilter(상태 변경) → 다시 렌더링 → 목록 변경 */}
      <Select
        label={`분류 필터 (${filtered.length}건)`}
        name="filter"
        options={FILTERS}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* 빈 상태 → 안내, 데이터 있음 → 카드 목록 */}
      {filtered.length === 0 ? (
        <EmptyState
          message={filter === "전체" ? "아직 등록된 상담 기록이 없습니다." : `「${filter}」 분류의 기록이 없습니다.`}
        />
      ) : (
        <SessionList sessions={filtered} />
      )}
    </section>
  );
}
```

**`src/pages/SessionDetailPage.jsx`**
```jsx
import { Link, useParams } from "react-router-dom";
import useSessionDetail from "../hooks/useSessionDetail";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

export default function SessionDetailPage() {
  const { id } = useParams();                                        // 주소에서 id 꺼내기
  const { session, loading, error, refetch } = useSessionDetail(id); // 그 id로 1건 불러오기

  if (loading) return <Loading message="상담 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`기록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;
  if (!session)
    return (
      <EmptyState message={`${id}번 상담 기록을 찾을 수 없습니다.`}>
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
      </EmptyState>
    );

  return (
    <section>
      <div className="page-head">
        <h1>{session.title}</h1>
        <span className="badge">{session.category}</span>
      </div>

      <dl className="detail">
        <dt>회사명</dt><dd>{session.client_name}</dd>
        <dt>상담 날짜</dt><dd>{session.session_date}</dd>
        <dt>상담 내용</dt><dd className="pre">{session.content}</dd>
        <dt>다음 할 일</dt><dd className="pre">{session.next_action || "-"}</dd>
      </dl>

      <div className="actions">
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
        <Link to={`/sessions/${session.id}/edit`}><Button>수정</Button></Link>
        {/* 삭제 버튼은 6단계에서 추가 */}
      </div>
    </section>
  );
}
```

**`src/index.css`** (이어 붙인 부분)
```css
/* ===== 목록·상세 ===== */
.page-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.detail { display: grid; grid-template-columns: 120px 1fr; gap: 12px 16px; margin: 24px 0; }
.detail dt { font-weight: 700; color: #6b7280; }
.detail dd { margin: 0; }
.pre { white-space: pre-wrap; }  /* 줄바꿈 그대로 표시 */
.actions { display: flex; gap: 8px; }
```

### ④ 확인
| 해 본 것 | 결과 | 증명된 것 |
|---|---|---|
| 헤더 「목록」 클릭 | 로딩 스피너 → 카드 3장, 최근 날짜 순(12-10 → 12-05 → 12-01), 「분류 필터 (3건)」 | 커스텀 훅, 로딩 상태, 정렬 |
| 필터 → TOC | 카드 1장, 「분류 필터 (1건)」 | **필터 변경 → 목록 변경** |
| 필터 → 원가 | 📭 「원가」 분류의 기록이 없습니다. | 빈 상태 |
| 「납기 지연 원인 분석」 카드 클릭 | `/sessions/1` — 제목, 납기 배지, 회사명, 날짜, 내용, 다음 할 일, 「목록으로」「수정」 버튼 | 라우트 파라미터 → 상세 조회 |
| 주소창에 `localhost:5173/sessions/999` 입력 | 📭 999번 상담 기록을 찾을 수 없습니다. + 「목록으로」 | 없는 데이터 처리 (`maybeSingle`) |

> 주소창으로 직접 확인하는 법: 주소창 클릭 → 글자가 전체 선택된 상태에서 새 주소 입력 → Enter

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| 「목록」이 여전히 "Supabase 연결 성공! 3건" 문구 | `SessionListPage.jsx`를 아직 교체하지 않음 | 훅·SessionList를 먼저 만든 뒤 페이지 코드 교체 → 모두 저장 |
| CSS 코드가 두 번 붙음 (40~47줄 = 50~57줄) | 붙여 넣기를 두 번 실행 | 줄 번호 48 클릭 → `Shift` + 57 클릭 → Delete → 저장 |
| `ERR_CONNECTION_REFUSED` | 개발 서버 꺼짐 | `Stop-Process -Name node` (없으면 "프로세스를 찾을 수 없습니다" — 정상) → `npm run dev` |

> 💡 `Ctrl + A`는 **전체 선택**이라 "이어 붙이기"에서 쓰면 기존 코드가 지워짐. 실수하면 `Ctrl + Z`

### ⑥ 예상 질문
- **Q. 커스텀 훅을 왜 만들었나요?**
  A. 데이터 요청·로딩·에러 처리 로직을 화면에서 분리해, 페이지는 보여 주기만 담당하게 했습니다. 다른 화면에서도 `useSessions()` 한 줄로 같은 로직을 재사용할 수 있습니다.
- **Q. useEffect가 언제 실행되나요? 의존성은?**
  A. 렌더링이 끝난 직후 실행됩니다. 목록 훅은 `fetchSessions`가 처음 한 번만 만들어지므로 첫 화면에서 한 번 요청합니다. 상세 훅은 `fetchSession`이 `id`에 의존하므로, 주소의 id가 바뀌면 다시 요청합니다.
- **Q. 로딩/성공/실패/빈 상태를 어떻게 구분했나요?**
  A. `loading` → `error` → 데이터 0건 → 목록 순서로 판단해서 각각 `Loading`, `ErrorState`(다시 시도 = `refetch`), `EmptyState`, `SessionList`를 보여 줍니다. 상세 화면에서는 데이터가 `null`이면 "찾을 수 없습니다"를 보여 줍니다.
- **Q. 필터는 서버에서 하나요, 화면에서 하나요?**
  A. 전체 목록을 한 번 불러온 뒤 화면에서 `filter()`로 걸러 보여 줍니다. 필터를 바꿀 때마다 서버에 다시 요청하지 않아 빠릅니다. 데이터가 아주 많아지면 Supabase의 `.eq("category", ...)`로 서버에서 거르는 방식으로 바꿀 수 있습니다.
- **Q. 필터 상태는 왜 페이지에 두었나요?**
  A. 필터 값은 목록 화면에서만 쓰는 UI 상태라서 그 화면의 `useState`로 충분합니다. 여러 화면이 함께 써야 하는 값(로그인 사용자 등)은 Context 같은 전역 상태가 적합합니다.
- **Q. 상세 화면의 "없는 번호"는 에러인가요?**
  A. 아닙니다. `maybeSingle()`은 결과가 없으면 에러 대신 `null`을 돌려주므로, 에러 상자가 아니라 빈 상태 안내로 처리했습니다.

---

## 6단계. 등록·수정·삭제 (CRUD 완성)

### ① 개념
- **등록 흐름**
  ```
  「새 기록」 → 폼 입력(controlled input) → 「등록하기」(submit 이벤트)
   → 검증: 필수값이 비면 에러 표시 후 중단
   → 저장 중: 버튼 비활성화 + "저장 중..."
   → Supabase insert
      ├ 성공 → 새 기록 상세 화면으로 이동 + 성공 알림
      └ 실패 → 폼 위에 실패 메시지(ErrorState)
  ```
- **폼 UX 요구사항 4가지와 구현**

| 요구사항 | 구현 |
|---|---|
| 필수값 검증 (비면 제출 불가) | `validate()` → `errors` state, 에러가 있으면 `return` |
| 에러를 필드 근처에 표시 | `Input`/`TextArea`의 `error` prop → 빨간 테두리 + 입력칸 아래 문구 |
| 제출 중 상태 표시 | `submitting` state → `Button disabled` + "저장 중..." (중복 제출 방지) |
| 요청 실패 시 화면에 알림 | `try / catch` → `submitError` state → `ErrorState` |

- **`try / catch / finally`**: 시도 / 실패 시 처리 / 성공·실패와 관계없이 마지막 처리(저장 중 해제)
- **`e.preventDefault()`**: form 제출 시 브라우저가 페이지를 새로고침하는 기본 동작을 막음
- **하나의 `handleChange`로 모든 칸 처리**: 입력칸의 `name`으로 어느 필드인지 구분 → `setValues(prev => ({ ...prev, [name]: value }))`
- **폼 재사용**: 등록과 수정은 같은 `SessionForm`을 쓰고 `initialValues`(빈칸 vs 기존 값)와 `onSubmit`(createSession vs updateSession)만 다르게 넘김
- **`??` (null 병합)**: `session.next_action ?? ""` — 값이 null이면 빈 문자열로 (입력칸에 null이 들어가면 React 경고)
- **삭제 확인**: 되돌릴 수 없으므로 `window.confirm()`으로 한 번 더 묻기
- **성공 알림 전달**: `navigate(주소, { state: { message } })`로 보내고, 도착한 화면에서 `useLocation().state?.message`로 꺼내 `Notice`로 표시
- **쓰기 함수 분리**: `lib/sessionsApi.js`에 create/update/delete를 모으고, 실패하면 `throw` → 화면의 `catch`에서 처리

### ② 한 일 (두 번에 나눠 진행)
| 순서 | 파일 | 작업 |
|---|---|---|
| 1 | `src/lib/sessionsApi.js` | 새로 만들기 — 등록·수정·삭제 함수 |
| 2 | `src/components/SessionForm.jsx` | 새로 만들기 — 10번째 재사용 컴포넌트 |
| 3 | `src/pages/SessionNewPage.jsx` | 교체 — 등록 화면 |
| 4 | `src/pages/SessionEditPage.jsx` | 교체 — 수정 화면 (폼·훅 재사용) |
| 5 | `src/components/Notice.jsx` | 새로 만들기 — 11번째 재사용 컴포넌트 |
| 6 | `src/pages/SessionDetailPage.jsx` | 교체 — 삭제 버튼 + 알림 |
| 7 | `src/pages/SessionListPage.jsx` | 교체 — 삭제 알림 |
| 8 | `src/index.css` | `.notice` 이어 붙이기 |

### ③ 작성한 코드

**`src/lib/sessionsApi.js`**
```js
import { supabase } from "./supabase";

// Supabase에 쓰는(등록·수정·삭제) 함수를 한곳에 모음
// 실패하면 throw로 에러를 던져, 화면의 try/catch에서 받아 처리

export async function createSession(values) {
  const { data, error } = await supabase
    .from("sessions")
    .insert(values)
    .select()   // 저장된 행을 다시 받아옴 (새 id를 알기 위해)
    .single();
  if (error) throw error;
  return data;
}

export async function updateSession(id, values) {
  const { data, error } = await supabase
    .from("sessions")
    .update(values)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteSession(id) {
  const { error } = await supabase.from("sessions").delete().eq("id", id);
  if (error) throw error;
}
```

**`src/components/SessionForm.jsx`**
```jsx
import { useState } from "react";
import Input from "./Input";
import TextArea from "./TextArea";
import Select from "./Select";
import Button from "./Button";
import ErrorState from "./ErrorState";

const CATEGORIES = ["납기", "원가", "수익성", "TOC", "기타"];

// 필수값 검사: 비어 있는 칸마다 에러 메시지를 담아 돌려줌
function validate(values) {
  const errors = {};
  if (!values.client_name.trim()) errors.client_name = "회사명을 입력해 주세요.";
  if (!values.title.trim()) errors.title = "상담 주제를 입력해 주세요.";
  if (!values.session_date) errors.session_date = "상담 날짜를 선택해 주세요.";
  if (!values.content.trim()) errors.content = "상담 내용을 입력해 주세요.";
  return errors;
}

// 재사용 폼: 등록·수정 화면이 함께 사용
export default function SessionForm({ initialValues, onSubmit, submitLabel = "저장" }) {
  const [values, setValues] = useState(initialValues);   // 입력값 전체 (controlled input)
  const [errors, setErrors] = useState({});               // 칸별 검증 에러
  const [submitting, setSubmitting] = useState(false);    // 저장 중 여부
  const [submitError, setSubmitError] = useState("");     // 서버 요청 실패 메시지

  // 모든 입력칸이 공유하는 변경 함수: name으로 어느 칸인지 구분
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" })); // 입력하면 그 칸 에러 지움
  }

  async function handleSubmit(e) {
    e.preventDefault();               // 페이지 새로고침 막기
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // 에러가 있으면 제출 중단

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit(values);          // 실제 저장은 부모가 넘겨준 함수가 담당
    } catch (err) {
      setSubmitError(err.message || "알 수 없는 오류");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {submitError && <ErrorState message={`저장에 실패했습니다. (${submitError})`} />}

      <Input label="회사명" name="client_name" required placeholder="예: 샘플전자(가상)"
        value={values.client_name} onChange={handleChange} error={errors.client_name} />
      <Input label="상담 주제" name="title" required
        value={values.title} onChange={handleChange} error={errors.title} />
      <Input label="상담 날짜" name="session_date" type="date" required
        value={values.session_date} onChange={handleChange} error={errors.session_date} />
      <Select label="분류" name="category" options={CATEGORIES}
        value={values.category} onChange={handleChange} />
      <TextArea label="상담 내용" name="content" rows={5} required
        value={values.content} onChange={handleChange} error={errors.content} />
      <TextArea label="다음 할 일" name="next_action" rows={3}
        value={values.next_action} onChange={handleChange} />

      {/* 저장 중에는 버튼 비활성화 + 문구 변경 → 중복 제출 방지 */}
      <Button type="submit" disabled={submitting}>
        {submitting ? "저장 중..." : submitLabel}
      </Button>
    </form>
  );
}
```

**`src/pages/SessionNewPage.jsx`**
```jsx
import { useNavigate } from "react-router-dom";
import SessionForm from "../components/SessionForm";
import { createSession } from "../lib/sessionsApi";

// 오늘 날짜를 "YYYY-MM-DD" 형식으로 (한국 시간 기준)
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export default function SessionNewPage() {
  const navigate = useNavigate();

  // 저장 성공 → 새 기록 상세 화면으로 이동 + 성공 메시지 전달
  async function handleCreate(values) {
    const created = await createSession(values); // 실패하면 SessionForm의 catch로 감
    navigate(`/sessions/${created.id}`, { state: { message: "새 상담 기록이 등록되었습니다." } });
  }

  return (
    <section>
      <h1>새 상담 기록 등록</h1>
      <SessionForm
        initialValues={{
          client_name: "", title: "", session_date: today(),
          category: "납기", content: "", next_action: "",
        }}
        onSubmit={handleCreate}
        submitLabel="등록하기"
      />
    </section>
  );
}
```

**`src/pages/SessionEditPage.jsx`**
```jsx
import { Link, useNavigate, useParams } from "react-router-dom";
import useSessionDetail from "../hooks/useSessionDetail";
import SessionForm from "../components/SessionForm";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { updateSession } from "../lib/sessionsApi";

export default function SessionEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  // 상세 화면과 같은 커스텀 훅을 재사용해 기존 기록을 불러옴
  const { session, loading, error, refetch } = useSessionDetail(id);

  if (loading) return <Loading message="수정할 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`기록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;
  if (!session)
    return (
      <EmptyState message={`${id}번 상담 기록을 찾을 수 없습니다.`}>
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
      </EmptyState>
    );

  async function handleUpdate(values) {
    await updateSession(id, values);
    navigate(`/sessions/${id}`, { state: { message: "수정 내용이 저장되었습니다." } });
  }

  return (
    <section>
      <h1>상담 기록 수정</h1>
      <SessionForm
        // 기존 기록으로 폼을 채움. next_action이 null이면 빈 문자열로
        initialValues={{
          client_name: session.client_name,
          title: session.title,
          session_date: session.session_date,
          category: session.category,
          content: session.content,
          next_action: session.next_action ?? "",
        }}
        onSubmit={handleUpdate}
        submitLabel="수정 저장"
      />
      <Link to={`/sessions/${id}`}><Button variant="secondary">취소</Button></Link>
    </section>
  );
}
```

**`src/components/Notice.jsx`**
```jsx
// 성공 알림: message가 있을 때만 초록 상자로 표시
export default function Notice({ message }) {
  if (!message) return null; // 보여 줄 메시지가 없으면 아무것도 그리지 않음
  return <p className="notice" role="status">✅ {message}</p>;
}
```

**`src/pages/SessionDetailPage.jsx`** (최종)
```jsx
import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import useSessionDetail from "../hooks/useSessionDetail";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import Notice from "../components/Notice";
import { deleteSession } from "../lib/sessionsApi";

export default function SessionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation(); // 이전 화면이 보낸 메시지(state)를 꺼내기 위해
  const { session, loading, error, refetch } = useSessionDetail(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleDelete() {
    if (!window.confirm("이 상담 기록을 삭제할까요? 삭제하면 되돌릴 수 없습니다.")) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteSession(id);
      navigate("/sessions", { state: { message: "상담 기록이 삭제되었습니다." } });
    } catch (err) {
      setDeleteError(err.message || "알 수 없는 오류");
      setDeleting(false);
    }
  }

  if (loading) return <Loading message="상담 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`기록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;
  if (!session)
    return (
      <EmptyState message={`${id}번 상담 기록을 찾을 수 없습니다.`}>
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
      </EmptyState>
    );

  return (
    <section>
      <Notice message={location.state?.message} />
      {deleteError && <ErrorState message={`삭제에 실패했습니다. (${deleteError})`} />}

      <div className="page-head">
        <h1>{session.title}</h1>
        <span className="badge">{session.category}</span>
      </div>

      <dl className="detail">
        <dt>회사명</dt><dd>{session.client_name}</dd>
        <dt>상담 날짜</dt><dd>{session.session_date}</dd>
        <dt>상담 내용</dt><dd className="pre">{session.content}</dd>
        <dt>다음 할 일</dt><dd className="pre">{session.next_action || "-"}</dd>
      </dl>

      <div className="actions">
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
        <Link to={`/sessions/${session.id}/edit`}><Button>수정</Button></Link>
        <Button variant="danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? "삭제 중..." : "삭제"}
        </Button>
      </div>
    </section>
  );
}
```

**`src/pages/SessionListPage.jsx`** (최종 — 5단계 코드에 알림 추가)
```jsx
import { Link, useLocation } from "react-router-dom";
import Notice from "../components/Notice";
// ... (나머지 import는 5단계와 동일)

  const location = useLocation(); // 삭제 후 보낸 메시지를 꺼내기 위해
  // ...
  return (
    <section>
      <Notice message={location.state?.message} />   {/* section 안쪽 맨 위 */}
      {/* ... 5단계와 동일 */}
    </section>
  );
```

**`src/index.css`** (이어 붙인 부분)
```css
/* ===== 성공 알림 ===== */
.notice { background: #e6f4f1; color: #1d6b61; padding: 12px 16px; border-radius: 10px; font-weight: 700; }
```

### ④ 확인
| 해 본 것 | 결과 |
|---|---|
| 「새 기록」에서 빈 채로 「등록하기」 | 회사명·상담 주제·상담 내용 3칸에 빨간 테두리 + 안내 문구, 저장 안 됨 (날짜는 오늘로 미리 채워져 통과) |
| 모두 입력(분류: 원가) → 「등록하기」 | `/sessions/4` 「원가 구조 점검」 상세로 이동 — **Create** |
| 「수정」 클릭 | `/sessions/4/edit`, 기존 값이 채워진 폼 |
| 「취소」 | 변경 없이 상세로 복귀 |
| 회사명 → `마바테크(가상)` → 「수정 저장」 | 상세에 바뀐 회사명 + **✅ 수정 내용이 저장되었습니다.** — **Update** |
| 테스트 기록(`/sessions/5`) 「삭제」 → 확인창 「취소」 | 아무 변화 없음 |
| 다시 「삭제」 → 「확인」 | 목록으로 이동 + **✅ 상담 기록이 삭제되었습니다.**, 카드 4건 — **Delete** |

```powershell
git commit -m "Feat: 상담 기록 등록 폼(검증·제출 중 상태) 구현"          # e17a6d3
git commit -m "Feat: 상담 기록 수정 기능 구현 (등록 폼 재사용)"          # 957e0b9
git commit -m "Feat: 상담 기록 삭제 및 성공 알림(Notice) 구현 - CRUD 완성" # b54ff15
```

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| 파일 이름 입력 시 설명 문구까지 넣을 뻔함 | `src/components/SessionForm.jsx (10번째…)` 표기 | 파일 이름은 `SessionForm.jsx`만, 경로는 위치, 괄호는 설명 |
| 「새 기록」 화면을 찾기 어려움 | 헤더 메뉴 위치 혼동 | 주소창에 `localhost:5173/sessions/new` 직접 입력 |
| 빨간 물결선 — JSX 오류 | `<Notice />`를 `</section>` **바깥**에 넣음 → return 안의 최상위 요소가 2개 | return 안에는 최상위 요소가 **하나**여야 함 → `<section>` 안쪽 맨 위로 이동 (파일 전체 교체) |
| 「삭제」 버튼·알림이 안 보임 | 상세 화면 파일 교체 후 브라우저에 반영 안 됨 | `F5` 새로고침, 탭의 ● 저장 확인, `Ctrl+F`로 `handleDelete` 검색해 코드 반영 여부 확인 |
| 알림 글자만 있고 초록 상자 없음 | `.notice` CSS 미추가 | `index.css` 맨 아래에 이어 붙이기 |

### ⑥ 예상 질문
- **Q. 등록 폼과 수정 폼을 어떻게 재사용했나요?**
  A. `SessionForm` 하나를 두 화면이 씁니다. 등록은 빈 `initialValues`와 `createSession`을, 수정은 불러온 기존 값과 `updateSession`을 props로 넘깁니다. 검증·제출 중 표시·실패 처리도 그대로 재사용됩니다.
- **Q. 제출 중 중복 클릭은 어떻게 막았나요?**
  A. `submitting` state가 true인 동안 버튼에 `disabled`를 주고 문구를 "저장 중..."으로 바꿨습니다. `finally`에서 false로 되돌립니다.
- **Q. 서버 요청이 실패하면 사용자는 어떻게 알 수 있나요?**
  A. `sessionsApi`가 에러를 `throw`하면 폼의 `catch`가 메시지를 `submitError` state에 넣고, 폼 위에 `ErrorState`로 "저장에 실패했습니다"를 보여 줍니다. 삭제도 같은 방식입니다.
- **Q. 「하나의 기능」이 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링으로 어떻게 이어지나요? (등록 예)**
  A. ① **라우팅**: `/sessions/new` → `SessionNewPage` ② **컴포넌트**: `SessionNewPage`가 `SessionForm`에 빈 값과 `handleCreate`를 props로 전달, 폼은 `Input`·`Select`·`TextArea`·`Button`으로 구성 ③ **상태**: `values`·`errors`·`submitting`·`submitError` ④ **이벤트**: 입력(`onChange` → `setValues`), 제출(`onSubmit` → 검증 → `createSession`) ⑤ **렌더링**: 입력값·에러 문구·"저장 중..." 버튼이 상태에 따라 다시 그려지고, 성공하면 `navigate`로 상세 화면 + 초록 알림이 렌더링됩니다.
- **Q. 삭제할 때 왜 확인창을 띄웠나요?**
  A. 삭제는 되돌릴 수 없어서 실수로 지우는 것을 막기 위해 `window.confirm`으로 한 번 더 확인합니다.
- **Q. 화면 이동 후 알림은 어떻게 보여 주나요?**
  A. `navigate(주소, { state: { message } })`로 메시지를 함께 보내고, 도착한 화면이 `useLocation().state?.message`를 `Notice` 컴포넌트에 넘깁니다. 메시지가 없으면 `Notice`는 아무것도 그리지 않습니다.

---

## 7단계. 이벤트 → 상태 → 렌더링 지점 정리

미션 요구: 상태 변경이 렌더링 변화로 이어지는 지점이 **최소 3군데** → **8군데** 확인

| # | 이벤트 | 상태 변경 | 렌더링 변화 | 화면 |
|---|---|---|---|---|
| 1 | 분류 필터 선택 | `setFilter` | 카드 목록과 「(N건)」 라벨 변경, 0건이면 빈 상태 | `/sessions` |
| 2 | 폼 입력 | `setValues` | 입력칸에 글자 표시 (controlled input) | `/sessions/new`, `/edit` |
| 3 | 빈 칸으로 제출 | `setErrors` | 빨간 테두리 + 필드 아래 에러 문구 | `/sessions/new`, `/edit` |
| 4 | 에러 난 칸에 입력 | `setErrors` (해당 칸만 지움) | 그 칸의 에러 문구만 사라짐 | `/sessions/new`, `/edit` |
| 5 | 「등록하기」·「수정 저장」 클릭 | `setSubmitting(true)` | 버튼 비활성화 + "저장 중..." | `/sessions/new`, `/edit` |
| 6 | 저장 성공 | `navigate(..., { state })` | 상세 화면 + ✅ 등록/수정 알림 | `/sessions/:id` |
| 7 | 「삭제」 확인 | `setDeleting(true)` → 이동 | "삭제 중..." → 목록 + ✅ 삭제 알림, 카드 사라짐 | `/sessions/:id` → `/sessions` |
| 8 | 「다시 시도」 클릭 | `refetch` → `setLoading` | 로딩 스피너 → 데이터 다시 표시 | 목록·상세 |

---

## 8단계. Vercel 배포 + 최종 점검

### ① 개념
- **배포**: 내 컴퓨터(`localhost:5173`)에서만 열리던 앱을 인터넷 주소로 올려 누구나 접속하게 하는 것

| 주소 | 어디서 실행 | 내 컴퓨터를 끄면 |
|---|---|---|
| `localhost:5173` | 내 컴퓨터 (`npm run dev`) | 안 열림 |
| `https://react-crud-app-sandy-nine.vercel.app` | Vercel 서버 | 항상 열림 |

- **SPA 새로고침 404 문제**: 배포 서버는 `/sessions/1`을 "그 이름의 파일"로 찾다가 없으면 404를 냄 → `vercel.json`의 rewrites로 **모든 주소를 `index.html`로 보내고**, React Router가 화면을 고르게 함 (개발 서버에서는 Vite가 자동 처리)
- **환경변수**: `.env`는 GitHub에 올리지 않았으므로 Vercel에는 없음 → **Vercel 화면에서 따로 등록**해야 배포 사이트가 Supabase에 연결됨 (빌드할 때 코드에 넣어지므로 등록 후 배포해야 반영)
- **자동 배포(CI/CD)**: Vercel이 GitHub 저장소를 지켜보다가 `main`에 push가 올라오면 자동으로 다시 빌드·배포
- **`<html lang="ko">`**: 페이지 언어를 알려 줌. `en`으로 두면 Chrome이 영어 페이지로 착각해 한국어를 자동 번역(「제조기업」→「기술기업」)함

### ② 한 일
```powershell
# 1) SPA 새로고침 404 방지 설정 (프로젝트 루트에 생성)
New-Item vercel.json
git add .
git commit -m "Chore: SPA 새로고침 404 방지를 위한 vercel.json 추가"   # 2519a15
git push
```
2) **Vercel 가입**: vercel.com → Sign Up → Hobby(무료) → Continue with GitHub
3) **GitHub 연결**: Import Project → GitHub → 이메일 6자리 코드 본인 확인 → Authorize Vercel → Install(저장소 선택: `react-crud-app`)
4) **Import** `kimjeongkuk/react-crud-app` (`main`) → Application Preset **Vite**, Root `./` 자동 인식
5) **Environment Variables** 2개 등록 (Production and Preview)
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `.env` 두 줄을 Key 칸에 붙여 넣으면 자동으로 나뉘어 등록됨
6) **Create Project** → **Deploy** → 「Deployed to Production」(7초)
7) 다듬기 후 push → 자동 재배포
```powershell
git commit -m "Refactor: 페이지 언어(ko)·제목 설정 및 안내 화면 정리"   # b1edbcf
git commit -m "Fix: index.html에 남은 불필요한 문자 제거"                # 7b9b72a
```

### ③ 작성한 코드

**`vercel.json`**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**`index.html`**
```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>코칭 상담 기록</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**`src/pages/AboutPage.jsx`** (임시 미리보기 → 실제 안내 화면)
```jsx
// 안내 화면: 서비스 사용법과 기술 스택 소개
export default function AboutPage() {
  return (
    <section>
      <h1>사용 안내</h1>
      <p>제조기업 코칭 상담 내용과 다음 할 일을 기록·관리하는 서비스입니다.</p>
      <h2>사용 방법</h2>
      <ol>
        <li><b>새 기록</b>: 회사명·상담 주제·날짜·분류·내용을 입력해 등록합니다.</li>
        <li><b>목록</b>: 분류 필터(납기·원가·수익성·TOC·기타)로 기록을 골라 봅니다.</li>
        <li><b>상세</b>: 카드를 누르면 상담 내용과 다음 할 일을 확인합니다.</li>
        <li><b>수정·삭제</b>: 상세 화면의 버튼으로 기록을 고치거나 지웁니다.</li>
      </ol>
      <h2>기술 스택</h2>
      <ul>
        <li>React + Vite, React Router</li>
        <li>Supabase (PostgreSQL) — 원격 데이터 CRUD</li>
        <li>Vercel 배포</li>
      </ul>
      <p className="note">※ 학습용 서비스로, 모든 데이터는 가상의 샘플입니다.</p>
    </section>
  );
}
```

### ④ 확인 (배포 URL에서)
| 해 본 것 | 결과 |
|---|---|
| `/sessions` | 카드 4장 — **배포 환경에서 Supabase 연결 성공** (환경변수 정상) |
| 넓은 화면 | 카드 2열 배치 (`auto-fill` 그리드) |
| 새 기록 등록 → 수정 → 삭제 | 각각 ✅ 알림, 삭제 후 다시 4건 — **배포 환경 CRUD 정상** |
| `/abcd` | 404 페이지 |
| 상세 화면에서 `F5` | 같은 화면 유지 (`vercel.json`) |
| `/about` (push 후) | 새 안내 화면, 탭 제목 「코칭 상담 기록」, 자동 번역 없음 — **자동 재배포 확인** |

### ⑤ 실수와 해결
| 문제 | 원인 | 해결 |
|---|---|---|
| Vercel 첫 화면에서 「Deploy」 → `Invalid repository URL` | 저장소 URL 입력칸을 빈 채로 누름 | 입력칸은 쓰지 않고 아래 **GitHub** 버튼으로 연결 → 목록에서 Import |
| 「Verify to Connect」 | GitHub 연결 전 본인 확인 | Send Code → 이메일의 6자리 코드 입력 (코드는 공유하지 않음) |
| 「Install the GitHub application」 | Vercel GitHub 앱 미설치 | Install → **저장소 선택: react-crud-app** (모든 저장소보다 안전) |
| 「Create Project」가 진행 안 됨 — `Environment variable "VITE_SUPABASE_PUBLISHABLE_KEY" is invalid` / `already exists` | `.env` 붙여 넣기로 자동 등록된 변수를 **수동으로 또 입력**해 중복 | 중복 줄을 「—」로 삭제 → Create Project → Deploy |
| 배포 사이트를 열었다고 생각했는데 `ERR_CONNECTION_REFUSED` | `localhost:5173` 탭을 보고 있었음 (내 PC 서버 꺼짐) | 주소가 `vercel.app`인지 확인, localhost 탭은 닫기 |
| 미리보기 썸네일 글자가 □□ | Vercel 썸네일 촬영 서버에 한글 글꼴 없음 | 실제 사이트는 정상 — 조치 불필요 |
| 홈 문구가 「제조기업」→「기술기업」으로 보임 | `index.html`이 `lang="en"` → Chrome 자동 번역 | `lang="ko"`로 변경 |
| 헤더 위에 `<` 한 글자 | `index.html` 수정 중 꺾쇠가 남음 | `index.html` 전체 교체 |
| `/sessions/abcd` → `invalid input syntax for type bigint` 에러 상자 | `/sessions/:id`에 걸려 숫자가 아닌 id로 DB 조회 | `useSessionDetail`에 숫자 검사(`/^\d+$/.test(id)`) 추가 → 「찾을 수 없음」 빈 상태로 처리. 404 캡처는 `/abcd`로 |

### ⑥ 예상 질문
- **Q. 배포는 어떻게 했나요?**
  A. GitHub 저장소를 Vercel에 연결(Import)했고, Vite 프리셋으로 빌드됩니다. Supabase 주소와 키는 Vercel 대시보드의 Environment Variables에 등록했습니다. 이후에는 `main`에 push하면 자동으로 다시 배포됩니다.
- **Q. `.env`를 GitHub에 안 올렸는데 배포 사이트는 어떻게 Supabase에 접속하나요?**
  A. Vercel 대시보드에 같은 이름의 환경변수를 따로 등록했기 때문입니다. Vite가 빌드할 때 `import.meta.env.VITE_...` 자리에 그 값을 넣습니다.
- **Q. `vercel.json`은 왜 필요한가요?**
  A. SPA는 HTML이 하나라서, `/sessions/1` 같은 주소로 바로 들어오거나 새로고침하면 서버가 그 파일을 찾지 못해 404를 냅니다. 모든 주소를 `index.html`로 돌려보내면 React Router가 주소에 맞는 화면을 그립니다.
- **Q. 배포 환경에서 기능이 모두 동작하나요?**
  A. 배포 URL에서 목록·상세 조회, 등록·수정·삭제, 404 처리, 새로고침을 모두 확인했습니다.

---

## 평가 대비 심화 Q&A

> 단계별 「⑥ 예상 질문」이 **"무엇을 했나"**라면, 여기는 개념을 아는 평가자가 던질 수 있는 **"왜 그런가"** 질문입니다.
> 답할 때는 **개념 한 문장 + 이 프로젝트의 코드 위치**를 함께 말하면 설득력이 커집니다.

### Q1. 리스트를 그릴 때 `key`는 왜 필요한가요? index를 key로 쓰면 안 되나요?
- **답:** React는 목록이 바뀌었을 때 **어떤 항목이 추가·삭제·이동했는지** `key`로 구분해서, 바뀐 부분만 다시 그립니다.
- index(0, 1, 2…)를 쓰면 **삭제·정렬 시 번호가 밀려** 엉뚱한 항목을 같은 것으로 착각할 수 있습니다(입력값이 다른 카드로 옮겨 가는 등).
- **이 프로젝트:** `SessionList`에서 DB의 고유값 `key={s.id}`, `Select`에서는 바뀌지 않는 값 `key={opt}`를 사용했습니다.

### Q2. `setValues((prev) => ({ ...prev, [name]: value }))`처럼 복사해서 바꾸는 이유는? (불변성)
- **답:** React는 state가 바뀌었는지 **이전 값과 새 값이 같은 객체인지(참조)**로 판단합니다. `values.title = "x"`처럼 **직접 고치면 같은 객체**라서 바뀐 걸 모르고 화면을 다시 그리지 않습니다.
- `{ ...prev }`로 **새 객체를 만들고** 바뀐 칸만 덮어써야 React가 변화를 감지합니다.
- **이 프로젝트:** `SessionForm`의 `handleChange`, `setErrors((prev) => ({ ...prev, [name]: "" }))`

### Q3. `setValues(newValue)`가 아니라 `setValues((prev) => ...)`처럼 함수를 넘긴 이유는?
- **답:** state 변경은 **즉시가 아니라 다음 렌더링 때** 반영되고, 여러 번의 변경을 묶어서(batch) 처리합니다. 이전 값을 바탕으로 바꿀 때 함수형으로 쓰면 **항상 가장 최신 값(prev)**을 기준으로 계산됩니다.

### Q4. 개발 중에 useEffect(데이터 요청)가 두 번 실행되는 것 같던데요?
- **답:** `main.jsx`의 **`<StrictMode>`** 때문입니다. 개발 모드에서만 일부러 컴포넌트를 **한 번 더 실행**해서, 정리(clean-up)를 빠뜨린 코드 같은 실수를 찾아 줍니다.
- **배포(프로덕션)에서는 한 번만** 실행됩니다. 조회 요청은 두 번 해도 결과가 같아서 문제가 없습니다.

### Q5. 커스텀 훅에서 `useCallback`을 안 쓰면 어떻게 되나요?
- **답:** 컴포넌트가 렌더링될 때마다 `fetchSessions` 함수가 **새로 만들어집니다.** 이 함수가 useEffect의 의존성이므로 "바뀌었다" → useEffect 실행 → state 변경 → 렌더링 → 또 새 함수… **무한 요청 루프**가 생길 수 있습니다.
- `useCallback(..., [id])`는 **의존 값(id)이 바뀔 때만** 함수를 새로 만들어 이 문제를 막습니다. → 보너스 과제 「메모이제이션」 충족

### Q6. useEffect의 의존성 배열을 아예 빼면? `[]`와 무엇이 다른가요?
| 형태 | 실행 시점 |
|---|---|
| `useEffect(fn)` (배열 없음) | **매번 렌더링 후** — 데이터 요청에 쓰면 무한 반복 위험 |
| `useEffect(fn, [])` | **처음 한 번** |
| `useEffect(fn, [id])` | 처음 + **id가 바뀔 때마다** |

### Q7. controlled input과 uncontrolled input의 차이는?
- **controlled:** 입력값을 **React state가 관리** (`value` + `onChange`). 입력 즉시 검증·미리보기·초기화가 쉬움 → 이 프로젝트 방식
- **uncontrolled:** 값은 **브라우저(DOM)가 관리**하고, 필요할 때 `ref`로 꺼내 읽음. 코드는 짧지만 실시간 검증이 번거로움

### Q8. 컴포넌트 이름은 왜 대문자로 시작해야 하나요?
- **답:** JSX는 **소문자 태그(`<button>`)는 HTML 태그**, **대문자 태그(`<Button>`)는 우리가 만든 컴포넌트**로 구분합니다. `sessionListPage`처럼 소문자로 시작하면 컴포넌트로 인식되지 않을 수 있습니다. (2단계에서 파일 이름 `s`를 `S`로 고친 이유)

### Q9. publishable 키가 브라우저(배포 사이트)에 그대로 노출되는데 안전한가요?
- **답:** publishable(anon) 키는 **원래 공개를 전제로 만든 키**입니다. 실제로 데이터를 지키는 것은 **DB의 RLS 정책**입니다.
- **솔직한 한계:** 이 프로젝트는 미션 범위상 RLS를 「누구나 CRUD 허용」으로 열어 두었습니다. 그래서 **가상 데이터만** 넣었고, 실제 서비스라면 **Supabase Auth 로그인 + `auth.uid()` 기반 RLS**로 「본인 기록만 수정·삭제」하도록 바꿔야 합니다.
- **절대 노출하면 안 되는 키:** `secret`(`sb_secret_...`) / `service_role` — RLS를 무시하는 마스터키

### Q10. `.env`를 고쳤는데 반영이 안 됐던 이유는? 배포 사이트는 어떻게 값을 아나요?
- **답:** Vite는 **서버 시작(또는 빌드) 시점에** `VITE_`로 시작하는 값을 코드에 넣습니다. 그래서 `.env`를 바꾸면 **개발 서버 재시작**이 필요하고, 배포 사이트는 **Vercel에 등록한 환경변수로 빌드**할 때 값이 들어갑니다. 환경변수를 바꾸면 **다시 배포**해야 반영됩니다.

### Q11. SPA의 단점은 무엇인가요?
- **첫 로딩:** 앱 전체 JS를 먼저 받아야 해서 첫 화면이 느릴 수 있음
- **검색 노출(SEO):** 처음 받은 HTML이 거의 비어 있어(`<div id="root">`) 검색 엔진이 내용을 읽기 어려울 수 있음
- **새로고침 404:** 서버가 주소를 파일로 찾음 → 이 프로젝트는 `vercel.json` rewrites로 해결
- **대안:** Next.js 같은 SSR(서버에서 HTML을 그려 보내는) 프레임워크

### Q12. 화면 이동 후 알림을 `navigate(..., { state })`로 보낸 방식의 한계는?
- **답:** `location.state`는 브라우저 기록에 남아서, 알림이 뜬 화면에서 **새로고침하면 알림이 다시 보일 수 있습니다.**
- **개선 방법:** 알림을 보여 준 뒤 `navigate(location.pathname, { replace: true, state: null })`로 state를 지우거나, 몇 초 뒤 사라지는 **전역 알림(Context)**으로 바꾸기 → 보너스 과제 「전역 상태」로 연결 가능

### Q13. 필터를 서버(Supabase)가 아니라 화면에서 한 이유는?
- **답:** 기록 수가 적어서 **한 번 불러온 목록을 `filter()`로 거르는 편이 빠르고** 요청도 줄어듭니다. 데이터가 수천 건이 되면 `.eq("category", filter)`로 **서버에서 걸러 받는 방식**이 낫습니다.

### Q14. props로 계속 내려주기 힘들 때는 어떻게 하나요?
- **답:** 여러 단계를 거쳐 props를 전달하는 것을 **props drilling**이라 합니다. 로그인 사용자·테마·알림처럼 **여러 화면이 함께 쓰는 값**은 `Context`(전역 상태)로 꺼내 쓰는 것이 좋습니다. 이 프로젝트는 각 값이 한 화면에서만 쓰여서 Context 없이 충분했습니다.

---

## 역방향 학습 과제

> **읽어서 아는 것**과 **혼자 할 수 있는 것**은 다릅니다. 아래 과제를 **문서를 보지 않고** 먼저 시도하고, 막히면 「힌트」의 위치를 보세요.
> 각 과제는 **새 브랜치**에서 하면 원본이 안전합니다: `git checkout -b practice` (끝나면 `git checkout main`)

### 🟢 1단계 — 다시 만들어 보기

**과제 1. 흰 화면 일부러 만들고 고치기**
- `AboutPage.jsx`의 `export default`를 지우고 저장 → 브라우저 흰 화면 확인 → **F12 Console 메시지만 보고** 원인 찾아 되돌리기
- ✅ 확인: Console 메시지의 파일 이름과 줄 번호를 읽고 설명할 수 있다
- 💡 힌트: 2단계 ⑤ 실수와 해결

**과제 2. `SessionCard`를 처음부터 다시 쓰기**
- 파일 내용을 지우고 **보지 않고** 다시 작성 (props `session`, `Link`로 상세 이동, 분류 배지·날짜·제목·회사명)
- ✅ 확인: 목록 화면이 이전과 똑같이 보인다
- 💡 힌트: 3단계 ③ `SessionCard.jsx`

**과제 3. `Button`에 새 모양 추가**
- `variant="outline"`(흰 바탕 + 파란 테두리)을 CSS에 추가하고, 상세 화면 「목록으로」 버튼에 적용
- ✅ 확인: **props 하나로 모양이 바뀌는 이유**를 설명할 수 있다
- 💡 힌트: 3단계 ① props 개념, `index.css`의 `.btn-*`

### 🟡 2단계 — 기능 추가하기

**과제 4. 목록에 「제목 검색」 추가**
- `Input`과 `useState`로 검색어를 받고, 필터 결과에서 **제목에 검색어가 포함된 것만** 표시 (`s.title.includes(keyword)`)
- ✅ 확인: 「분류 필터 + 검색어」가 함께 동작하고, 결과 0건이면 빈 상태가 나온다
- 💡 힌트: 5단계 `SessionListPage.jsx`의 `filtered` 계산 부분

**과제 5. 「최신순 / 오래된순」 정렬 버튼**
- 버튼 클릭 → `sortOrder` state 변경 → 목록 순서 바뀜
- ⚠️ 함정: `sessions.sort()`는 **원본 배열을 직접 바꿈** → `[...filtered].sort(...)`처럼 **복사본**을 정렬 (심화 Q2 불변성)
- ✅ 확인: 이 과제가 「이벤트 → 상태 → 렌더링」 9번째 지점이 됨을 설명할 수 있다

**과제 6. 상세 화면에 「작성 시각」 표시**
- `session.created_at`을 `new Date(session.created_at).toLocaleString("ko-KR")`로 바꿔 표시
- ✅ 확인: DB에 저장된 값(UTC)과 화면 표시(한국 시간)의 차이를 설명할 수 있다

### 🔴 3단계 — 처음부터 끝까지 (DB → 화면 → 배포)

**과제 7. 「다음 할 일 완료」 체크 기능**
1. Supabase SQL Editor: `alter table public.sessions add column done boolean not null default false;`
2. `SessionForm`에 체크박스 추가 (`checked`, `onChange` → `e.target.checked`)
3. `SessionCard`에 완료 배지(✅) 표시, 목록 필터에 「미완료만 보기」 추가
4. 커밋 → push → **배포 사이트에서 동작 확인**
- ✅ 확인: DB 열 추가 → API → 폼 → 화면 → 배포까지 **한 기능의 전체 흐름**을 설명할 수 있다
- 💡 힌트: 4단계(SQL), 6단계(폼), 8단계(자동 배포)

**과제 8. 졸업 과제: 새 주제로 혼자 만들기**
- 예: 「독서 기록」, 「설비 점검 기록」 — 새 Vite 프로젝트 + 새 Supabase 테이블 + CRUD + Vercel 배포
- 이 문서는 **막혔을 때만** 열어 보기
- ✅ 확인: 막힌 지점과 해결 방법을 **나만의 트러블슈팅**으로 기록했다

### ✅ 스스로 점검: 1분씩 소리 내어 설명해 보기
미션의 「과제 목표」 5가지입니다. 문서를 덮고 **1분 안에** 설명할 수 있으면 통과입니다.
- [ ] 컴포넌트가 왜 필요하고, 나는 어떤 기준으로 쪼갰는가
- [ ] props와 state의 차이, 상태를 어디에 두었는가 (상향·하향)
- [ ] useEffect는 언제 실행되고, 의존성과 데이터 요청은 어떤 관계인가
- [ ] 로딩·성공·실패·빈 상태를 화면에 어떻게 표현했는가
- [ ] 「새 기록 등록」이 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링으로 어떻게 이어지는가

---

## 자주 쓴 명령어 모음

| 목적 | 명령어 |
|---|---|
| 개발 서버 켜기 / 끄기 | `npm run dev` / `q` + Enter (또는 `Ctrl + C` → `Y`) |
| 숨은 서버 확인·종료 | `Get-Process node` / `Stop-Process -Name node` |
| 변경 확인 → 기록 → 업로드 | `git status` → `git add .` → `git commit -m "..."` → `git push` |
| 원격 주소 확인·변경 | `git remote -v` / `git remote set-url origin <주소>` |
| 커밋 목록 | `git log --oneline` |
| 파일 만들기 | `New-Item <파일이름>` |
| 문자열 찾기 (grep 대용) | `Select-String -Path <파일> -Pattern "<글자>"` |
| 브라우저 오류 확인 | `F12` → Console (Edge: `Ctrl + Shift + J`) |
| VS Code 새 터미널 / 모두 저장 | `` Ctrl + Shift + ` `` / `Ctrl + K` → `S` |

## 용어 사전

| 용어 | 뜻 |
|---|---|
| SPA | HTML 하나로 화면만 바꿔 그리는 웹앱 |
| 컴포넌트 | 화면을 이루는 재사용 가능한 블록(함수) |
| props | 부모가 자식에게 넘기는 설정값 (읽기 전용) |
| state | 컴포넌트가 기억하는 값, 바뀌면 다시 렌더링 |
| 렌더링 | 컴포넌트를 실행해 화면을 그리는 것 |
| controlled input | 입력값을 React state가 관리하는 입력칸 |
| useEffect | 렌더링 후 실행할 작업(데이터 요청 등)을 등록하는 훅 |
| 커스텀 훅 | `use`로 시작하는, 로직을 재사용하려고 직접 만든 함수 |
| 라우팅 | 주소에 따라 다른 화면을 보여 주는 것 |
| CRUD | Create(등록)·Read(조회)·Update(수정)·Delete(삭제) |
| BaaS | 서버를 직접 만들지 않고 빌려 쓰는 백엔드 (Supabase) |
| RLS | 행 단위 접근 규칙 (Row Level Security) |
| 환경변수 | `.env`에 두는 설정값, 코드와 분리해 비밀 유지 |
