import Button from "./Button";

// 에러 상태: 요청 실패를 알리고, 원하면 다시 시도할 수 있게 함
export default function ErrorState({
  message = "데이터를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요.",
  onRetry, // 넘겨주면 "다시 시도" 버튼이 보이고, 안 넘기면 숨김
}) {
  return (
    <div className="state state-error" role="alert">
      <p>⚠️ {message}</p>
      {/* onRetry가 있을 때만 버튼을 그림 (조건부 렌더링) */}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}