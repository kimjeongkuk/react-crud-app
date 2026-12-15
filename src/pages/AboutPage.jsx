import Button from "../components/Button";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

// 안내 화면 (+ 임시: 재사용 컴포넌트 미리보기)
export default function AboutPage() {
  return (
    <section>
      <h1>사용 안내</h1>
      <p>상담 기록을 등록·조회·수정·삭제할 수 있습니다.</p>

      <h2>컴포넌트 미리보기 (임시)</h2>
      {/* 같은 Button이 variant prop에 따라 색이 달라짐 */}
      <Button>저장</Button> <Button variant="secondary">취소</Button>{" "}
      <Button variant="danger">삭제</Button> <Button disabled>제출 중...</Button>

      <Loading />
      <Loading message="상담 기록을 불러오는 중..." />
      <ErrorState onRetry={() => alert("다시 시도!")} />
      <EmptyState />
    </section>
  );
}