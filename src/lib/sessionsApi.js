import { supabase } from "./supabase";

// Supabase에 쓰는(등록·수정·삭제) 함수를 한곳에 모음 → 화면 코드가 단순해짐
// 실패하면 throw로 에러를 던져, 화면의 try/catch에서 받아 처리

// 등록: 새 기록 1건 저장 → 저장된 기록(새 id 포함)을 돌려줌
export async function createSession(values) {
  const { data, error } = await supabase
    .from("sessions")
    .insert(values)
    .select()   // 저장된 행을 다시 받아옴 (새 id를 알기 위해)
    .single();
  if (error) throw error;
  return data;
}

// 수정: id가 같은 기록을 새 값으로 바꿈 (16시에 사용)
export async function updateSession(id, values) {
  const { data, error } = await supabase
    .from("sessions")
    .update(values)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// 삭제: id가 같은 기록을 지움 (16시에 사용)
export async function deleteSession(id) {
  const { error } = await supabase.from("sessions").delete().eq("id", id);
  if (error) throw error;
}