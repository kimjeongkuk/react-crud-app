import { Link } from "react-router-dom";

// 정의되지 않은 주소로 들어왔을 때 보여 줄 화면
export default function NotFoundPage() {
  return (
    <section>
      <h1>페이지를 찾을 수 없습니다 (404)</h1>
      {/* <a> 대신 <Link>: 새로고침 없이 이동하는 SPA 방식 */}
      <Link to="/">홈으로 돌아가기</Link>
    </section>
  );
}