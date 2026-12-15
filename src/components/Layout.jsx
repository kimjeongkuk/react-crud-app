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