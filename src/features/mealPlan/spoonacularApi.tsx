import { DAY_ORDER } from './planUtils';
import type { DayPlan, MealPlanRequest, MealPlanResponse } from './types';

const BASE_URL = 'https://api.spoonacular.com';
const API_KEY = import.meta.env.VITE_SPOONACULAR_KEY;
const REQUEST_INTERVAL = 1100; // 무료 플랜은 초당 1회 제한 → 1.1초 간격

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 하루치 식단 1번 요청
async function fetchDayPlan(req: MealPlanRequest, calories: number): Promise<DayPlan> {
  const params = new URLSearchParams({
    apiKey: API_KEY,
    timeFrame: 'day',
    targetCalories: String(calories),
  });
  if (req.diet) params.append('diet', req.diet);
  if (req.exclude.trim()) params.append('exclude', req.exclude.trim());

  const res = await fetch(`${BASE_URL}/mealplanner/generate?${params}`, {
    cache: 'no-store', // 브라우저 캐시를 쓰지 않고 매번 실제로 요청
  });

  if (res.status === 402) {
    throw new Error('오늘 사용할 수 있는 포인트를 모두 사용했어요. (UTC 자정에 초기화)');
  }
  if (res.status === 429) {
    throw new Error('요청이 너무 빨라요. 잠시 후 다시 시도해 주세요.');
  }
  if (!res.ok) {
    throw new Error(`API 오류: ${res.status}`);
  }
  return res.json();
}

// week 요청은 API가 7일 모두 같은 식단을 돌려줘서,
// 하루 식단을 7번 요청해 요일별로 합친다
export async function generateMealPlan(
  req: MealPlanRequest,
  onProgress?: (done: number, total: number) => void
): Promise<MealPlanResponse> {
  const base = Number(req.targetCalories);

  if (req.timeFrame === 'day') {
    return fetchDayPlan(req, base);
  }

  const week: Record<string, DayPlan> = {};
  for (let i = 0; i < DAY_ORDER.length; i++) {
    if (i > 0) await sleep(REQUEST_INTERVAL);
    // 같은 입력엔 같은 식단이 오므로 요일마다 -30 ~ +30kcal 차이를 둔다
    const calories = base + (i - 3) * 10;
    week[DAY_ORDER[i]] = await fetchDayPlan(req, calories);
    onProgress?.(i + 1, DAY_ORDER.length);
  }
  return { week };
}