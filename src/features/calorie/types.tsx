export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';

// input 값은 문자열이라 숫자 항목도 string으로 관리
export interface BodyProfile {
  gender: Gender;
  age: string;
  height: string;
  weight: string;
  activity: ActivityLevel;
}

export interface CalorieEstimate {
  bmr: number;
  tdee: number;
  diet: number;
  maintain: number;
  bulk: number;
}