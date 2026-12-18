import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// 커스텀 훅: 주소의 id에 해당하는 상담 기록 "1건"을 불러옴
export default function useSessionDetail(id) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSession = useCallback(async () => {
    setLoading(true);
    setError(null);
        // id가 숫자가 아니면(예: /sessions/abcd) DB에 묻지 않고 "없음"으로 처리
    if (!/^\d+$/.test(id)) {
      setSession(null);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", id)      // id가 같은 행만
      .maybeSingle();    // 1건이면 객체, 없으면 null (에러 아님)
    if (error) setError(error.message);
    else setSession(data);
    setLoading(false);
  }, [id]);

  // [fetchSession] → id가 바뀌면 fetchSession도 바뀌므로 다시 불러옴
  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  return { session, loading, error, refetch: fetchSession };
}
