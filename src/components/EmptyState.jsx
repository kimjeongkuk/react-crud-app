// 빈 상태: 불러오기는 성공했지만 보여줄 데이터가 0건일 때
export default function EmptyState({
  message = "아직 등록된 상담 기록이 없습니다.",
  children, // 필요하면 "첫 기록 작성하기" 같은 버튼을 안에 넣을 수 있음
}) {
  return (
    <div className="state">
      <p>📭 {message}</p>
      {children}
    </div>
  );
}