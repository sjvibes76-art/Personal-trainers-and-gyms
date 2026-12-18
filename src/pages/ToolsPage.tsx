import { useMemo, useState } from 'react';
import { Bookmark, Printer } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SITE } from '../data/siteData';
import { useAppState } from '../context/AppContext';
import {
  calculateBodyFat,
  calculateMacros,
  calculateOneRepMax,
  inchesToCm,
  type ActivityLevel,
  type FitnessGoal,
  type Sex,
  type UnitSystem,
} from '../utils/calculators';

const BEGINNER_DAYS = [
  {
    id: 'beg-day-a',
    day: 'Day A — Full Body Strength (Mon)',
    exercises: [
      'Goblet Squat · 3 × 8–10 reps',
      'Dumbbell Bench Press · 3 × 8–10 reps',
      'Chest-Supported Row · 3 × 10–12 reps',
      'Plank Hold · 3 × 30–45 sec',
    ],
  },
  {
    id: 'beg-day-b',
    day: 'Day B — Hinge & Upper Pull (Wed)',
    exercises: [
      'Trap-Bar or DB Romanian Deadlift · 3 × 8–10 reps',
      'Overhead Dumbbell Press · 3 × 8–10 reps',
      'Lat Pulldown or Assisted Pull-Up · 3 × 10 reps',
      'Farmer Carry · 3 × 30 yards',
    ],
  },
  {
    id: 'beg-day-c',
    day: 'Day C — Power & Core (Fri)',
    exercises: [
      'Step-Ups or Reverse Lunge · 3 × 8 / leg',
      'Incline Push-Up · 3 × 8–12 reps',
      'Single-Arm Cable Row · 3 × 10 / side',
      'Dead Bug · 3 × 8 / side',
    ],
  },
];

export function ToolsPage() {
  const { favoriteWorkouts, toggleFavoriteWorkout } = useAppState();
  const [unit, setUnit] = useState<UnitSystem>('imperial');

  // Macro calculator state
  const [sex, setSex] = useState<Sex>('male');
  const [age, setAge] = useState(32);
  const [weight, setWeight] = useState(180);
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(10);
  const [heightCm, setHeightCm] = useState(178);
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<FitnessGoal>('lose');

  // 1RM state
  const [liftWeight, setLiftWeight] = useState(185);
  const [liftReps, setLiftReps] = useState(5);

  // Body fat state (US Navy)
  const [neck, setNeck] = useState(15.5);
  const [waist, setWaist] = useState(33.5);
  const [hip, setHip] = useState(38);

  const macros = useMemo(
    () =>
      calculateMacros({
        unit,
        sex,
        age,
        weight,
        heightFeet,
        heightInches,
        heightCm,
        activity,
        goal,
      }),
    [unit, sex, age, weight, heightFeet, heightInches, heightCm, activity, goal]
  );

  const oneRepMax = useMemo(
    () => calculateOneRepMax(liftWeight, liftReps),
    [liftWeight, liftReps]
  );

  const bodyFat = useMemo(() => {
    const hCm = unit === 'imperial' ? inchesToCm(heightFeet * 12 + heightInches) : heightCm;
    const nCm = unit === 'imperial' ? inchesToCm(neck) : neck;
    const wCm = unit === 'imperial' ? inchesToCm(waist) : waist;
    const hpCm = unit === 'imperial' ? inchesToCm(hip) : hip;
    return calculateBodyFat({ unit, sex, heightCm: hCm, neckCm: nCm, waistCm: wCm, hipCm: hpCm });
  }, [unit, sex, heightFeet, heightInches, heightCm, neck, waist, hip]);

  const switchUnit = (next: UnitSystem) => {
    if (next === unit) return;
    if (next === 'metric') {
      setWeight(Math.round(weight * 0.45359237));
      setLiftWeight(Math.round(liftWeight * 0.45359237));
      setHeightCm(Math.round((heightFeet * 12 + heightInches) * 2.54));
      setNeck(Math.round(neck * 2.54 * 10) / 10);
      setWaist(Math.round(waist * 2.54 * 10) / 10);
      setHip(Math.round(hip * 2.54 * 10) / 10);
    } else {
      setWeight(Math.round(weight / 0.45359237));
      setLiftWeight(Math.round(liftWeight / 0.45359237));
      const totalIn = Math.round(heightCm / 2.54);
      setHeightFeet(Math.floor(totalIn / 12));
      setHeightInches(totalIn % 12);
      setNeck(Math.round((neck / 2.54) * 10) / 10);
      setWaist(Math.round((waist / 2.54) * 10) / 10);
      setHip(Math.round((hip / 2.54) * 10) / 10);
    }
    setUnit(next);
  };

  const wUnit = unit === 'imperial' ? 'lb' : 'kg';
  const lenUnit = unit === 'imperial' ? 'in' : 'cm';

  return (
    <>
      <PageHero
        eyebrow="Interactive Fitness Tools"
        title="Calculators & Beginner Plan"
        subtitle="Estimate daily calories and macros, gauge your one-rep max, check U.S. Navy body composition ranges, and print our 3-day starter program."
        crumbs={[{ label: 'Tools' }]}
      >
        <div
          role="group"
          aria-label="Measurement unit system"
          className="inline-flex items-center p-1 rounded-full bg-[#17171F] border border-white/15 gap-1 no-print"
        >
          <button
            type="button"
            onClick={() => switchUnit('imperial')}
            className={`h-9 px-4 rounded-full text-xs font-semibold ${
              unit === 'imperial' ? 'bg-[#7C3AED] text-white' : 'text-[#D6DAE6] hover:text-white'
            }`}
          >
            US (lb / ft-in)
          </button>
          <button
            type="button"
            onClick={() => switchUnit('metric')}
            className={`h-9 px-4 rounded-full text-xs font-semibold ${
              unit === 'metric' ? 'bg-[#7C3AED] text-white' : 'text-[#D6DAE6] hover:text-white'
            }`}
          >
            Metric (kg / cm)
          </button>
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] px-5 py-3.5 text-xs text-[#1B1B24]">
            <strong>Notice:</strong> {SITE.disclaimers.calculatorEstimate}
          </div>

          {/* 1. Calorie & Macro Calculator */}
          <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                Calorie &amp; Macro Calculator
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="m-sex" className="block text-xs font-medium text-[#6B6F80] mb-1">Sex</label>
                  <select id="m-sex" value={sex} onChange={(e) => setSex(e.target.value as Sex)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="m-age" className="block text-xs font-medium text-[#6B6F80] mb-1">Age</label>
                  <input id="m-age" type="number" min={18} max={90} value={age} onChange={(e) => setAge(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>
                <div>
                  <label htmlFor="m-weight" className="block text-xs font-medium text-[#6B6F80] mb-1">Weight ({wUnit})</label>
                  <input id="m-weight" type="number" min={40} max={600} value={weight} onChange={(e) => setWeight(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>

                {unit === 'imperial' ? (
                  <>
                    <div>
                      <label htmlFor="m-ft" className="block text-xs font-medium text-[#6B6F80] mb-1">Height (ft)</label>
                      <input id="m-ft" type="number" min={4} max={7} value={heightFeet} onChange={(e) => setHeightFeet(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                    </div>
                    <div>
                      <label htmlFor="m-in" className="block text-xs font-medium text-[#6B6F80] mb-1">Height (in)</label>
                      <input id="m-in" type="number" min={0} max={11} value={heightInches} onChange={(e) => setHeightInches(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                    </div>
                  </>
                ) : (
                  <div>
                    <label htmlFor="m-cm" className="block text-xs font-medium text-[#6B6F80] mb-1">Height (cm)</label>
                    <input id="m-cm" type="number" min={120} max={230} value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                  </div>
                )}

                <div>
                  <label htmlFor="m-goal" className="block text-xs font-medium text-[#6B6F80] mb-1">Goal</label>
                  <select id="m-goal" value={goal} onChange={(e) => setGoal(e.target.value as FitnessGoal)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm">
                    <option value="lose">Lose Fat</option>
                    <option value="maintain">Maintain</option>
                    <option value="gain">Build Muscle</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="m-act" className="block text-xs font-medium text-[#6B6F80] mb-1">Weekly Activity Level</label>
                <select id="m-act" value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm">
                  <option value="sedentary">Sedentary (desk job, little exercise)</option>
                  <option value="light">Light (1–2 workouts / week)</option>
                  <option value="moderate">Moderate (3–4 workouts / week)</option>
                  <option value="active">Active (5–6 workouts / week)</option>
                  <option value="athlete">Very Active (daily intense training)</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[12px] bg-[#0B0B10] text-white p-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase text-[#E4DAFB]">Estimated Daily Target</p>
              <p className="font-display text-6xl font-extrabold mt-1 tabular-nums">
                {macros.targetCalories.toLocaleString('en-US')}
                <span className="text-lg font-sans font-normal text-[#D6DAE6] ml-1.5">kcal</span>
              </p>
              <p className="text-xs text-[#D6DAE6]/80 mt-1 tabular-nums">
                BMR: {macros.bmr.toLocaleString('en-US')} · TDEE: {macros.tdee.toLocaleString('en-US')} kcal
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 pt-5 border-t border-white/10 text-center">
                <div>
                  <p className="font-display text-3xl font-extrabold text-[#E4DAFB] tabular-nums">{macros.proteinGrams}g</p>
                  <p className="text-xs text-[#D6DAE6]">Protein</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums">{macros.carbsGrams}g</p>
                  <p className="text-xs text-[#D6DAE6]">Carbs</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums">{macros.fatGrams}g</p>
                  <p className="text-xs text-[#D6DAE6]">Fats</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 1RM & 3. Body Fat */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-4">
                One-Rep Max (1RM) Estimator
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label htmlFor="rm-w" className="block text-xs font-medium text-[#6B6F80] mb-1">Weight Lifted ({wUnit})</label>
                  <input id="rm-w" type="number" min={1} max={1500} value={liftWeight} onChange={(e) => setLiftWeight(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>
                <div>
                  <label htmlFor="rm-r" className="block text-xs font-medium text-[#6B6F80] mb-1">Reps Completed (1–15)</label>
                  <input id="rm-r" type="number" min={1} max={15} value={liftReps} onChange={(e) => setLiftReps(Number(e.target.value) || 1)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>
              </div>
              <div className="rounded-[10px] bg-[#ECEEF5] p-4 flex items-baseline justify-between mb-4">
                <span className="text-xs font-semibold uppercase text-[#6B6F80]">Estimated 1RM</span>
                <span className="font-display text-4xl font-extrabold text-[#7C3AED] tabular-nums">
                  {oneRepMax.average} {wUnit}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {oneRepMax.percentages.map((row) => (
                  <div key={row.percent} className="rounded-[8px] border border-[#ECEEF5] px-3 py-2 text-center">
                    <p className="font-semibold text-[#6B6F80] tabular-nums">{row.percent}%</p>
                    <p className="font-bold text-[#0B0B10] tabular-nums">{row.load} {wUnit}</p>
                    <p className="text-[10px] text-[#6B6F80]">{row.repsHint}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-4">
                Body Fat Estimator (U.S. Navy)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
                <div>
                  <label htmlFor="bf-neck" className="block text-xs font-medium text-[#6B6F80] mb-1">Neck ({lenUnit})</label>
                  <input id="bf-neck" type="number" step="0.5" value={neck} onChange={(e) => setNeck(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>
                <div>
                  <label htmlFor="bf-waist" className="block text-xs font-medium text-[#6B6F80] mb-1">Waist ({lenUnit})</label>
                  <input id="bf-waist" type="number" step="0.5" value={waist} onChange={(e) => setWaist(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                </div>
                {sex === 'female' && (
                  <div>
                    <label htmlFor="bf-hip" className="block text-xs font-medium text-[#6B6F80] mb-1">Hip ({lenUnit})</label>
                    <input id="bf-hip" type="number" step="0.5" value={hip} onChange={(e) => setHip(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] text-sm tabular-nums" />
                  </div>
                )}
              </div>
              <div className="rounded-[10px] bg-[#ECEEF5] p-6 text-center">
                {bodyFat ? (
                  <>
                    <p className="text-xs font-semibold uppercase text-[#6B6F80]">Estimated Body Fat</p>
                    <p className="font-display text-5xl font-extrabold text-[#0B0B10] mt-1 tabular-nums">
                      {bodyFat.percentage}%
                    </p>
                    <p className="text-sm font-semibold text-[#7C3AED] mt-1">{bodyFat.category}</p>
                  </>
                ) : (
                  <p className="text-sm text-[#6B6F80]">Enter valid circumference measurements (waist must exceed neck).</p>
                )}
              </div>
              <p className="mt-3 text-xs text-[#6B6F80] leading-relaxed">
                Uses sex and height from the calculator above. Tape measurements are estimates only and can vary by ±3–4%.
              </p>
            </div>
          </div>

          {/* 4. Printable Beginner Workout Plan */}
          <div id="beginner-plan" className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#0B0B10]">
                  3-Day Beginner Strength Plan
                </h2>
                <p className="text-sm text-[#6B6F80]">Save your favorite sessions or print this starter plan for your gym bag.</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print h-10 px-5 rounded-full bg-[#0B0B10] hover:bg-[#17171F] text-white text-xs font-semibold inline-flex items-center gap-2 shrink-0"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Plan
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BEGINNER_DAYS.map((day) => {
                const saved = favoriteWorkouts.includes(day.id);
                return (
                  <div key={day.id} className="rounded-[12px] bg-[#F7F8FC] border border-[#D6DAE6] p-5 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-display text-xl font-bold uppercase text-[#0B0B10]">{day.day}</h3>
                      <button
                        type="button"
                        aria-label={saved ? `Remove ${day.day} from favorites` : `Save ${day.day} to favorites`}
                        onClick={() => toggleFavoriteWorkout(day.id)}
                        className={`no-print p-1.5 rounded-full transition-colors ${
                          saved ? 'text-[#7C3AED] bg-[#E4DAFB]' : 'text-[#6B6F80] hover:bg-[#ECEEF5]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#7C3AED]' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                    <ul className="space-y-2 text-sm text-[#1B1B24] flex-1">
                      {day.exercises.map((ex) => (
                        <li key={ex} className="pb-2 border-b border-[#ECEEF5] last:border-0">{ex}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
