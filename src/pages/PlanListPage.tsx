import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import PlanSummaryCard from '../features/mealPlan/PlanSummaryCard';
import { getAllMealTitles, getAverageCalories } from '../features/mealPlan/planUtils';
import type { PlanChanges, SavedMealPlan } from '../features/mealPlan/types';

type SortKey = 'latest' | 'oldest' | 'calHigh' | 'calLow';
type FrameFilter = 'all' | 'day' | 'week';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'latest', label: '최신순' },
  { value: 'oldest', label: '오래된순' },
  { value: 'calHigh', label: '칼로리 높은순' },
  { value: 'calLow', label: '칼로리 낮은순' },
];

const FRAME_OPTIONS: { value: FrameFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'day', label: '하루' },
  { value: 'week', label: '일주일' },
];

interface Props {
  plans: SavedMealPlan[];
  onUpdate: (id: string, changes: PlanChanges) => void;
  onDelete: (id: string) => void;
}

export default function PlanListPage({ plans, onUpdate, onDelete }: Props) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('latest');
  const [frame, setFrame] = useState<FrameFilter>('all');

  // 검색 → 필터 → 정렬 (입력값이나 plans가 바뀔 때만 다시 계산)
  const visiblePlans = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = plans.filter((p) => {
      if (frame !== 'all' && p.request.timeFrame !== frame) return false;
      if (!q) return true;
      const texts = [p.name ?? '', p.memo ?? '', ...getAllMealTitles(p.plan)];
      return texts.some((t) => t.toLowerCase().includes(q));
    });

    // filter가 새 배열을 만들어서, 정렬해도 원본 state(plans)는 바뀌지 않는다
    return filtered.sort((a, b) => {
      switch (sortKey) {
        case 'latest':
          return b.createdAt.localeCompare(a.createdAt);
        case 'oldest':
          return a.createdAt.localeCompare(b.createdAt);
        case 'calHigh':
          return getAverageCalories(b.plan) - getAverageCalories(a.plan);
        case 'calLow':
          return getAverageCalories(a.plan) - getAverageCalories(b.plan);
      }
    });
  }, [plans, query, sortKey, frame]);

  return (
    <>
      <header className="page-header">
        <button type="button" className="back-btn" onClick={() => navigate('/')}>
          ← 식단 추천으로
        </button>
        <h1>추천 식단 모아보기</h1>
      </header>

      <section className="card toolbar">
        <label className="field toolbar-search">
          검색
          <input
            type="search"
            placeholder="식단 이름, 메모, 메뉴 이름 (예: chicken)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <div className="field">
          <span>기간</span>
          <div className="segmented three">
            {FRAME_OPTIONS.map((opt) => (
              <span key={opt.value}>
                <input
                  id={`frame-${opt.value}`}
                  type="radio"
                  name="frame"
                  value={opt.value}
                  checked={frame === opt.value}
                  onChange={() => setFrame(opt.value)}
                />
                <label htmlFor={`frame-${opt.value}`}>{opt.label}</label>
              </span>
            ))}
          </div>
        </div>

        <label className="field">
          정렬
          <select value={sortKey} onChange={(e) => setSortKey(e.target.value as SortKey)}>
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <p className="hint result-count">
        {visiblePlans.length} / {plans.length}개
      </p>

      <main className="plan-list">
        {plans.length === 0 ? (
          <section className="card empty">
            <p>저장된 식단이 없어요.</p>
          </section>
        ) : visiblePlans.length === 0 ? (
          <section className="card empty">
            <p>조건에 맞는 식단이 없어요.</p>
            <p className="hint">검색어나 필터를 바꿔 보세요.</p>
          </section>
        ) : (
          visiblePlans.map((p) => (
            <PlanSummaryCard key={p.id} saved={p} onUpdate={onUpdate} onDelete={onDelete} />
          ))
        )}
      </main>
    </>
  );
}