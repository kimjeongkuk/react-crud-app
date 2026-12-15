import { useParams } from "react-router-dom";

// 상세 화면: 주소의 :id 자리에 들어온 값을 꺼내 사용
export default function SessionDetailPage() {
  // /sessions/3 으로 접속하면 id === "3" (주소에서 온 값이라 항상 문자열)
  const { id } = useParams();
  return <h1>상담 기록 상세 (id: {id})</h1>;
}