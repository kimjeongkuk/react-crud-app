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

  // 비동기 상태 순서대로 판단
  if (loading) return <Loading message="수정할 기록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={`기록을 불러오지 못했습니다. (${error})`} onRetry={refetch} />;
  if (!session)
    return (
      <EmptyState message={`${id}번 상담 기록을 찾을 수 없습니다.`}>
        <Link to="/sessions"><Button variant="secondary">목록으로</Button></Link>
      </EmptyState>
    );

  // 폼에 넘겨줄 저장 함수: 수정 성공 → 상세 화면으로 이동
  async function handleUpdate(values) {
    await updateSession(id, values); // 실패하면 SessionForm의 catch로 감
    navigate(`/sessions/${id}`, { state: { message: "수정 내용이 저장되었습니다." } });
  }

  return (
    <section>
      <h1>상담 기록 수정</h1>
      <SessionForm
        // 기존 기록으로 폼을 채움. next_action이 비어 있으면(null) 빈 문자열로 바꿔 경고 방지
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