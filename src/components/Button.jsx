// 재사용 버튼: variant prop에 따라 색이 달라짐 (primary / secondary / danger)
export default function Button({
  children,              // 버튼 안 글자 (<Button>저장</Button>의 "저장")
  variant = "primary",   // 값을 안 주면 기본값 primary
  type = "button",       // 폼 제출용이면 "submit"으로 바꿔서 사용
  disabled = false,      // 제출 중에는 true → 중복 클릭 방지
  onClick,               // 클릭 시 실행할 함수 (부모가 넘겨줌)
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}