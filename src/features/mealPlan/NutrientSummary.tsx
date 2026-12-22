import type { Nutrients } from './types';

interface Props {
  nutrients: Nutrients;
}

export default function NutrientSummary({ nutrients }: Props) {
  // 1g당 열량: 탄수화물·단백질 4kcal, 지방 9kcal
  const carbsKcal = nutrients.carbohydrates * 4;
  const proteinKcal = nutrients.protein * 4;
  const fatKcal = nutrients.fat * 9;
  const total = carbsKcal + proteinKcal + fatKcal || 1; // 0으로 나누기 방지

  const items = [
    { key: 'carbs', label: '탄수화물', grams: nutrients.carbohydrates, ratio: carbsKcal / total },
    { key: 'protein', label: '단백질', grams: nutrients.protein, ratio: proteinKcal / total },
    { key: 'fat', label: '지방', grams: nutrients.fat, ratio: fatKcal / total },
  ];

  return (
    <div className="nutrients">
      <div className="nutrients-cal">
        <span className="nutrients-cal-value">{Math.round(nutrients.calories)}</span>
        <span>kcal</span>
      </div>

      <div className="macro-bar">
        {items.map((item) => (
          <span
            key={item.key}
            className={`macro-${item.key}`}
            style={{ width: `${item.ratio * 100}%` }}
          />
        ))}
      </div>

      <ul className="macro-list">
        {items.map((item) => (
          <li key={item.key}>
            <span className={`dot macro-${item.key}`} />
            {item.label} <strong>{Math.round(item.grams)}g</strong>
            <span className="hint">{Math.round(item.ratio * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}