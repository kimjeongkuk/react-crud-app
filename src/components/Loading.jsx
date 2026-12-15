// 로딩 상태: 데이터를 기다리는 동안 모든 화면에서 같은 모양으로 표시
export default function Loading({ message = "불러오는 중입니다..." }) {
  return (
    <div className="state">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}