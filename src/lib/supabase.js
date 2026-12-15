import { createClient } from "@supabase/supabase-js";

// .env에 적은 값을 이름으로 불러옴 (이름이 .env와 정확히 같아야 함)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 값이 비어 있으면 원인을 바로 알 수 있도록 콘솔에 안내
if (!supabaseUrl || !supabaseKey) {
  console.error(".env의 VITE_SUPABASE_URL 또는 VITE_SUPABASE_PUBLISHABLE_KEY가 비어 있습니다.");
}

// 앱 전체에서 함께 쓰는 Supabase 접속 창구 (한 번만 만들어 재사용)
export const supabase = createClient(supabaseUrl, supabaseKey);