import { useEffect, useReducer, useRef, useState } from 'react';
import { formReducer, initialForm } from './formReducer';
import { generateMealPlan } from './spoonacularApi';
import { createSavedPlan } from '../../utils/storage';
import type { MealPlanRequest, SavedMealPlan } from './types';

const DIET_OPTIONS = [
  { value: '', label: '제한 없음' },
  { value: 'vegetarian', label: '채식 (Vegetarian)' },
  { value: 'vegan', label: '비건 (Vegan)' },
  { value: 'ketogenic', label: '키토 (Ketogenic)' },
  { value: 'paleo', label: '팔레오 (Paleo)' },
  { value: 'pescetarian', label: '페스코 (Pescetarian)' },
  { value: 'gluten free', label: '글루텐 프리' },
];

interface Props {
  onSaved: (plan: SavedMealPlan) => void;
}

export default function MealPlanForm({ onSaved }: Props) {
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const caloriesRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    caloriesRef.current?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    dispatch({
      type: 'CHANGE',
      field: e.target.name as keyof MealPlanRequest,
      value: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const calories = Number(form.targetCalories);
    if (!calories || calories <= 0) {
      setError('목표 칼로리를 올바르게 입력해 주세요.');
      caloriesRef.current?.focus();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const plan = await generateMealPlan(form, (done, total) => {
        setProgress(`${done}/${total}`);
      });
      const saved = createSavedPlan(form, plan);
      onSaved(saved);
      dispatch({ type: 'RESET' });
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했어요.');
    } finally {
      setLoading(false);
      setProgress(null);
      caloriesRef.current?.focus();
    }
  };

  return (
    <section className="card">
      <h2 className="card-title">식단 조건 입력</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <span>기간</span>
          <div className="segmented">
            <input
              id="tf-day"
              type="radio"
              name="timeFrame"
              value="day"
              checked={form.timeFrame === 'day'}
              onChange={handleChange}
            />
            <label htmlFor="tf-day">하루</label>
            <input
              id="tf-week"
              type="radio"
              name="timeFrame"
              value="week"
              checked={form.timeFrame === 'week'}
              onChange={handleChange}
            />
            <label htmlFor="tf-week">일주일</label>
          </div>
        </div>

        <label className="field">
          목표 칼로리 (kcal)
          <input
            ref={caloriesRef}
            type="number"
            name="targetCalories"
            min={500}
            step={50}
            value={form.targetCalories}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          식단 유형
          <select name="diet" value={form.diet} onChange={handleChange}>
            {DIET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          제외할 재료
          <input
            type="text"
            name="exclude"
            placeholder="예: shellfish, olives"
            value={form.exclude}
            onChange={handleChange}
          />
          <span className="hint">영어로, 쉼표로 구분해서 입력</span>
        </label>

                <button type="submit" className="submit-btn" disabled={loading}>
          {loading
            ? `식단 생성 중...${progress ? ` (${progress})` : ''}`
            : '식단 추천받기'}
        </button>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}