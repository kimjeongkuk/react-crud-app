import { useNavigate } from "react-router-dom";
import SessionForm from "../components/SessionForm";
import { createSession } from "../lib/sessionsApi";

// 오늘 날짜를 "YYYY-MM-DD" 형식으로 (한국 시간 기준)
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export default function SessionNewPage() {
  const navigate = useNavigate(); // 코드로 다른 주소로 이동시키는 함수

  // 폼에 넘겨줄 저장 함수: 저장 성공 → 새 기록의 상세 화면으로 이동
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