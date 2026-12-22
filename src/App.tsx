import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import PlanListPage from './pages/PlanListPage';
import { loadMealPlans, saveMealPlans } from './utils/storage';
import type { PlanChanges, SavedMealPlan } from './features/mealPlan/types';

export default function App() {
  const [plans, setPlans] = useState<SavedMealPlan[]>(() => loadMealPlans());

  // plans가 바뀔 때마다 localStorage에 저장 (저장은 여기 한 곳에서만)
  useEffect(() => {
    saveMealPlans(plans);
  }, [plans]);

  // Create
  const handleSaved = (plan: SavedMealPlan) => {
    setPlans((prev) => [plan, ...prev]);
  };

  // Update
  const handleUpdate = (id: string, changes: PlanChanges) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  };

  // Delete
  const handleDelete = (id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage plans={plans} onSaved={handleSaved} />} />
        <Route
          path="/plans"
          element={<PlanListPage plans={plans} onUpdate={handleUpdate} onDelete={handleDelete} />}
        />
      </Routes>

      <footer className="footer">
        Powered by{' '}
        <a href="https://spoonacular.com/food-api" target="_blank" rel="noreferrer">
          spoonacular
        </a>
      </footer>
    </div>
  );
}