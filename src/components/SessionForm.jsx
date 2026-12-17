import { useState } from "react";
import Input from "./Input";
import TextArea from "./TextArea";
import Select from "./Select";
import Button from "./Button";
import ErrorState from "./ErrorState";

const CATEGORIES = ["납기", "원가", "수익성", "TOC", "기타"];

// 필수값 검사: 비어 있는 칸마다 에러 메시지를 담아 돌려줌
function validate(values) {
  const errors = {};
  if (!values.client_name.trim()) errors.client_name = "회사명을 입력해 주세요.";
  if (!values.title.trim()) errors.title = "상담 주제를 입력해 주세요.";
  if (!values.session_date) errors.session_date = "상담 날짜를 선택해 주세요.";
  if (!values.content.trim()) errors.content = "상담 내용을 입력해 주세요.";
  return errors;
}

// 재사용 폼: 등록·수정 화면이 함께 사용
export default function SessionForm({ initialValues, onSubmit, submitLabel = "저장" }) {
  const [values, setValues] = useState(initialValues);   // 입력값 전체 (controlled input)
  const [errors, setErrors] = useState({});               // 칸별 검증 에러
  const [submitting, setSubmitting] = useState(false);    // 저장 중 여부
  const [submitError, setSubmitError] = useState("");     // 서버 요청 실패 메시지

  // 모든 입력칸이 공유하는 변경 함수: name으로 어느 칸인지 구분
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));     // 바뀐 칸만 새 값으로
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" })); // 입력하면 그 칸 에러 지움
  }

  async function handleSubmit(e) {
    e.preventDefault();               // 브라우저 기본 동작(페이지 새로고침) 막기
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // 에러가 하나라도 있으면 제출 중단

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit(values);          // 실제 저장은 부모가 넘겨준 함수가 담당
    } catch (err) {
      setSubmitError(err.message || "알 수 없는 오류");  // 실패 → 화면에 표시
    } finally {
      setSubmitting(false);            // 성공이든 실패든 저장 중 해제
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {submitError && <ErrorState message={`저장에 실패했습니다. (${submitError})`} />}

      <Input label="회사명" name="client_name" required placeholder="예: 샘플전자(가상)"
        value={values.client_name} onChange={handleChange} error={errors.client_name} />
      <Input label="상담 주제" name="title" required
        value={values.title} onChange={handleChange} error={errors.title} />
      <Input label="상담 날짜" name="session_date" type="date" required
        value={values.session_date} onChange={handleChange} error={errors.session_date} />
      <Select label="분류" name="category" options={CATEGORIES}
        value={values.category} onChange={handleChange} />
      <TextArea label="상담 내용" name="content" rows={5} required
        value={values.content} onChange={handleChange} error={errors.content} />
      <TextArea label="다음 할 일" name="next_action" rows={3}
        value={values.next_action} onChange={handleChange} />

      {/* 저장 중에는 버튼 비활성화 + 문구 변경 → 중복 제출 방지 */}
      <Button type="submit" disabled={submitting}>
        {submitting ? "저장 중..." : submitLabel}
      </Button>
    </form>
  );
}