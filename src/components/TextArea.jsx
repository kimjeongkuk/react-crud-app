// 재사용 여러 줄 입력칸: Input과 같은 방식, rows로 높이 조절
export default function TextArea({
  label, name, value, onChange, error,
  rows = 4, placeholder = "", required = false,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label} {required && <span className="required">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "input input-error" : "input"}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}