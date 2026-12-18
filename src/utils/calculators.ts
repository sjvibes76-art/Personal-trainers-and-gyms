export type UnitSystem = 'imperial' | 'metric';
export type Sex = 'male' | 'female';
export type FitnessGoal = 'lose' | 'maintain' | 'gain';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';

export interface MacroInput {
  unit: UnitSystem;
  sex: Sex;
  age: number;
  weight: number; // lbs if imperial, kg if metric
  heightCm?: number;
  heightFeet?: number;
  heightInches?: number;
  activity: ActivityLevel;
  goal: FitnessGoal;
}

export interface MacroResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export interface OneRepMaxResult {
  epley: number;
  brzycki: number;
  average: number;
  percentages: Array<{ percent: number; load: number; repsHint: string }>;
}

export interface BodyFatInput {
  unit: UnitSystem;
  sex: Sex;
  heightCm: number;
  neckCm: number;
  waistCm: number;
  hipCm?: number;
}

export interface BodyFatResult {
  percentage: number;
  category: string;
}

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

export function lbsToKg(lbs: number): number {
  return lbs * 0.45359237;
}

export function kgToLbs(kg: number): number {
  return kg / 0.45359237;
}

export function feetInchesToCm(feet: number, inches: number): number {
  return (feet * 12 + inches) * 2.54;
}

export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

export function calculateMacros(input: MacroInput): MacroResult {
  const weightKg = input.unit === 'imperial' ? lbsToKg(input.weight) : input.weight;
  const heightCm =
    input.unit === 'imperial'
      ? feetInchesToCm(input.heightFeet ?? 5, input.heightInches ?? 8)
      : input.heightCm ?? 173;

  const base = 10 * weightKg + 6.25 * heightCm - 5 * input.age;
  const bmr = Math.round(input.sex === 'male' ? base + 5 : base - 161);
  const tdee = Math.round(bmr * ACTIVITY_MULTIPLIERS[input.activity]);

  let targetCalories = tdee;
  if (input.goal === 'lose') {
    targetCalories = Math.max(1200, tdee - 450);
  } else if (input.goal === 'gain') {
    targetCalories = tdee + 300;
  }

  // Balanced high-protein strength split
  const proteinRatio = input.goal === 'lose' ? 0.35 : input.goal === 'gain' ? 0.3 : 0.3;
  const fatRatio = 0.25;
  const carbRatio = 1 - proteinRatio - fatRatio;

  const proteinGrams = Math.round((targetCalories * proteinRatio) / 4);
  const fatGrams = Math.round((targetCalories * fatRatio) / 9);
  const carbsGrams = Math.round((targetCalories * carbRatio) / 4);

  return { bmr, tdee, targetCalories, proteinGrams, carbsGrams, fatGrams };
}

export function calculateOneRepMax(weight: number, reps: number): OneRepMaxResult {
  const safeWeight = Math.max(0, weight);
  const safeReps = Math.min(20, Math.max(1, Math.round(reps)));

  if (safeReps === 1) {
    const rounded = Math.round(safeWeight);
    return buildRepMaxTable(rounded, rounded, rounded);
  }

  const epley = Math.round(safeWeight * (1 + safeReps / 30));
  const brzycki = Math.round((safeWeight * 36) / (37 - Math.min(safeReps, 15)));
  const average = Math.round((epley + brzycki) / 2);

  return buildRepMaxTable(epley, brzycki, average);
}

function buildRepMaxTable(epley: number, brzycki: number, average: number): OneRepMaxResult {
  const rows = [
    { percent: 95, repsHint: '2 reps' },
    { percent: 90, repsHint: '3–4 reps' },
    { percent: 85, repsHint: '5–6 reps' },
    { percent: 80, repsHint: '7–8 reps' },
    { percent: 75, repsHint: '9–10 reps' },
    { percent: 70, repsHint: '11–12 reps' },
    { percent: 60, repsHint: '15+ reps' },
    { percent: 50, repsHint: 'Warm-up' },
  ];
  return {
    epley,
    brzycki,
    average,
    percentages: rows.map((row) => ({
      percent: row.percent,
      load: Math.round((average * row.percent) / 100),
      repsHint: row.repsHint,
    })),
  };
}

export function calculateBodyFat(input: BodyFatInput): BodyFatResult | null {
  const { sex, heightCm, neckCm, waistCm, hipCm = 0 } = input;
  if (heightCm <= 0 || neckCm <= 0 || waistCm <= 0) return null;

  let pct = 0;
  if (sex === 'male') {
    const diff = waistCm - neckCm;
    if (diff <= 0) return null;
    pct = 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm)) - 450;
  } else {
    const sum = waistCm + hipCm - neckCm;
    if (sum <= 0 || hipCm <= 0) return null;
    pct = 495 / (1.29579 - 0.35004 * Math.log10(sum) + 0.221 * Math.log10(heightCm)) - 450;
  }

  const clamped = Math.round(Math.max(3, Math.min(55, pct)) * 10) / 10;
  return { percentage: clamped, category: getBodyFatCategory(sex, clamped) };
}

function getBodyFatCategory(sex: Sex, pct: number): string {
  if (sex === 'male') {
    if (pct < 6) return 'Essential range';
    if (pct < 14) return 'Athletic';
    if (pct < 18) return 'Fit';
    if (pct < 25) return 'Average';
    return 'Above average';
  }
  if (pct < 14) return 'Essential range';
  if (pct < 21) return 'Athletic';
  if (pct < 25) return 'Fit';
  if (pct < 32) return 'Average';
  return 'Above average';
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export function formatCurrencyUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export interface SchedulableClass {
  id: string;
  title: string;
  type: string;
  coach: string;
  timeOfDay: 'Morning' | 'Midday' | 'Evening';
  day: string;
  spotsLeft: number;
}

export function filterClasses<T extends SchedulableClass>(
  classes: T[],
  filters: { type?: string; coach?: string; timeOfDay?: string; day?: string }
): T[] {
  return classes.filter((item) => {
    if (filters.type && filters.type !== 'All' && item.type !== filters.type) return false;
    if (filters.coach && filters.coach !== 'All' && item.coach !== filters.coach) return false;
    if (filters.timeOfDay && filters.timeOfDay !== 'All' && item.timeOfDay !== filters.timeOfDay) {
      return false;
    }
    if (filters.day && filters.day !== 'All' && item.day !== filters.day) return false;
    return true;
  });
}
