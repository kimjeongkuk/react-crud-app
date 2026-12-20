# 배포 환경 실행 로그 (평가 #5 보완)

> **대상:** https://react-crud-app-sandy-nine.vercel.app (Vercel 배포본, localhost 아님)
> **일시:** 2026-12-20 14:31 ~ 14:53 (KST) · **브라우저:** Microsoft Edge · **데이터:** 가상 데이터만 사용
> 🔒 아래 로그에는 API Key·Supabase 프로젝트 ID·이메일을 넣지 않았습니다. (Supabase 주소는 `<project>.supabase.co`로 표기)

---

## 1. 배포 URL 접속 로그 (PowerShell `Invoke-WebRequest`)

배포 서버가 실제로 응답하는지, 그리고 SPA 새로고침용 `vercel.json`이 동작하는지 확인한 로그입니다.

```powershell
$base = "https://react-crud-app-sandy-nine.vercel.app"
Get-Date -Format "yyyy-MM-dd HH:mm:ss"
"/", "/sessions", "/sessions/4", "/sessions/new", "/about", "/abcd" | ForEach-Object {
  $r = Invoke-WebRequest -Uri ($base + $_) -UseBasicParsing
  "{0,-15} HTTP {1}  root={2}" -f $_, $r.StatusCode, ($r.Content -match 'id="root"')
}
```

```text
2026-12-20 14:31:14
/               HTTP 200  root=True
/sessions       HTTP 200  root=True
/sessions/4     HTTP 200  root=True
/sessions/new   HTTP 200  root=True
/about          HTTP 200  root=True
/abcd           HTTP 200  root=True
```

| 해석 | 근거 |
|---|---|
| 배포 사이트가 외부에서 정상 응답 | 6개 주소 모두 `HTTP 200` |
| React 앱이 실제로 내려옴 | 응답 HTML에 `<div id="root">` 존재 (`root=True`) |
| 상세 주소 직접 접속·새로고침해도 404 없음 | `/sessions/4` → 200 (vercel.json의 모든 경로 → index.html) |
| `/abcd`가 200인 이유 | 서버는 항상 index.html을 주고, 화면 결정은 React Router가 함 → 브라우저에는 404 페이지(NotFoundPage) 표시 |

---

## 2. CRUD 요청 로그 (Edge DevTools → 네트워크, 필터 `sessions` · Fetch/XHR, 로그 유지)

배포 사이트 화면에서 **조회 → 등록 → 수정 → 삭제**를 실행했을 때, 브라우저가 Supabase(`<project>.supabase.co/rest/v1/`)로 보낸 요청 기록입니다. 모든 요청의 초기자(Initiator)는 배포본 번들 `index-B84XL85n.js`입니다.

```text
#   요청 이름                                   메서드    상태  유형   시간
1   sessions?select=*&order=session_date.desc   GET       200   fetch  854 ms   ← 목록 조회 (R)
2   sessions?select=*&order=session_date.desc   GET       200   fetch  361 ms
3   sessions?select=*&order=session_date.desc   GET       200   fetch   99 ms
4   sessions?select=*                           POST      201   fetch  752 ms   ← 등록 (C) — 새 id 9 생성
5   sessions?select=*&id=eq.9                   GET       200   fetch   72 ms   ← 새 기록 상세 조회 (R, CORS preflight 포함)
6   sessions?select=*&id=eq.9                   GET       200   fetch   63 ms
7   sessions?id=eq.9&select=*                   PATCH     200   fetch  146 ms   ← 수정 (U) — 분류 TOC로 변경
8   sessions?select=*&id=eq.9                   GET       200   fetch   67 ms   ← 수정 결과 재조회
9   sessions?id=eq.9                            DELETE    204   fetch  142 ms   ← 삭제 (D)
10  sessions?select=*&order=session_date.desc   GET       200   fetch   61 ms   ← 삭제 후 목록 재조회 (4건)
```

| CRUD | 요청 | 상태 코드 | 의미 | 코드 위치 |
|---|---|---|---|---|
| **C** 등록 | `POST /sessions` | **201 Created** | 새 행 생성 성공 | `lib/sessionsApi.js` `createSession` → `insert().select().single()` |
| **R** 조회 | `GET /sessions?…order=session_date.desc` / `GET …&id=eq.9` | **200 OK** | 목록·상세 조회 성공 | `hooks/useSessions.js`, `hooks/useSessionDetail.js` |
| **U** 수정 | `PATCH /sessions?id=eq.9` | **200 OK** | 수정 후 바뀐 행 반환 | `updateSession(id, values)` |
| **D** 삭제 | `DELETE /sessions?id=eq.9` | **204 No Content** | 삭제 성공 (돌려줄 본문 없음) | `deleteSession(id)` |

**화면 결과와의 대응:** 4번 이후 「✅ 새 상담 기록이 등록되었습니다.」, 7번 이후 「✅ 수정 내용이 저장되었습니다.」, 9번 이후 「✅ 상담 기록이 삭제되었습니다.」 알림과 함께 목록이 4건으로 돌아옴 (캡처 `docs/screenshots/17-network-crud.png`).

---

## 3. 결론

- 배포 URL에서 **C(201) · R(200) · U(200) · D(204)** 네 가지 요청이 모두 성공했고, 각 요청 직후 화면이 상태에 맞게 다시 그려졌습니다.
- 요청은 내 PC 개발 서버가 아니라 **Vercel 배포 번들(`index-B84XL85n.js`)**에서 나갔으므로, 배포 환경의 환경변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`)가 정상 등록되어 있음을 함께 증명합니다.
