// 안내 화면: 서비스 사용법과 기술 스택 소개
export default function AboutPage() {
  return (
    <section>
      <h1>사용 안내</h1>
      <p>제조기업 코칭 상담 내용과 다음 할 일을 기록·관리하는 서비스입니다.</p>

      <h2>사용 방법</h2>
      <ol>
        <li><b>새 기록</b>: 회사명·상담 주제·날짜·분류·내용을 입력해 등록합니다.</li>
        <li><b>목록</b>: 분류 필터(납기·원가·수익성·TOC·기타)로 기록을 골라 봅니다.</li>
        <li><b>상세</b>: 카드를 누르면 상담 내용과 다음 할 일을 확인합니다.</li>
        <li><b>수정·삭제</b>: 상세 화면의 버튼으로 기록을 고치거나 지웁니다.</li>
      </ol>

      <h2>기술 스택</h2>
      <ul>
        <li>React + Vite, React Router</li>
        <li>Supabase (PostgreSQL) — 원격 데이터 CRUD</li>
        <li>Vercel 배포</li>
      </ul>

      <p className="note">※ 학습용 서비스로, 모든 데이터는 가상의 샘플입니다.</p>
    </section>
  );
}