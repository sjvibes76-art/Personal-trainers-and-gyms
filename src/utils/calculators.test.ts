import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMacros,
  calculateOneRepMax,
  calculateBodyFat,
  validateEmail,
  validatePhone,
  formatCurrencyUSD,
  filterClasses,
} from './calculators';

test('calculateMacros computes reasonable imperial fat loss targets', () => {
  const res = calculateMacros({
    unit: 'imperial',
    sex: 'male',
    age: 30,
    weight: 190,
    heightFeet: 5,
    heightInches: 10,
    activity: 'moderate',
    goal: 'lose',
  });
  assert.ok(res.bmr > 1700 && res.bmr < 1950);
  assert.ok(res.tdee > res.bmr);
  assert.equal(res.targetCalories, res.tdee - 450);
  assert.ok(res.proteinGrams > 150);
});

test('calculateMacros computes metric muscle gain targets', () => {
  const res = calculateMacros({
    unit: 'metric',
    sex: 'female',
    age: 26,
    weight: 62,
    heightCm: 168,
    activity: 'active',
    goal: 'gain',
  });
  assert.equal(res.targetCalories, res.tdee + 300);
  assert.ok(res.carbsGrams > res.fatGrams);
});

test('calculateOneRepMax handles single rep and multi-rep sets', () => {
  const single = calculateOneRepMax(225, 1);
  assert.equal(single.average, 225);
  assert.equal(single.percentages.length, 8);

  const multi = calculateOneRepMax(200, 5);
  assert.ok(multi.epley > 225 && multi.epley < 245);
  assert.ok(multi.brzycki > 215 && multi.brzycki < 240);
  assert.equal(multi.percentages[2].percent, 85);
});

test('calculateBodyFat returns null on invalid ratios and valid category otherwise', () => {
  assert.equal(
    calculateBodyFat({ unit: 'metric', sex: 'male', heightCm: 180, neckCm: 40, waistCm: 38 }),
    null
  );
  const male = calculateBodyFat({
    unit: 'metric',
    sex: 'male',
    heightCm: 180,
    neckCm: 39,
    waistCm: 84,
  });
  assert.ok(male && male.percentage > 10 && male.percentage < 22);
  assert.equal(male?.category, 'Fit');
});

test('validateEmail and validatePhone check real formats', () => {
  assert.equal(validateEmail('coach@voltathletics.com'), true);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail(''), false);
  assert.equal(validatePhone('(555) 123-4567'), true);
  assert.equal(validatePhone('15551234567'), true);
  assert.equal(validatePhone('12345'), false);
});

test('formatCurrencyUSD formats integer and decimal USD amounts', () => {
  assert.equal(formatCurrencyUSD(99), '$99');
  assert.equal(formatCurrencyUSD(129.5), '$129.50');
});

test('filterClasses narrows classes by type, coach, and time of day', () => {
  const sample = [
    { id: '1', title: 'HIIT', type: 'HIIT', coach: 'Maya', timeOfDay: 'Morning' as const, day: 'Mon', spotsLeft: 4 },
    { id: '2', title: 'Yoga', type: 'Yoga & Pilates', coach: 'Elena', timeOfDay: 'Evening' as const, day: 'Tue', spotsLeft: 6 },
    { id: '3', title: 'Strength', type: 'Strength', coach: 'Maya', timeOfDay: 'Morning' as const, day: 'Wed', spotsLeft: 2 },
  ];
  assert.equal(filterClasses(sample, { coach: 'Maya' }).length, 2);
  assert.equal(filterClasses(sample, { type: 'HIIT', coach: 'Maya' }).length, 1);
  assert.equal(filterClasses(sample, { timeOfDay: 'Evening', coach: 'Maya' }).length, 0);
});
