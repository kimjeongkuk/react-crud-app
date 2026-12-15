// 재사용 입력칸: 값(value)은 부모의 state가 관리 → controlled input
export default function Input({
  label,          // 입력칸 위 제목 (예: "회사명")
  name,           // 어떤 필드인지 구분 (예: "client_name")
  value,          // 부모 state의 현재 값
  onChange,       // 입력할 때마다 부모 state를 바꾸는 함수
  error,          // 검증 실패 메시지 (있을 때만 빨간 글씨로 표시)
  type = "text",  // "date"를 주면 날짜 선택칸이 됨
  placeholder = "",
  required = false,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "input input-error" : "input"}
      />
      {/* 에러가 있을 때만 입력칸 바로 아래에 표시 (미션: 필드 근처에 에러 표시) */}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}