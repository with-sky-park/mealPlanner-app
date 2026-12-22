import type { ActivityLevel, BodyProfile, CalorieEstimate } from './types';

export const ACTIVITY_OPTIONS: {
  value: ActivityLevel;
  label: string;
  desc: string;
  factor: number;
}[] = [
  { value: 'sedentary', label: '거의 안 함', desc: '주로 앉아서 생활', factor: 1.2 },
  { value: 'light', label: '가벼운 활동', desc: '주 1~3회 운동', factor: 1.375 },
  { value: 'moderate', label: '보통', desc: '주 3~5회 운동', factor: 1.55 },
  { value: 'active', label: '활발함', desc: '주 6~7회 운동', factor: 1.725 },
  { value: 'veryActive', label: '매우 활발함', desc: '하루 2회 운동 또는 육체노동', factor: 1.9 },
];

export const GOAL_ADJUST = {
  diet: -500,
  bulk: 300,
};

export const initialProfile: BodyProfile = {
  gender: 'male',
  age: '',
  height: '',
  weight: '',
  activity: 'moderate',
};

// 식단 입력칸이 step=50이라, 그대로 옮겨 적을 수 있게 50 단위로 반올림
const roundTo50 = (n: number) => Math.round(n / 50) * 50;

// 입력이 비었거나 범위를 벗어나면 null
export function calculateCalories(p: BodyProfile): CalorieEstimate | null {
  const age = Number(p.age);
  const height = Number(p.height);
  const weight = Number(p.weight);

  if (!(age >= 15 && age <= 100)) return null;
  if (!(height >= 100 && height <= 250)) return null;
  if (!(weight >= 30 && weight <= 250)) return null;

  // Mifflin-St Jeor 공식
  const bmr = 10 * weight + 6.25 * height - 5 * age + (p.gender === 'male' ? 5 : -161);
  const factor = ACTIVITY_OPTIONS.find((o) => o.value === p.activity)?.factor ?? 1.2;
  const tdee = bmr * factor;

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    diet: roundTo50(Math.max(tdee + GOAL_ADJUST.diet, bmr)), // 기초대사량 아래로는 내려가지 않게
    maintain: roundTo50(tdee),
    bulk: roundTo50(tdee + GOAL_ADJUST.bulk),
  };
}