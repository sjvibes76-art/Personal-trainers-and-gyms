import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IMAGES, MEAL_IDEAS, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';
import { validateEmail } from '../utils/calculators';

export function NutritionPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Sustainable Fat Loss');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!validateEmail(email)) return setError('Please enter a valid email.');
    setError('');
    setDone(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Nutrition & Wellness"
        title="Fuel Your Training Simply"
        subtitle="Practical high-protein meal ideas, hydration basics, and recovery routines that support your lifts without rigid crash diets."
        crumbs={[{ label: 'Nutrition & Wellness' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-16">
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-5 text-xs text-[#1B1B24]">
            <strong>Educational Notice:</strong> {SITE.disclaimers.nutritionMedical}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-[12px] overflow-hidden border border-[#D6DAE6] bg-[#17171F]">
              <SafeImage src={IMAGES.nutritionPrep} alt="Balanced salmon quinoa avocado meal prep bowls" className="w-full h-full min-h-[280px]" />
            </div>
            <div className="lg:col-span-6 rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9 flex flex-col justify-center space-y-4">
              <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#0B0B10]">
                Habit-First Nutrition Coaching
              </h2>
              <p className="text-sm text-[#6B6F80] leading-relaxed">
                We focus on repeatable wins: anchoring every meal around protein, eating colorful whole foods 80% of the time, staying hydrated in the Texas heat, and protecting 7–8 hours of quality sleep.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2 text-sm">
                <div className="rounded-[10px] bg-[#ECEEF5] p-4">
                  <p className="font-display text-2xl font-extrabold text-[#7C3AED]">7–8 hrs</p>
                  <p className="text-xs text-[#6B6F80]">Sleep target for recovery</p>
                </div>
                <div className="rounded-[10px] bg-[#ECEEF5] p-4">
                  <p className="font-display text-2xl font-extrabold text-[#7C3AED]">8,000+</p>
                  <p className="text-xs text-[#6B6F80]">Daily steps baseline</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10] mb-6">
              Sample High-Protein Meal Ideas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MEAL_IDEAS.map((meal) => (
                <article key={meal.title} className="rounded-[12px] bg-white border border-[#D6DAE6] p-6">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#6B6F80]">
                    <span>{meal.time} prep</span>
                    <span className="tabular-nums font-semibold text-[#7C3AED]">{meal.calories} kcal</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#0B0B10]">{meal.title}</h3>
                  <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">{meal.description}</p>
                  <p className="mt-4 pt-3 border-t border-[#ECEEF5] text-xs font-medium text-[#1B1B24] tabular-nums">
                    Protein: {meal.protein}g · Carbs: {meal.carbs}g · Fat: {meal.fat}g
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="max-w-xl mx-auto rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            {!done ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                  Nutrition Habit Check-In
                </h2>
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="nut-name" className="block text-xs font-medium text-[#1B1B24] mb-1">Full Name</label>
                    <input id="nut-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div>
                    <label htmlFor="nut-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Email</label>
                    <input id="nut-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div>
                    <label htmlFor="nut-goal" className="block text-xs font-medium text-[#1B1B24] mb-1">Focus Area</label>
                    <select id="nut-goal" value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                      <option>Sustainable Fat Loss</option>
                      <option>Fueling Muscle Gain</option>
                      <option>Simple Meal Prep Routines</option>
                      <option>Recovery &amp; Sleep Energy</option>
                    </select>
                  </div>
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button type="submit" className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold">
                    Request Check-In
                  </button>
                  <p className="text-[11px] text-[#6B6F80] text-center">{SITE.disclaimers.healthFormNotice}</p>
                </form>
              </>
            ) : (
              <div className="py-5 text-center space-y-2">
                <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Request Saved</h2>
                <p className="text-sm text-[#6B6F80]">
                  Saved locally for {name} ({goal}). No email was sent in demo mode.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
