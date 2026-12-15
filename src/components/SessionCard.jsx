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