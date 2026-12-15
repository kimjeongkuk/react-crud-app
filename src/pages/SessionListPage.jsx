import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// 임시 연결 테스트: Supabase에서 상담 기록을 불러와 개수를 표시
export default function SessionListPage() {
  const [count, setCount] = useState(null);  // 불러온 개수 (처음엔 아직 모름 = null)
  const [error, setError] = useState(null);  // 실패 시 에러 메시지

  // useEffect: 화면이 처음 나타난 직후 한 번 실행 ([] = 의존성 없음)
  useEffect(() => {
    supabase
      .from("sessions")   // sessions 표에서
      .select("*")        // 모든 열을 가져와라
      .then(({ data, error }) => {
        if (error) setError(error.message);  // 실패 → 에러 state 변경 → 다시 렌더링
        else setCount(data.length);          // 성공 → 개수 state 변경 → 다시 렌더링
      });
  }, []);

  return (
    <section>
      <h1>상담 기록 목록</h1>
      {error && <p style={{ color: "red" }}>연결 실패: {error}</p>}
      {count === null && !error && <p>불러오는 중...</p>}
      {count !== null && <p>✅ Supabase 연결 성공! 상담 기록 {count}건을 불러왔습니다.</p>}
    </section>
  );
}
