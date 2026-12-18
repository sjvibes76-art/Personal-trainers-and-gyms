import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { SITE } from '../data/siteData';
import { validateEmail } from '../utils/calculators';

export function FreePassModal() {
  const { freePassOpen, closeFreePass } = useAppState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Build Strength');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!freePassOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFreePass();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [freePassOpen, closeFreePass]);

  if (!freePassOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-[#0B0B10]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="free-pass-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeFreePass();
      }}
    >
      <div className="relative w-full max-w-lg rounded-[12px] bg-[#F7F8FC] text-[#1B1B24] shadow-2xl border border-[#D6DAE6] p-6 md:p-8">
        <button
          type="button"
          onClick={closeFreePass}
          aria-label="Close free trial pass modal"
          className="absolute right-4 top-4 h-9 w-9 inline-flex items-center justify-center rounded-full text-[#6B6F80] hover:bg-[#ECEEF5] hover:text-[#0B0B10] transition-colors"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
              {SITE.cityState} · Limited Guest Pass
            </p>
            <h2
              id="free-pass-modal-title"
              className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none pr-8"
            >
              Get a free 7-day trial pass and our Beginner Workout Plan
            </h2>
            <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed">
              Experience full gym access, small-group Strength or HIIT classes, and a quick coach welcome—zero commitment required.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="modal-pass-name" className="block text-xs font-medium text-[#1B1B24] mb-1.5">
                  First name (optional)
                </label>
                <input
                  id="modal-pass-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm text-[#1B1B24] focus:border-[#7C3AED] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-pass-email" className="block text-xs font-medium text-[#1B1B24] mb-1.5">
                  Email address <span className="text-[#7C3AED]">*</span>
                </label>
                <input
                  ref={inputRef}
                  id="modal-pass-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(error)}
                  className={`w-full h-11 px-3.5 rounded-[12px] bg-white border text-sm text-[#1B1B24] focus:outline-none ${
                    error ? 'border-red-600 focus:border-red-600' : 'border-[#D6DAE6] focus:border-[#7C3AED]'
                  }`}
                />
                {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
              </div>

              <div>
                <label htmlFor="modal-pass-goal" className="block text-xs font-medium text-[#1B1B24] mb-1.5">
                  Primary goal
                </label>
                <select
                  id="modal-pass-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm text-[#1B1B24] focus:border-[#7C3AED] focus:outline-none"
                >
                  <option>Build Strength</option>
                  <option>Lose Weight</option>
                  <option>Try Group Classes</option>
                  <option>Improve Mobility & Core</option>
                  <option>Online Coaching</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold tracking-wide violet-glow-hover"
              >
                Claim My Free 7-Day Pass
              </button>

              <p className="text-[11px] text-[#6B6F80] text-center leading-relaxed">
                {SITE.disclaimers.healthFormNotice} This preview saves your request locally in the browser only.
              </p>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#7C3AED] mx-auto mb-3" strokeWidth={1.7} aria-hidden="true" />
            <h2
              id="free-pass-modal-title"
              className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]"
            >
              You&apos;re On the Guest List{name.trim() ? `, ${name.trim()}` : ''}
            </h2>
            <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed max-w-sm mx-auto">
              Your 7-day trial request for <strong className="text-[#1B1B24]">{goal}</strong> has been saved on this screen for{' '}
              <strong className="text-[#1B1B24]">{email.trim()}</strong>. No email was sent because this site runs without a backend server.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/tools#beginner-plan"
                onClick={closeFreePass}
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold transition-colors"
              >
                View Beginner Workout Plan
              </Link>
              <button
                type="button"
                onClick={closeFreePass}
                className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[#D6DAE6] bg-white hover:bg-[#ECEEF5] text-[#0B0B10] text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
