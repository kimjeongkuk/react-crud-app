import { useState } from "react";
import Input from "../components/Input";
import TextArea from "../components/TextArea";
import Select from "../components/Select";
import SessionCard from "../components/SessionCard";

// 분류 목록: 바뀌지 않는 값이라 state가 아닌 일반 상수로 둠
const CATEGORIES = ["납기", "원가", "수익성", "TOC", "기타"];

// 안내 화면 (+ 임시: 폼 컴포넌트 미리보기)
export default function AboutPage() {
  // state: 이 화면이 스스로 기억하는 값. set함수로 바꾸면 화면이 다시 그려짐
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [category, setCategory] = useState("납기");
  const [memo, setMemo] = useState("");

  return (
    <section>
      <h1>사용 안내</h1>
      <p>상담 기록을 등록·조회·수정·삭제할 수 있습니다.</p>

      <h2>폼 미리보기 (임시)</h2>
      {/* 입력 → onChange → setState → 다시 렌더링 → 아래 카드가 즉시 바뀜 */}
      <Input
        label="상담 주제" name="title" required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        // 비어 있으면 에러 메시지 표시 (검증 미리보기)
        error={title.trim() === "" ? "상담 주제를 입력해 주세요." : ""}
      />
      <Input
        label="회사명" name="client_name"
        value={clientName}
        onChange={(e) => setClientName(e.target.value)}
        placeholder="예: A전자 (샘플)"
      />
      <Select
        label="분류" name="category" options={CATEGORIES}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <TextArea
        label="메모" name="memo" rows={3}
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
      />
      <p>메모 글자 수: {memo.length}자</p>

      <h2>카드 미리보기</h2>
      {/* 같은 state를 SessionCard에 props로 내려줌 (하향 흐름) */}
      <SessionCard
        session={{ id: 1, title, client_name: clientName, category, session_date: "2026-12-15" }}
      />
    </section>
  );
}