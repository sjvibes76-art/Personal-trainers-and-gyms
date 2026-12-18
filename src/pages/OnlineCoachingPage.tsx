import { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { ONLINE_TIERS, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { formatCurrencyUSD, validateEmail } from '../utils/calculators';

const SAMPLE_WORKOUT = [
  { exercise: 'Goblet or Back Squat', sets: '3 × 8', rest: '90 sec', cue: 'Brace core, control the 2-second descent.' },
  { exercise: 'Dumbbell Romanian Deadlift', sets: '3 × 10', rest: '90 sec', cue: 'Soft knees, push hips back to feel hamstrings.' },
  { exercise: 'Incline Dumbbell Press', sets: '3 × 10', rest: '75 sec', cue: 'Elbows ~45° from torso, full lockout.' },
  { exercise: 'Single-Arm Dumbbell Row', sets: '3 × 12 / side', rest: '60 sec', cue: 'Pause briefly at hip height.' },
  { exercise: 'Dead Bug Core Hold', sets: '3 × 8 / side', rest: '45 sec', cue: 'Keep lower back gently pressed to floor.' },
];

export function OnlineCoachingPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState('Performance 1-on-1');
  const [equipment, setEquipment] = useState('Full Commercial Gym');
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
        eyebrow="Remote Nationwide · U.S."
        title="Online Coaching. Austin Standards Anywhere."
        subtitle="Custom strength programming, video lift form reviews, and weekly Loom check-ins built around your equipment, schedule, and time zone."
        crumbs={[{ label: 'Online Coaching' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-20">
          {/* How it works */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Training App Setup', body: 'Receive weekly sessions with sets, reps, rest timers, and crisp exercise video demos.' },
              { step: '02', title: 'Video Form Reviews', body: 'Upload short lift clips directly in-app so your coach can fine-tune posture and tempo.' },
              { step: '03', title: 'Weekly Check-Ins', body: 'Adjust loads around travel, energy, and recovery every Sunday via written or video feedback.' },
            ].map((item) => (
              <div key={item.step} className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
                <span className="font-display text-4xl font-extrabold text-[#7C3AED]">{item.step}</span>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase text-[#0B0B10]">{item.title}</h2>
                <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONLINE_TIERS.map((t) => (
              <div
                key={t.name}
                className={`rounded-[12px] bg-white p-7 flex flex-col border ${
                  t.popular ? 'border-[#7C3AED] shadow-md' : 'border-[#D6DAE6]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">{t.name}</h3>
                  {t.popular && <span className="text-[11px] font-semibold uppercase text-[#7C3AED]">Popular</span>}
                </div>
                <p className="mt-1 text-sm text-[#6B6F80]">{t.description}</p>
                <p className="mt-5 font-display text-5xl font-extrabold text-[#0B0B10] tabular-nums">
                  {formatCurrencyUSD(t.price)}
                  <span className="text-sm font-sans font-normal text-[#6B6F80]"> / mo</span>
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#1B1B24] flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setTier(t.name);
                    document.getElementById('online-apply-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`mt-7 h-11 rounded-full text-sm font-semibold ${
                    t.popular
                      ? 'bg-[#7C3AED] hover:bg-[#6528D1] text-white'
                      : 'bg-[#0B0B10] hover:bg-[#17171F] text-white'
                  }`}
                >
                  Apply for {t.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>

          {/* Sample workout preview */}
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7 md:p-9">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-4">
              Sample App Workout — Full-Body Day A
            </h2>
            <div className="overflow-x-auto rounded-[10px] bg-white border border-[#D6DAE6]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-[#0B0B10] text-white">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Exercise</th>
                    <th className="py-3 px-4 font-semibold">Sets × Reps</th>
                    <th className="py-3 px-4 font-semibold">Rest</th>
                    <th className="py-3 px-4 font-semibold">Coaching Cue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEEF5]">
                  {SAMPLE_WORKOUT.map((row) => (
                    <tr key={row.exercise}>
                      <td className="py-3 px-4 font-semibold text-[#0B0B10]">{row.exercise}</td>
                      <td className="py-3 px-4 tabular-nums text-[#7C3AED] font-semibold">{row.sets}</td>
                      <td className="py-3 px-4 tabular-nums text-[#6B6F80]">{row.rest}</td>
                      <td className="py-3 px-4 text-[#6B6F80]">{row.cue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Application Form */}
          <div id="online-apply-form" className="max-w-xl mx-auto rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            {!done ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                  Apply for Online Coaching
                </h2>
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="oc-name" className="block text-xs font-medium text-[#1B1B24] mb-1">Full Name</label>
                    <input id="oc-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div>
                    <label htmlFor="oc-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Email</label>
                    <input id="oc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="oc-tier" className="block text-xs font-medium text-[#1B1B24] mb-1">Preferred Tier</label>
                      <select id="oc-tier" value={tier} onChange={(e) => setTier(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                        {ONLINE_TIERS.map((t) => <option key={t.name}>{t.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="oc-eq" className="block text-xs font-medium text-[#1B1B24] mb-1">Available Equipment</label>
                      <select id="oc-eq" value={equipment} onChange={(e) => setEquipment(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                        <option>Full Commercial Gym</option>
                        <option>Home Rack &amp; Barbell</option>
                        <option>Dumbbells &amp; Bench Only</option>
                        <option>Bands &amp; Bodyweight</option>
                      </select>
                    </div>
                  </div>
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button type="submit" className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold">
                    Submit Application
                  </button>
                  <p className="text-[11px] text-[#6B6F80] text-center">{SITE.disclaimers.healthFormNotice}</p>
                </form>
              </>
            ) : (
              <div className="py-5 text-center space-y-2">
                <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Application Received</h2>
                <p className="text-sm text-[#6B6F80]">
                  Saved locally for {name} ({tier}, {equipment}). No email was sent in demo mode.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
