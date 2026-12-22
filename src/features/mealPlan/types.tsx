export type TimeFrame = 'day' | 'week';

// 입력 폼 상태 (input 값은 문자열이라 targetCalories도 string으로 관리)
export interface MealPlanRequest {
  timeFrame: TimeFrame;
  targetCalories: string;
  diet: string;
  exclude: string;
}

export interface Meal {
  id: number;
  title: string;
  imageType: string;
  readyInMinutes: number;
  servings: number;
  sourceUrl: string;
}

export interface Nutrients {
  calories: number;
  carbohydrates: number;
  fat: number;
  protein: number;
}

// timeFrame=day 응답
export interface DayPlan {
  meals: Meal[];
  nutrients: Nutrients;
}

// timeFrame=week 응답 (요일별 DayPlan)
export interface WeekPlan {
  week: Record<string, DayPlan>;
}

export type MealPlanResponse = DayPlan | WeekPlan;

// localStorage에 저장할 형태
export interface SavedMealPlan {
  id: string;
  createdAt: string;
  request: MealPlanRequest;
  plan: MealPlanResponse;
  name?: string;
  memo?: string;
}

export type PlanChanges = Pick<SavedMealPlan, 'name' | 'memo'>;

// 응답이 일주일치인지 구분하는 타입 가드
export function isWeekPlan(plan: MealPlanResponse): plan is WeekPlan {
  return 'week' in plan;
}