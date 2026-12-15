// 재사용 선택 상자: options 배열을 받아 <option>을 반복해서 그림
export default function Select({ label, name, value, onChange, options = [] }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={onChange} className="input">
        {/* map: 배열의 항목마다 <option>을 하나씩 만듦. key는 React가 항목을 구분하는 이름표 */}
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}