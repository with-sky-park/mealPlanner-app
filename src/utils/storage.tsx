import type { BodyProfile } from '../features/calorie/types';
import type {
  MealPlanRequest,
  MealPlanResponse,
  SavedMealPlan,
} from '../features/mealPlan/types';

const STORAGE_KEY = 'mealPlans';
const PROFILE_KEY = 'bodyProfile';

/* ---------- 식단 ---------- */

export function loadMealPlans(): SavedMealPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedMealPlan[]) : [];
  } catch {
    return [];
  }
}

export function saveMealPlans(plans: SavedMealPlan[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

// 저장할 객체만 만든다 (실제 저장은 App의 useEffect가 담당)
export function createSavedPlan(request: MealPlanRequest, plan: MealPlanResponse): SavedMealPlan {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    request: { ...request },
    plan,
  };
}

/* ---------- 신체 정보 ---------- */

export function loadProfile(): BodyProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as BodyProfile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: BodyProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}