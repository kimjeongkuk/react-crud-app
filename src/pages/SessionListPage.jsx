import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useSessions from "../hooks/useSessions";
import SessionList from "../components/SessionList";
import Select from "../components/Select";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import Notice from "../components/Notice";

const FILTERS = ["전체", "납기", "원가", "수익성", "TOC", "기타"];

export default function SessionListPage() {
  // 데이터 가져오기는 커스텀 훅에 맡김 → 이 화면은 "보여 주기"만
  const { sessions, loading, error, refetch } = useSessions();
  // 필터 선택값: 이 화면만 쓰는 상태라 여기에 둠
  const [filter, setFilter] = useState("전체");
  const location = useLocation(); // 삭제 후 보낸 메시지를 꺼내기 위해

  // 비동기 상태를 순서대로 판단 (로딩 → 에러)
  if (loading) return <Loading message="상담 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`목록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;

  // 필터 적용: "전체"면 그대로, 아니면 분류가 같은 것만
  const filtered =
    filter === "전체" ? sessions : sessions.filter((s) => s.category === filter);

  return (
    <section>
      {/* 삭제 성공 메시지가 있으면 표시 (section 안쪽 맨 위) */}
      <Notice message={location.state?.message} />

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