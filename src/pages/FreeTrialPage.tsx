import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SITE } from '../data/siteData';
import { validateEmail, validatePhone } from '../utils/calculators';

const STEPS = ['Goal & Experience', 'Trial & Schedule', 'Contact & Waiver'];

export function FreeTrialPage() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('Build Muscle & Strength');
  const [experience, setExperience] = useState('Beginner (0–6 months)');
  const [trialType, setTrialType] = useState('Free Group Class');
  const [date, setDate] = useState('2026-12-21');
  const [timeSlot, setTimeSlot] = useState('Morning (6:00–10:00 AM)');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [waiver, setWaiver] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const nextStep = () => {
    setError('');
    setStep((s) => Math.min(2, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your full name.');
    if (!validateEmail(email)) return setError('Please enter a valid email address.');
    if (!validatePhone(phone)) return setError('Please enter a 10-digit U.S. phone number.');
    if (!/^\d{5}$/.test(zip.trim())) return setError('Please enter a 5-digit U.S. ZIP code.');
    if (!waiver) return setError('Please acknowledge the sample waiver notice to continue.');
    setError('');
    setDone(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Free Trial & Studio Tour"
        title="Experience Volt Athletics Free"
        subtitle="Pick your preferred trial format—a coached group class, private personal training intro, or a guided tour of our Austin facility."
        crumbs={[{ label: 'Free Trial' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-10">
            {!done ? (
              <>
                <div className="grid grid-cols-3 gap-2 mb-8" aria-label="Form progress">
                  {STEPS.map((label, idx) => (
                    <div key={label} className="space-y-2">
                      <div
                        className={`h-1.5 rounded-full ${
                          idx <= step ? 'bg-[#7C3AED]' : 'bg-[#ECEEF5]'
                        }`}
                      />
                      <p
                        className={`text-[11px] font-semibold ${
                          idx <= step ? 'text-[#0B0B10]' : 'text-[#6B6F80]'
                        }`}
                      >
                        {idx + 1}. {label}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {step === 0 && (
                    <div className="space-y-5">
                      <div>
                        <label htmlFor="ft-goal" className="block text-sm font-semibold text-[#0B0B10] mb-2">
                          What is your primary goal?
                        </label>
                        <select
                          id="ft-goal"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                          className="w-full h-12 px-4 rounded-[12px] border border-[#D6DAE6] bg-white text-sm"
                        >
                          <option>Build Muscle &amp; Strength</option>
                          <option>Lose Weight Sustainably</option>
                          <option>Improve Endurance / Train for an Event</option>
                          <option>Improve Mobility &amp; Core</option>
                          <option>Get Back Into a Consistent Routine</option>
                        </select>
                      </div>
                      <div>
                        <span className="block text-sm font-semibold text-[#0B0B10] mb-2">
                          Current experience level
                        </span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {[
                            'Beginner (0–6 months)',
                            'Intermediate (6 months – 2 years)',
                            'Experienced (2+ years)',
                          ].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setExperience(lvl)}
                              className={`h-11 px-4 rounded-[12px] border text-left text-sm font-medium transition-colors ${
                                experience === lvl
                                  ? 'border-[#7C3AED] bg-[#E4DAFB]/40 text-[#0B0B10]'
                                  : 'border-[#D6DAE6] hover:border-[#0B0B10]/30 text-[#1B1B24]'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <span className="block text-sm font-semibold text-[#0B0B10] mb-2">
                          Preferred trial type
                        </span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {[
                            'Free Group Class',
                            'Free Personal Training Session',
                            'Gym Tour',
                          ].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTrialType(t)}
                              className={`h-11 px-4 rounded-[12px] border text-left text-sm font-medium transition-colors ${
                                trialType === t
                                  ? 'border-[#7C3AED] bg-[#E4DAFB]/40 text-[#0B0B10]'
                                  : 'border-[#D6DAE6] hover:border-[#0B0B10]/30 text-[#1B1B24]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="ft-date" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            Preferred Date
                          </label>
                          <input
                            id="ft-date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="ft-time" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            Preferred Time Window
                          </label>
                          <select
                            id="ft-time"
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm"
                          >
                            <option>Early Morning (5:00–7:00 AM)</option>
                            <option>Morning (6:00–10:00 AM)</option>
                            <option>Midday (11:00 AM–2:00 PM)</option>
                            <option>Evening (4:30–7:30 PM)</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="ft-notes" className="block text-xs font-medium text-[#1B1B24] mb-1">
                          General movement preferences or questions (optional)
                        </label>
                        <textarea
                          id="ft-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g., prefer low-impact alternatives"
                          className="w-full p-3.5 rounded-[12px] border border-[#D6DAE6] text-sm"
                        />
                        <p className="mt-1 text-[11px] text-[#6B6F80]">
                          {SITE.disclaimers.healthFormNotice}
                        </p>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="ft-name" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            Full Name
                          </label>
                          <input
                            id="ft-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="ft-zip" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            ZIP Code (U.S.)
                          </label>
                          <input
                            id="ft-zip"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            placeholder="78701"
                            maxLength={5}
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm tabular-nums"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="ft-email" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            Email
                          </label>
                          <input
                            id="ft-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="ft-phone" className="block text-xs font-medium text-[#1B1B24] mb-1">
                            Phone Number
                          </label>
                          <input
                            id="ft-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="(555) 123-4567"
                            className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm tabular-nums"
                          />
                        </div>
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-[#6B6F80] pt-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={waiver}
                          onChange={(e) => setWaiver(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#7C3AED]"
                        />
                        <span>
                          I acknowledge the sample{' '}
                          <Link to="/legal#waiver" className="underline text-[#0B0B10]">
                            Liability Waiver
                          </Link>{' '}
                          and confirm I will consult a physician prior to beginning an exercise program.
                        </span>
                      </label>
                      <p className="text-[11px] text-[#6B6F80]">{SITE.disclaimers.healthFormNotice}</p>
                    </div>
                  )}

                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}

                  <div className="flex items-center justify-between pt-3 gap-4">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="h-11 px-5 rounded-full border border-[#D6DAE6] text-sm font-semibold text-[#0B0B10] inline-flex items-center gap-1.5"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < 2 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="h-11 px-7 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center gap-1.5"
                      >
                        Continue
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="h-12 px-8 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold violet-glow-hover"
                      >
                        Confirm Free Trial
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              <div className="py-4 space-y-5">
                <div className="text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#7C3AED] mx-auto mb-3" aria-hidden="true" />
                  <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10]">
                    You&apos;re All Set, {name}
                  </h2>
                  <p className="mt-2 text-sm text-[#6B6F80]">
                    Your trial request summary is shown below (demo mode—no email was sent).
                  </p>
                </div>

                <dl className="rounded-[12px] bg-[#ECEEF5] p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-[#6B6F80]">Trial Type</dt><dd className="font-semibold text-[#0B0B10]">{trialType}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6B6F80]">Goal</dt><dd className="font-semibold text-[#0B0B10]">{goal}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6B6F80]">Level</dt><dd className="font-semibold text-[#0B0B10]">{experience}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6B6F80]">Preferred Visit</dt><dd className="font-semibold text-[#0B0B10] tabular-nums">{date} · {timeSlot}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6B6F80]">Location</dt><dd className="font-semibold text-[#0B0B10]">{SITE.addressCityStateZip}</dd></div>
                </dl>

                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/schedule" className="h-11 px-6 rounded-full bg-[#7C3AED] text-white text-sm font-semibold inline-flex items-center">
                    View Class Schedule
                  </Link>
                  <Link to="/" className="h-11 px-6 rounded-full border border-[#D6DAE6] text-[#0B0B10] text-sm font-semibold inline-flex items-center">
                    Return Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
