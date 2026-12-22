import { useEffect, useState } from 'react';
import CalorieResult from './CalorieResult';
import { ACTIVITY_OPTIONS, calculateCalories, initialProfile } from './calorieUtils';
import { loadProfile, saveProfile } from '../../utils/storage';
import type { BodyProfile } from './types';

export default function CalorieCalculator() {
  // 저장된 신체 정보가 있으면 불러와서 시작
  const [profile, setProfile] = useState<BodyProfile>(() => loadProfile() ?? initialProfile);

  // 신체 정보가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  // 계산 결과는 profile에서 바로 구할 수 있으니 state로 따로 두지 않음
  const estimate = calculateCalories(profile);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="card">
      <h2 className="card-title">하루 필요 열량 계산</h2>
      <p className="hint card-desc">
        신체 정보를 입력하면 목적별 권장 칼로리를 알려 드려요. 아래 식단 조건을 입력할 때 참고하세요.
      </p>

      <div className="form-grid">
        <div className="field">
          <span>성별</span>
          <div className="segmented">
            <input
              id="gender-male"
              type="radio"
              name="gender"
              value="male"
              checked={profile.gender === 'male'}
              onChange={handleChange}
            />
            <label htmlFor="gender-male">남성</label>
            <input
              id="gender-female"
              type="radio"
              name="gender"
              value="female"
              checked={profile.gender === 'female'}
              onChange={handleChange}
            />
            <label htmlFor="gender-female">여성</label>
          </div>
        </div>

        <label className="field">
          나이 (세)
          <input
            type="number"
            name="age"
            min={15}
            max={100}
            placeholder="예: 24"
            value={profile.age}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          키 (cm)
          <input
            type="number"
            name="height"
            min={100}
            max={250}
            placeholder="예: 175"
            value={profile.height}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          몸무게 (kg)
          <input
            type="number"
            name="weight"
            min={30}
            max={250}
            step={0.1}
            placeholder="예: 70"
            value={profile.weight}
            onChange={handleChange}
          />
        </label>

        <label className="field full">
          활동량
          <select name="activity" value={profile.activity} onChange={handleChange}>
            {ACTIVITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} – {opt.desc}
              </option>
            ))}
          </select>
        </label>
      </div>

      <CalorieResult estimate={estimate} />
    </section>
  );
}