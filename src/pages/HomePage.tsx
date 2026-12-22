import { useNavigate } from 'react-router';
import MealPlanForm from '../features/mealPlan/MealPlanForm';
import MealPlanResult from '../features/mealPlan/MealPlanResult';
import type { SavedMealPlan } from '../features/mealPlan/types';
import CalorieCalculator from '../features/calorie/CalorieCalculator';

interface Props {
  plans: SavedMealPlan[];
  onSaved: (plan: SavedMealPlan) => void;
}

export default function HomePage({ plans, onSaved }: Props) {
  const navigate = useNavigate();
  const latest = plans[0];

  return (
    <>
        <header className="hero">
            <h1>목적별 식단 추천</h1>
            <p>목표 칼로리와 식단 유형을 입력하면 맞춤 식단을 추천해 드려요.</p>
            <span className="hero-stat">저장된 식단 {plans.length}개</span>
        </header>

        <main className="main">
        <CalorieCalculator />
        <MealPlanForm onSaved={onSaved} />

        {latest ? (
          <MealPlanResult key={latest.id} saved={latest} />
        ) : (
          <section className="card empty">
            <p>아직 추천받은 식단이 없어요.</p>
            <p className="hint">위에서 조건을 입력하고 식단을 추천받아 보세요.</p>
          </section>
        )}

        <button
          type="button"
          className="secondary-btn"
          onClick={() => navigate('/plans')}
          disabled={plans.length === 0}
        >
          추천 식단 모두 보기 ({plans.length})
        </button>
      </main>
    </>
  );
}