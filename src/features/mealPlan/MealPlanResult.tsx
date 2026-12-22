import { useState } from 'react';
import MealCard from './MealCard';
import NutrientSummary from './NutrientSummary';
import { isWeekPlan } from './types';
import type { DayPlan, SavedMealPlan } from './types';
import { DAY_LABELS, DAY_ORDER } from './planUtils';

interface Props {
  saved: SavedMealPlan;
}

export default function MealPlanResult({ saved }: Props) {
  const { request, plan, createdAt } = saved;

  // 일주일 식단이면 응답에 있는 요일만 순서대로
  const days = isWeekPlan(plan) ? DAY_ORDER.filter((d) => d in plan.week) : [];
  const [selectedDay, setSelectedDay] = useState(days[0] ?? '');

  const dayPlan: DayPlan | undefined = isWeekPlan(plan) ? plan.week[selectedDay] : plan;

  return (
    <section className="card">
      <div className="result-header">
        <h2 className="card-title">추천 식단</h2>
        <time className="hint">{new Date(createdAt).toLocaleString('ko-KR')}</time>
      </div>

      <div className="chips">
        <span className="chip">{request.timeFrame === 'day' ? '하루' : '일주일'}</span>
        <span className="chip">{request.targetCalories} kcal</span>
        {request.diet && <span className="chip">{request.diet}</span>}
        {request.exclude && <span className="chip chip-muted">제외: {request.exclude}</span>}
      </div>

      {days.length > 0 && (
        <div className="day-tabs" role="tablist">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={d === selectedDay}
              className={`day-tab ${d === selectedDay ? 'active' : ''}`}
              onClick={() => setSelectedDay(d)}
            >
              {DAY_LABELS[d]}
            </button>
          ))}
        </div>
      )}

      {dayPlan ? (
        <>
          <NutrientSummary nutrients={dayPlan.nutrients} />
          <div className="meal-grid">
            {dayPlan.meals.map((meal, i) => (
              <MealCard key={`${meal.id}-${i}`} meal={meal} index={i} />
            ))}
          </div>
        </>
      ) : (
        <p className="hint">식단 데이터를 표시할 수 없어요.</p>
      )}
    </section>
  );
}