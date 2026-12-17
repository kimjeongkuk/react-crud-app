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
  const [deleting, setDeleting] = useState(false);     // 삭제 중 여부
  const [deleteError, setDeleteError] = useState("");   // 삭제 실패 메시지

  // 삭제 버튼 클릭 → 확인 → 삭제 → 목록으로 이동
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
      {/* 등록·수정 화면에서 보낸 성공 메시지가 있으면 표시 */}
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
        {/* 삭제 중에는 비활성화 + 문구 변경 */}
        <Button variant="danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? "삭제 중..." : "삭제"}
        </Button>
      </div>
    </section>
  );
}