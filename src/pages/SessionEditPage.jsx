import { useParams } from "react-router-dom";

// 수정 화면: 어떤 기록을 수정할지 주소의 id로 알아냄
export default function SessionEditPage() {
  const { id } = useParams();
  return <h1>상담 기록 수정 (id: {id})</h1>;
}