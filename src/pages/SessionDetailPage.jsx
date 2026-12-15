import { Link, useParams } from "react-router-dom";
import useSessionDetail from "../hooks/useSessionDetail";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

export default function SessionDetailPage() {
  const { id } = useParams();                       // 주소에서 id 꺼내기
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