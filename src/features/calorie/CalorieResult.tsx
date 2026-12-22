import type { CalorieEstimate } from './types';

const GOALS = [
  { key: 'diet', label: '다이어트', desc: '하루 500kcal 줄이기', className: 'goal-diet' },
  { key: 'maintain', label: '체중 유지', desc: '지금 체중 유지', className: 'goal-maintain' },
  { key: 'bulk', label: '벌크업', desc: '하루 300kcal 늘리기', className: 'goal-bulk' },
] as const;

interface Props {
  estimate: CalorieEstimate | null;
}

export default function CalorieResult({ estimate }: Props) {
  if (!estimate) {
    return (
      <div className="calorie-empty">나이, 키, 몸무게를 입력하면 권장 칼로리가 계산돼요.</div>
    );
  }

  return (
    <div className="calorie-result">
      <div className="calorie-base">
        <div>
          <span className="hint">기초대사량 (BMR)</span>
          <strong>{estimate.bmr.toLocaleString()} kcal</strong>
        </div>
        <div>
          <span className="hint">하루 소모 열량 (TDEE)</span>
          <strong>{estimate.tdee.toLocaleString()} kcal</strong>
        </div>
      </div>

      <div className="goal-grid">
        {GOALS.map((goal) => (
          <div key={goal.key} className={`goal-card ${goal.className}`}>
            <span className="goal-label">{goal.label}</span>
            <span className="goal-value">
              {estimate[goal.key].toLocaleString()}
              <small> kcal</small>
            </span>
            <span className="goal-desc">{goal.desc}</span>
          </div>
        ))}
      </div>

      <p className="hint calorie-note">
        Mifflin-St Jeor 공식으로 계산한 추정치예요. 다이어트 칼로리는 기초대사량보다 낮아지지 않게
        했어요.
      </p>
    </div>
  );
}