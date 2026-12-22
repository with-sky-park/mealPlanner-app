import { useEffect, useRef, useState } from 'react';
import {
  formatDate,
  getDayPlans,
  getMealImageUrl,
  getPlanTitle,
  getTotalCalories,
  MEAL_LABELS,
} from './planUtils';
import type { DayPlan, PlanChanges, SavedMealPlan } from './types';

interface Props {
  saved: SavedMealPlan;
  onUpdate: (id: string, changes: PlanChanges) => void;
  onDelete: (id: string) => void;
}

function MenuList({ dayPlan }: { dayPlan: DayPlan }) {
  return (
    <ul className="menu-list">
      {dayPlan.meals.map((meal, i) => (
        <li key={`${meal.id}-${i}`} className="menu-item">
          <img src={getMealImageUrl(meal, '90x90')} alt={meal.title} loading="lazy" />
          <span className="menu-label">{MEAL_LABELS[i] ?? `${i + 1}번째`}</span>
          <span className="menu-title">{meal.title}</span>
          <span className="menu-meta">⏱ {meal.readyInMinutes}분</span>
          <a className="menu-recipe" href={meal.sourceUrl} target="_blank" rel="noreferrer">
            레시피
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function PlanSummaryCard({ saved, onUpdate, onDelete }: Props) {
  const { request, plan, createdAt } = saved;
  const days = getDayPlans(plan);
  const isWeek = days.length > 1;
  const totalCalories = getTotalCalories(plan);
  const title = getPlanTitle(saved);

  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftMemo, setDraftMemo] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  // 수정 모드로 바뀌면 이름 입력칸에 포커스
  useEffect(() => {
    if (isEditing) nameRef.current?.focus();
  }, [isEditing]);

  const startEdit = () => {
    setDraftName(saved.name ?? '');
    setDraftMemo(saved.memo ?? '');
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onUpdate(saved.id, { name: draftName.trim(), memo: draftMemo.trim() });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`'${title}'을(를) 삭제할까요? 삭제하면 되돌릴 수 없어요.`)) {
      onDelete(saved.id);
    }
  };

  return (
    <article className="card plan-card">
      <div className="plan-card-header">
        <div className="plan-info">
          {isEditing ? (
            <form className="plan-edit" onSubmit={handleSave}>
              <label className="field">
                식단 이름
                <input
                  ref={nameRef}
                  type="text"
                  maxLength={30}
                  placeholder={isWeek ? '일주일 식단' : '하루 식단'}
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                />
              </label>
              <label className="field">
                메모
                <textarea
                  rows={3}
                  maxLength={200}
                  placeholder="예: 점심 메뉴는 조리 시간이 길어서 주말에 하기"
                  value={draftMemo}
                  onChange={(e) => setDraftMemo(e.target.value)}
                />
              </label>
              <div className="plan-actions">
                <button type="submit" className="btn btn-primary">
                  저장
                </button>
                <button type="button" className="btn" onClick={() => setIsEditing(false)}>
                  취소
                </button>
              </div>
            </form>
          ) : (
            <>
              <h2 className="plan-title">{title}</h2>
              <time className="plan-date">{formatDate(createdAt)}</time>
              <div className="chips">
                <span className="chip">{isWeek ? '일주일' : '하루'}</span>
                <span className="chip">목표 {request.targetCalories} kcal</span>
                {request.diet && <span className="chip">{request.diet}</span>}
                {request.exclude && <span className="chip chip-muted">제외: {request.exclude}</span>}
              </div>
              {saved.memo && <p className="plan-memo">{saved.memo}</p>}
            </>
          )}
        </div>

        <div className="plan-total">
          <span className="plan-total-value">{Math.round(totalCalories).toLocaleString()}</span>
          <span>kcal</span>
          {isWeek && (
            <span className="hint">하루 평균 {Math.round(totalCalories / days.length)} kcal</span>
          )}
        </div>
      </div>

      {isWeek ? (
        days.map(({ key, label, dayPlan }, i) => (
          <details key={key} className="plan-day" open={i === 0}>
            <summary>
              {label}요일 <span className="hint">{Math.round(dayPlan.nutrients.calories)} kcal</span>
            </summary>
            <MenuList dayPlan={dayPlan} />
          </details>
        ))
      ) : (
        <div className="plan-day">
          <MenuList dayPlan={days[0].dayPlan} />
        </div>
      )}

      {!isEditing && (
        <div className="plan-actions plan-actions-bottom">
          <button type="button" className="btn" onClick={startEdit}>
            ✏️ 수정
          </button>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            🗑 삭제
          </button>
        </div>
      )}
    </article>
  );
}