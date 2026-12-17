// 성공 알림: message가 있을 때만 초록 상자로 표시
export default function Notice({ message }) {
  if (!message) return null; // 보여 줄 메시지가 없으면 아무것도 그리지 않음
  return <p className="notice" role="status">✅ {message}</p>;
}