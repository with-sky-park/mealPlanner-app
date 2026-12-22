import type { Meal } from './types';
import { getMealImageUrl, MEAL_LABELS } from './planUtils';


interface Props {
  meal: Meal;
  index: number;
}

export default function MealCard({ meal, index }: Props) {
  // 식단 응답에는 이미지 주소가 없어서 id와 imageType으로 직접 만든다
  const imageUrl = getMealImageUrl(meal);
    
  return (
    <article className="meal-card">
      <div className="meal-img-wrap">
        <img src={imageUrl} alt={meal.title} loading="lazy" />
        <span className="meal-badge">{MEAL_LABELS[index] ?? `${index + 1}번째`}</span>
      </div>
      <div className="meal-body">
        <h3 className="meal-title">{meal.title}</h3>
        <div className="meal-meta">
          <span>⏱ {meal.readyInMinutes}분</span>
          <span>🍽 {meal.servings}인분</span>
        </div>
        <a className="meal-link" href={meal.sourceUrl} target="_blank" rel="noreferrer">
          레시피 보기 →
        </a>
      </div>
    </article>
  );
}