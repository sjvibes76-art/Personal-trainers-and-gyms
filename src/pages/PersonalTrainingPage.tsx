import { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { IMAGES, PT_PACKAGES, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';
import { formatCurrencyUSD, validateEmail, validatePhone } from '../utils/calculators';

const ASSESSMENT_STEPS = [
  { title: 'Goal & Lifestyle Chat', detail: '15 minutes discussing schedule, preferences, and priorities.' },
  { title: 'Movement & Mobility Screen', detail: 'Gentle bodyweight squat, hinge, shoulder, and core check.' },
  { title: 'Baseline Strength Workout', detail: 'Guided intro circuit scaled strictly to your comfort level.' },
  { title: 'Custom 90-Day Roadmap', detail: 'Clear recommendation on session frequency and next steps.' },
];

export function PersonalTrainingPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pkg, setPkg] = useState('10-Pack');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!validateEmail(email)) return setError('Please enter a valid email address.');
    if (!validatePhone(phone)) return setError('Please enter a valid U.S. phone number.');
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="1-on-1 Coaching"
        title="Personal Training Built Around You"
        subtitle="Work one-on-one with nationally certified coaches in Austin. Clear progressions, sharp technique cues, and flexible packages with transparent USD pricing."
        crumbs={[{ label: 'Personal Training' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-20">
          {/* Packages */}
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10] mb-8">
              Training Packages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PT_PACKAGES.map((item) => (
                <div
                  key={item.name}
                  className={`rounded-[12px] p-6 bg-white flex flex-col border ${
                    item.popular ? 'border-[#7C3AED] shadow-md' : 'border-[#D6DAE6]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="text-[11px] font-semibold uppercase text-[#7C3AED]">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-display text-4xl font-extrabold text-[#0B0B10] tabular-nums">
                    {formatCurrencyUSD(item.totalPrice)}
                  </p>
                  <p className="text-xs text-[#6B6F80] tabular-nums">
                    {formatCurrencyUSD(item.perSession)} / session · {item.sessions}{' '}
                    {item.sessions === 1 ? 'session' : 'sessions'}
                  </p>
                  <p className="mt-4 text-sm text-[#6B6F80] leading-relaxed flex-1">{item.note}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setPkg(item.name);
                      document.getElementById('pt-consult-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`mt-6 h-10 rounded-full text-xs font-semibold transition-colors ${
                      item.popular
                        ? 'bg-[#7C3AED] hover:bg-[#6528D1] text-white'
                        : 'bg-[#0B0B10] hover:bg-[#17171F] text-white'
                    }`}
                  >
                    Inquire About {item.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* What a first session looks like */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-[12px] overflow-hidden border border-[#D6DAE6] bg-[#17171F]">
              <SafeImage
                src={IMAGES.personalTraining}
                alt="Coach guiding client through goblet squat assessment"
                className="w-full h-full min-h-[320px]"
              />
            </div>
            <div className="lg:col-span-6 rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7 md:p-9 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                Zero Intimidation
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#0B0B10] mb-6">
                What Your First Session Looks Like
              </h2>
              <div className="space-y-4">
                {ASSESSMENT_STEPS.map((s) => (
                  <div key={s.title} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#7C3AED] mt-1 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B0B10]">{s.title}</h3>
                      <p className="text-sm text-[#6B6F80]">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Consultation form */}
          <div
            id="pt-consult-form"
            className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-10 max-w-2xl mx-auto"
          >
            {!submitted ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                  Book a Free Consultation
                </h2>
                <p className="mt-2 text-sm text-[#6B6F80]">
                  Meet a coach in person or by phone to discuss goals and availability.
                </p>
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pt-name" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Full Name
                      </label>
                      <input
                        id="pt-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="pt-phone" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Phone
                      </label>
                      <input
                        id="pt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 123-4567"
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm tabular-nums focus:border-[#7C3AED] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pt-email" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Email
                      </label>
                      <input
                        id="pt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="pt-pkg" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Interested Package
                      </label>
                      <select
                        id="pt-pkg"
                        value={pkg}
                        onChange={(e) => setPkg(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm bg-white focus:border-[#7C3AED] focus:outline-none"
                      >
                        {PT_PACKAGES.map((p) => (
                          <option key={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="pt-notes" className="block text-xs font-medium text-[#1B1B24] mb-1">
                      Preferred days/times &amp; goals (optional)
                    </label>
                    <textarea
                      id="pt-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 rounded-[12px] border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-[#6B6F80]">
                      {SITE.disclaimers.healthFormNotice}
                    </p>
                  </div>
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold violet-glow-hover"
                  >
                    Request Free Consultation
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                  Consultation Request Saved
                </h2>
                <p className="text-sm text-[#6B6F80]">
                  Thanks, <strong className="text-[#1B1B24]">{name}</strong>. We logged your interest in the{' '}
                  <strong className="text-[#1B1B24]">{pkg}</strong> locally (no email sent in demo mode).
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
