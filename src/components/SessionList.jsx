import SessionCard from "./SessionCard";

// 여러 건의 기록을 카드 그리드로 표시. sessions 배열만 받으면 어디서든 재사용 가능
export default function SessionList({ sessions }) {
  return (
    <div className="card-grid">
      {/* map으로 기록마다 카드 1장. key는 고유한 id 사용 */}
      {sessions.map((s) => (
        <SessionCard key={s.id} session={s} />
      ))}
    </div>
  );
}
