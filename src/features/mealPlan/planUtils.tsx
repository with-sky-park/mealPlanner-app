import { isWeekPlan } from './types';
import type { DayPlan, Meal, MealPlanResponse, SavedMealPlan } from './types';

export const MEAL_LABELS = ['아침', '점심', '저녁'];

export const DAY_LABELS: Record<string, string> = {
  monday: '월',
  tuesday: '화',
  wednesday: '수',
  thursday: '목',
  friday: '금',
  saturday: '토',
  sunday: '일',
};
export const DAY_ORDER = Object.keys(DAY_LABELS);

export interface DayEntry {
  key: string;
  label: string; // 하루 식단이면 ''
  dayPlan: DayPlan;
}

// 하루/일주일 식단을 같은 형태(배열)로 바꿔서 다루기 쉽게 만든다
export function getDayPlans(plan: MealPlanResponse): DayEntry[] {
  if (isWeekPlan(plan)) {
    return DAY_ORDER.filter((d) => d in plan.week).map((d) => ({
      key: d,
      label: DAY_LABELS[d],
      dayPlan: plan.week[d],
    }));
  }
  return [{ key: 'day', label: '', dayPlan: plan }];
}

export function getMealImageUrl(meal: Meal, size = '312x231'): string {
  return `https://img.spoonacular.com/recipes/${meal.id}-${size}.${meal.imageType}`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// 식단 전체 칼로리 합계
export function getTotalCalories(plan: MealPlanResponse): number {
  return getDayPlans(plan).reduce((sum, d) => sum + d.dayPlan.nutrients.calories, 0);
}

// 하루 평균 칼로리 (하루/일주일 식단을 같은 기준으로 비교하기 위해)
export function getAverageCalories(plan: MealPlanResponse): number {
  const days = getDayPlans(plan);
  return days.length ? getTotalCalories(plan) / days.length : 0;
}

// 검색용: 식단에 들어 있는 모든 메뉴 이름
export function getAllMealTitles(plan: MealPlanResponse): string[] {
  return getDayPlans(plan).flatMap((d) => d.dayPlan.meals.map((m) => m.title));
}

// 이름이 없으면 기본 제목
export function getPlanTitle(saved: SavedMealPlan): string {
  if (saved.name) return saved.name;
  return saved.request.timeFrame === 'week' ? '일주일 식단' : '하루 식단';
}