import type { MealPlanRequest } from './types';

export type FormAction =
  | { type: 'CHANGE'; field: keyof MealPlanRequest; value: string }
  | { type: 'RESET' };

export const initialForm: MealPlanRequest = {
  timeFrame: 'day',
  targetCalories: '2000',
  diet: '',
  exclude: '',
};

export function formReducer(state: MealPlanRequest, action: FormAction): MealPlanRequest {
  switch (action.type) {
    case 'CHANGE':
      return { ...state, [action.field]: action.value } as MealPlanRequest;
    case 'RESET':
      return initialForm;
    default:
      return state;
  }
}