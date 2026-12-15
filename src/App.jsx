import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SessionListPage from "./pages/SessionListPage";
import SessionNewPage from "./pages/SessionNewPage";
import SessionDetailPage from "./pages/SessionDetailPage";
import SessionEditPage from "./pages/SessionEditPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

// App: "어떤 주소 → 어떤 페이지"를 정하는 지도 역할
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