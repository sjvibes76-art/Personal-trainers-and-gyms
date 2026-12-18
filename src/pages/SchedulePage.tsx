import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, X } from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { SITE, type GymClass } from '../data/siteData';
import { filterClasses, validateEmail } from '../utils/calculators';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TYPES = ['All', 'Strength', 'HIIT', 'Yoga & Pilates', 'Conditioning'];
const TIMES = ['All', 'Morning', 'Midday', 'Evening'];

export function SchedulePage() {
  const { classes, bookedClassIds, bookings, bookClass } = useAppState();
  const [searchParams] = useSearchParams();

  const [dayFilter, setDayFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [coachFilter, setCoachFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');

  const [selectedClass, setSelectedClass] = useState<GymClass | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [lastBookedTitle, setLastBookedTitle] = useState<string | null>(null);

  const coaches = useMemo(
    () => ['All', ...Array.from(new Set(classes.map((c) => c.coach)))],
    [classes]
  );

  const filtered = useMemo(
    () =>
      filterClasses(classes, {
        day: dayFilter,
        type: typeFilter,
        coach: coachFilter,
        timeOfDay: timeFilter,
      }),
    [classes, dayFilter, typeFilter, coachFilter, timeFilter]
  );

  useEffect(() => {
    const classId = searchParams.get('class');
    if (classId) {
      const match = classes.find((c) => c.id === classId);
      if (match && !bookedClassIds.includes(match.id)) {
        setSelectedClass(match);
      }
    }
  }, [searchParams, classes, bookedClassIds]);

  const eventJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': classes.slice(0, 6).map((c) => ({
        '@type': 'Event',
        name: c.title,
        description: c.description,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: SITE.businessName,
          address: SITE.address,
        },
        organizer: {
          '@type': 'Organization',
          name: SITE.businessName,
        },
      })),
    }),
    [classes]
  );

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) return;
    if (!guestName.trim()) return setFormError('Please enter your full name.');
    if (!validateEmail(guestEmail)) return setFormError('Please enter a valid email address.');

    const res = bookClass(selectedClass.id, guestName.trim(), guestEmail.trim());
    if (!res.ok) return setFormError(res.error ?? 'Could not reserve spot.');

    setFormError('');
    setLastBookedTitle(`${selectedClass.title} (${selectedClass.day} at ${selectedClass.time})`);
    setSelectedClass(null);
    setGuestName('');
    setGuestEmail('');
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <PageHero
        eyebrow="Weekly Calendar"
        title="Class Schedule & Booking"
        subtitle="Filter by day, workout style, coach, or time of day. Reserve your spot instantly right on this page—your booking state updates live."
        crumbs={[{ label: 'Class Schedule' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
          {lastBookedTitle && (
            <div
              role="status"
              className="rounded-[12px] bg-[#E4DAFB] border border-[#7C3AED]/30 p-5 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#7C3AED] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0B0B10]">
                    Spot Reserved: {lastBookedTitle}
                  </p>
                  <p className="text-xs text-[#1B1B24]/80 mt-0.5">
                    Your spot is saved in this browser session and spots left has updated below. No email was sent because this app has no backend server.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss booking confirmation"
                onClick={() => setLastBookedTitle(null)}
                className="text-[#0B0B10] hover:text-[#7C3AED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-5 md:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDayFilter(d)}
                  className={`h-9 px-3.5 rounded-full text-xs font-semibold transition-colors ${
                    dayFilter === d
                      ? 'bg-[#0B0B10] text-white'
                      : 'bg-[#ECEEF5] text-[#1B1B24] hover:bg-[#D6DAE6]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#ECEEF5]">
              <div>
                <label htmlFor="filter-type" className="block text-xs font-medium text-[#6B6F80] mb-1">
                  Class Type
                </label>
                <select
                  id="filter-type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm"
                >
                  {TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-coach" className="block text-xs font-medium text-[#6B6F80] mb-1">
                  Coach
                </label>
                <select
                  id="filter-coach"
                  value={coachFilter}
                  onChange={(e) => setCoachFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm"
                >
                  {coaches.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-time" className="block text-xs font-medium text-[#6B6F80] mb-1">
                  Time of Day
                </label>
                <select
                  id="filter-time"
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D6DAE6] bg-white text-sm"
                >
                  {TIMES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6B6F80]">
            <p className="tabular-nums">Showing {filtered.length} classes</p>
            {(dayFilter !== 'All' || typeFilter !== 'All' || coachFilter !== 'All' || timeFilter !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setDayFilter('All');
                  setTypeFilter('All');
                  setCoachFilter('All');
                  setTimeFilter('All');
                }}
                className="text-[#7C3AED] font-semibold hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-12 text-center">
              <p className="text-base font-semibold text-[#0B0B10]">No classes match those filters.</p>
              <p className="text-sm text-[#6B6F80] mt-1">Try widening your day, coach, or time selection.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((cls) => {
                const isBooked = bookedClassIds.includes(cls.id);
                const isFull = cls.spotsLeft <= 0 && !isBooked;
                return (
                  <article
                    key={cls.id}
                    className="rounded-[12px] bg-white border border-[#D6DAE6] p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B6F80]">
                        <span className="font-semibold text-[#7C3AED] uppercase">
                          {cls.day} · {cls.time}
                        </span>
                        <span className="tabular-nums">
                          {isBooked
                            ? 'Booked by you'
                            : isFull
                            ? 'Waitlist only'
                            : `${cls.spotsLeft} of ${cls.capacity} spots left`}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-2xl font-bold uppercase text-[#0B0B10]">
                        {cls.title}
                      </h2>
                      <p className="text-xs text-[#6B6F80] mt-1 inline-flex flex-wrap items-center gap-x-2">
                        <span>{cls.type}</span>
                        <span>·</span>
                        <span>Coach {cls.coach}</span>
                        <span>·</span>
                        <span>{cls.level}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {cls.duration}
                        </span>
                      </p>
                      <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed">{cls.description}</p>
                    </div>

                    <button
                      type="button"
                      disabled={isBooked || isFull}
                      onClick={() => {
                        setSelectedClass(cls);
                        setFormError('');
                      }}
                      className={`h-11 px-6 rounded-full text-sm font-semibold transition-colors ${
                        isBooked
                          ? 'bg-[#E4DAFB] text-[#0B0B10] cursor-default'
                          : isFull
                          ? 'bg-[#ECEEF5] text-[#6B6F80] cursor-not-allowed'
                          : 'bg-[#7C3AED] hover:bg-[#6528D1] text-white violet-glow-hover'
                      }`}
                    >
                      {isBooked ? 'Spot Reserved' : isFull ? 'Class Full' : 'Book Spot'}
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {bookings.length > 0 && (
            <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-6">
              <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B10] mb-3">
                Your Reserved Sessions ({bookings.length})
              </h2>
              <ul className="space-y-2 text-sm text-[#1B1B24]">
                {bookings.map((b) => (
                  <li key={b.classId} className="flex flex-wrap justify-between gap-2">
                    <span className="font-medium">
                      {b.title} — {b.day} at {b.time}
                    </span>
                    <span className="text-xs text-[#6B6F80]">Reserved for {b.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Inline booking dialog */}
      {selectedClass && (
        <div
          className="fixed inset-0 z-[1000] bg-[#0B0B10]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-spot-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedClass(null);
          }}
        >
          <div className="w-full max-w-md rounded-[12px] bg-white p-6 md:p-7 shadow-2xl border border-[#D6DAE6] relative">
            <button
              type="button"
              aria-label="Close booking dialog"
              onClick={() => setSelectedClass(null)}
              className="absolute right-4 top-4 h-9 w-9 rounded-full inline-flex items-center justify-center text-[#6B6F80] hover:bg-[#ECEEF5]"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-semibold uppercase text-[#7C3AED]">
              {selectedClass.day} · {selectedClass.time} · {selectedClass.coach}
            </p>
            <h2 id="book-spot-title" className="mt-1 font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
              Reserve {selectedClass.title}
            </h2>
            <p className="mt-1 text-xs text-[#6B6F80] tabular-nums">
              {selectedClass.spotsLeft} spots currently remaining
            </p>

            <form onSubmit={handleBookSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label htmlFor="book-name" className="block text-xs font-medium text-[#1B1B24] mb-1">
                  Full Name
                </label>
                <input
                  id="book-name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="book-email" className="block text-xs font-medium text-[#1B1B24] mb-1">
                  Email Address
                </label>
                <input
                  id="book-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                />
              </div>
              {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold"
              >
                Confirm Spot
              </button>
              <p className="text-[11px] text-[#6B6F80] text-center">
                {SITE.disclaimers.healthFormNotice} Local demo booking only—no email is sent.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
