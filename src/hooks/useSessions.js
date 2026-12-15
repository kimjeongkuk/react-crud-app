import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// 커스텀 훅: 상담 기록 "목록"을 불러오는 로직을 화면에서 분리
export default function useSessions() {
  const [sessions, setSessions] = useState([]);  // 목록 데이터 (처음엔 빈 배열)
  const [loading, setLoading] = useState(true);  // 처음엔 불러오는 중
  const [error, setError] = useState(null);      // 실패 메시지

  // 불러오기 함수. useCallback: 렌더링될 때마다 함수를 새로 만들지 않고 재사용
  const fetchSessions = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .order("session_date", { ascending: false }); // 최근 상담이 위로
    if (error) setError(error.message);
    else setSessions(data);
    setLoading(false); // 성공이든 실패든 로딩 끝
  }, []);

  // 화면이 처음 나타날 때 한 번 불러옴
  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  // 화면에서 쓸 값들을 묶어서 돌려줌. refetch는 "다시 시도" 버튼용
  return { sessions, loading, error, refetch: fetchSessions };
}
