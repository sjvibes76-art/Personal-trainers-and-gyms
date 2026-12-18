import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  GOAL_LINKS,
  HOW_IT_WORKS,
  IMAGES,
  MEMBERSHIP_TIERS,
  PROGRAMS,
  REVIEW_BADGES,
  SITE,
  TESTIMONIALS,
  TRAINERS,
  TRANSFORMATIONS,
} from '../data/siteData';
import { useAppState } from '../context/AppContext';
import { AnimatedCounter, SafeImage } from '../components/UiPrimitives';
import { formatCurrencyUSD, validateEmail, validatePhone } from '../utils/calculators';

const HERO_SLIDES = [
  { src: IMAGES.heroStrength, alt: 'Volt Athletics power racks and turf lane in Austin, TX' },
  { src: IMAGES.groupHiit, alt: 'Small-group HIIT kettlebell and rowing class in action' },
  { src: IMAGES.facilityFloor, alt: 'Full-service strength floor with squat racks and sled turf' },
];

const FACILITY_GALLERY = [
  { src: IMAGES.facilityFloor, caption: 'Main Strength Floor · 10 Competition Racks' },
  { src: IMAGES.groupHiit, caption: 'Conditioning Studio · Kettlebells & Erg Rigs' },
  { src: IMAGES.yogaMobility, caption: 'Daylight Yoga & Mat Pilates Studio' },
  { src: IMAGES.heroStrength, caption: '45-Yard Turf & Evening Lifting Zone' },
];

export function HomePage() {
  const { classes, bookedClassIds } = useAppState();
  const [slideIndex, setSlideIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Hero floating free trial form
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadGoal, setLeadGoal] = useState('Build Muscle & Strength');
  const [leadError, setLeadError] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim()) {
      setLeadError('Please enter your name.');
      return;
    }
    if (!validateEmail(leadEmail)) {
      setLeadError('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(leadPhone)) {
      setLeadError('Please enter a 10-digit U.S. phone number.');
      return;
    }
    setLeadError('');
    setLeadSubmitted(true);
  };

  const activeTestimonial = TESTIMONIALS[testimonialIndex];
  const previewClasses = classes.slice(0, 5);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] bg-[#0B0B10] text-[#F7F8FC] pt-28 pb-20 md:pt-32 md:pb-28 flex items-center overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              idx === slideIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B10]/88 via-[#0B0B10]/60 to-[#0B0B10]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B10]/95 via-transparent to-[#0B0B10]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4DAFB]">
              {SITE.cityState} · In-Person &amp; Nationwide Online Coaching
            </p>
            <h1 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] font-extrabold uppercase leading-[0.94] tracking-tight text-white">
              {SITE.tagline}
              <span className="block text-[#E4DAFB] mt-1">Train With Purpose.</span>
            </h1>
            <p className="text-base md:text-lg text-[#D6DAE6] max-w-xl leading-relaxed">
              Personal training, small-group strength and HIIT classes, sunlit yoga and pilates, and recovery—all under one spotless Austin roof.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1 text-sm text-[#F7F8FC]">
              {SITE.heroTrustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#7C3AED] shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                to="/schedule"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                View Class Schedule
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E4DAFB] hover:text-white transition-colors whitespace-nowrap"
              >
                Explore Memberships
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center gap-2 pt-2" aria-label="Hero slideshow controls">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === slideIndex ? 'w-8 bg-[#7C3AED]' : 'w-4 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Floating Free Trial Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[12px] bg-[#F7F8FC] text-[#1B1B24] p-6 md:p-7 shadow-2xl border border-[#D6DAE6]">
              {!leadSubmitted ? (
                <>
                  <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                    Claim Your Free 7-Day Trial
                  </h2>
                  <p className="mt-2 text-xs text-[#6B6F80] leading-relaxed">
                    Zero obligation. Try classes, open gym, and meet a certified coach.
                  </p>

                  <form onSubmit={handleHeroSubmit} noValidate className="mt-5 space-y-3.5">
                    <div>
                      <label htmlFor="hero-name" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Full Name
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        value={leadName}
                        onChange={(e) => {
                          setLeadName(e.target.value);
                          if (leadError) setLeadError('');
                        }}
                        placeholder="Jordan Taylor"
                        className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-email" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Email
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        value={leadEmail}
                        onChange={(e) => {
                          setLeadEmail(e.target.value);
                          if (leadError) setLeadError('');
                        }}
                        placeholder="jordan@example.com"
                        className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-phone" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Phone Number
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        value={leadPhone}
                        onChange={(e) => {
                          setLeadPhone(e.target.value);
                          if (leadError) setLeadError('');
                        }}
                        placeholder="(555) 123-4567"
                        className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-goal" className="block text-xs font-medium text-[#1B1B24] mb-1">
                        Fitness Goal
                      </label>
                      <select
                        id="hero-goal"
                        value={leadGoal}
                        onChange={(e) => setLeadGoal(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[12px] bg-white border border-[#D6DAE6] text-sm focus:border-[#7C3AED] focus:outline-none"
                      >
                        <option>Build Muscle &amp; Strength</option>
                        <option>Lose Weight Sustainably</option>
                        <option>Try Group HIIT &amp; Classes</option>
                        <option>Improve Mobility &amp; Core</option>
                        <option>Train for an Event</option>
                        <option>Online Coaching</option>
                      </select>
                    </div>

                    {leadError && <p className="text-xs font-medium text-red-600">{leadError}</p>}

                    <button
                      type="submit"
                      className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold tracking-wide violet-glow-hover"
                    >
                      Claim My Free Trial
                    </button>
                    <p className="text-[11px] text-[#6B6F80] text-center">
                      {SITE.disclaimers.healthFormNotice}
                    </p>
                  </form>
                </>
              ) : (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" strokeWidth={1.7} aria-hidden="true" />
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                    Trial Pass Requested
                  </h2>
                  <p className="text-sm text-[#6B6F80] leading-relaxed">
                    Thanks, <strong className="text-[#1B1B24]">{leadName}</strong>. Your free 7-day request for{' '}
                    <strong className="text-[#1B1B24]">{leadGoal}</strong> is confirmed on this screen (demo mode—no email was sent).
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <Link
                      to="/schedule"
                      className="h-11 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center"
                    >
                      Browse This Week&apos;s Classes
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLeadSubmitted(false)}
                      className="text-xs font-medium text-[#6B6F80] hover:text-[#0B0B10] underline"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHOOSE YOUR GOAL STRIP */}
      <section className="bg-[#17171F] text-[#F7F8FC] py-8 border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#E4DAFB]">
              Choose Your Goal
            </h2>
            <span className="text-xs text-[#D6DAE6]/75 hidden sm:inline">
              Jump directly to the program matched to your target
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {GOAL_LINKS.map((goal) => (
              <Link
                key={goal.label}
                to={goal.to}
                className="group rounded-[12px] bg-[#0B0B10] border border-white/10 hover:border-[#7C3AED] px-4 py-3.5 transition-colors"
              >
                <p className="text-sm font-semibold text-white group-hover:text-[#E4DAFB] flex items-center justify-between gap-2 whitespace-nowrap">
                  <span>{goal.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#7C3AED] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </p>
                <p className="text-[11px] text-[#D6DAE6]/75 mt-1 leading-snug">{goal.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS OVERVIEW */}
      <section className="bg-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                Eight Ways to Train
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Programs Built for Real Progress
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B10] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              View All Programs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROGRAMS.map((program) => (
              <Link
                key={program.slug}
                to={`/programs/${program.slug}`}
                className="group rounded-[12px] overflow-hidden bg-white border border-[#D6DAE6] flex flex-col hover:border-[#7C3AED] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#17171F]">
                  <SafeImage
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-[#6B6F80] mb-1.5">
                    {program.category} · {program.sessionLength}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10] leading-tight">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">
                    {program.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED]">
                    Explore program
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (4 Steps) */}
      <section className="bg-[#ECEEF5] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
              Simple Onboarding
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
              How Volt Athletics Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-[12px] bg-[#F7F8FC] border border-[#D6DAE6] p-6"
              >
                <span className="font-display text-4xl font-extrabold text-[#7C3AED] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#0B0B10]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + ANIMATED COUNTERS (Dark Section) */}
      <section className="bg-[#0B0B10] text-[#F7F8FC] pt-24 pb-20 md:pt-28 md:pb-24 diagonal-top-dark">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E4DAFB] mb-2">
                Why Choose Volt
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-white">
                Built Around Coaching, Community, and Standards
              </h2>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-sm text-[#D6DAE6]">
              <span>Certified Coaches (NASM / NSCA)</span>
              <span>Small Groups (Max 16)</span>
              <span>Personalized Programming</span>
              <span>Spotless Modern Equipment</span>
              <span>Supportive Local Community</span>
              <span>Flexible Month-to-Month Plans</span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {SITE.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-5xl md:text-6xl font-extrabold text-white leading-none">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-2 text-sm text-[#D6DAE6]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSFORMATIONS PREVIEW */}
      <section className="bg-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                Member Stories
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Real Consistency, Measurable Change
              </h2>
            </div>
            <Link
              to="/transformations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B10] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              Read All Stories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRANSFORMATIONS.map((story) => (
              <article
                key={story.id}
                className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col"
              >
                {story.image && (
                  <div className="aspect-[4/3] bg-[#17171F]">
                    <SafeImage src={story.image} alt={`${story.name} training story`} className="w-full h-full" />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#6B6F80] mb-1">
                    {story.timeline} · {story.goal}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">
                    {story.name}, {story.age}
                  </h3>
                  <div className="mt-3 pt-3 border-t border-[#ECEEF5] space-y-1 text-xs">
                    <p className="text-[#6B6F80]">
                      <span className="font-semibold text-[#1B1B24]">Before:</span> {story.beforeStat}
                    </p>
                    <p className="text-[#1B1B24]">
                      <span className="font-semibold text-[#7C3AED]">After:</span> {story.afterStat}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-[#1B1B24] italic leading-relaxed flex-1">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#6B6F80]">{SITE.disclaimers.resultsPhotos}</p>
        </div>
      </section>

      {/* 7. CLASS SCHEDULE PREVIEW */}
      <section className="bg-[#ECEEF5] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                This Week on the Floor
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Upcoming Group Classes
              </h2>
            </div>
            <Link
              to="/schedule"
              className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#0B0B10] hover:bg-[#17171F] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Full Weekly Schedule
            </Link>
          </div>

          <div className="divide-y divide-[#D6DAE6] rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden">
            {previewClasses.map((cls) => {
              const booked = bookedClassIds.includes(cls.id);
              return (
                <div
                  key={cls.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F8FC] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                    <div className="w-28 shrink-0">
                      <p className="text-xs font-semibold uppercase text-[#7C3AED]">{cls.day}</p>
                      <p className="text-base font-bold text-[#0B0B10] tabular-nums">{cls.time}</p>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10] leading-tight">
                        {cls.title}
                      </h3>
                      <p className="text-xs text-[#6B6F80] mt-1 inline-flex flex-wrap items-center gap-x-2">
                        <span>{cls.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>Coach {cls.coach}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {cls.duration}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <span className="text-xs font-medium text-[#6B6F80] tabular-nums">
                      {booked ? 'Reserved' : `${cls.spotsLeft} spots left`}
                    </span>
                    <Link
                      to={`/schedule?class=${cls.id}`}
                      className={`h-10 px-5 rounded-full text-xs font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors ${
                        booked
                          ? 'bg-[#E4DAFB] text-[#0B0B10]'
                          : 'bg-[#7C3AED] hover:bg-[#6528D1] text-white'
                      }`}
                    >
                      {booked ? 'View Spot' : 'Book Spot'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. MEMBERSHIP PLANS PREVIEW */}
      <section className="bg-[#0B0B10] text-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E4DAFB] mb-2">
                Transparent USD Pricing
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
                Memberships That Fit Your Routine
              </h2>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E4DAFB] hover:text-white transition-colors whitespace-nowrap"
            >
              Compare All Plans &amp; Discounts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-[12px] p-7 flex flex-col border ${
                  tier.popular
                    ? 'bg-[#17171F] border-[#7C3AED]'
                    : 'bg-[#17171F] border-white/10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                    {tier.name}
                  </h3>
                  {tier.popular && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#E4DAFB]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#D6DAE6]">{tier.tagline}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold text-white tabular-nums">
                    {formatCurrencyUSD(tier.monthlyPrice)}
                  </span>
                  <span className="text-sm text-[#D6DAE6]/80">/ month</span>
                </p>
                <p className="text-xs text-[#D6DAE6]/70 mt-1 tabular-nums">
                  From {formatCurrencyUSD(tier.twelveMonthPrice)}/mo on 12-month term
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#D6DAE6] flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/free-trial"
                  className={`mt-8 h-11 rounded-full text-sm font-semibold inline-flex items-center justify-center transition-colors ${
                    tier.popular
                      ? 'bg-[#7C3AED] hover:bg-[#6528D1] text-white violet-glow-hover'
                      : 'border border-white/20 hover:bg-white/10 text-white'
                  }`}
                >
                  Try {tier.name} Free
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#D6DAE6]/75">{SITE.disclaimers.membership}</p>
        </div>
      </section>

      {/* 9. TRAINERS PREVIEW */}
      <section className="bg-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                Coaching Team
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Meet Your Coaches
              </h2>
            </div>
            <Link
              to="/trainers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B10] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              View Full Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAINERS.map((trainer) => (
              <Link
                key={trainer.slug}
                to={`/trainers/${trainer.slug}`}
                className="group rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden hover:border-[#7C3AED] transition-colors flex flex-col"
              >
                {trainer.image ? (
                  <div className="aspect-[4/3] bg-[#17171F] overflow-hidden">
                    <SafeImage
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    className="aspect-[4/3] flex flex-col items-center justify-center text-white"
                    style={{ backgroundColor: trainer.accentColor }}
                  >
                    <span className="font-display text-6xl font-extrabold tracking-wide">
                      {trainer.initials}
                    </span>
                    <span className="text-xs text-[#E4DAFB] mt-1">{trainer.experienceYears} yrs experience</span>
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-medium text-[#7C3AED] mt-0.5">{trainer.title}</p>
                  <p className="text-xs text-[#6B6F80] mt-2 leading-relaxed flex-1">
                    {trainer.certifications.join(' · ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FACILITY GALLERY */}
      <section className="bg-[#ECEEF5] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                420 Congress Ave
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Inside the Austin Facility
              </h2>
            </div>
            <Link
              to="/facility"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B10] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              Equipment &amp; Amenities Tour
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACILITY_GALLERY.map((item) => (
              <figure
                key={item.caption}
                className="rounded-[12px] overflow-hidden bg-white border border-[#D6DAE6]"
              >
                <div className="aspect-[16/9] bg-[#17171F]">
                  <SafeImage src={item.src} alt={item.caption} className="w-full h-full" />
                </div>
                <figcaption className="px-5 py-3 text-sm font-medium text-[#1B1B24]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS SLIDER & BADGES */}
      <section className="bg-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
            Verified Member Voices
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none mb-10">
            What Austin Members Say
          </h2>

          <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-8 md:p-12">
            <div className="flex items-center justify-center gap-1 mb-5" aria-label="5 out of 5 stars">
              {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-[#7C3AED] text-[#7C3AED]" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="text-lg md:text-2xl font-medium text-[#0B0B10] leading-snug max-w-2xl mx-auto">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-[#1B1B24]">{activeTestimonial.name}</p>
            <p className="text-xs text-[#6B6F80] mt-0.5">
              {activeTestimonial.role} · {activeTestimonial.platform}
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="h-10 w-10 rounded-full border border-[#D6DAE6] inline-flex items-center justify-center text-[#0B0B10] hover:border-[#7C3AED] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#6B6F80] tabular-nums w-12">
                {testimonialIndex + 1} / {TESTIMONIALS.length}
              </span>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="h-10 w-10 rounded-full border border-[#D6DAE6] inline-flex items-center justify-center text-[#0B0B10] hover:border-[#7C3AED] transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {REVIEW_BADGES.map((badge) => (
              <div key={badge.platform} className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] px-4 py-4">
                <p className="font-display text-2xl font-extrabold text-[#0B0B10] tabular-nums">
                  {badge.rating}
                </p>
                <p className="text-xs font-semibold text-[#1B1B24] mt-0.5">{badge.platform}</p>
                <p className="text-[11px] text-[#6B6F80]">{badge.count}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#6B6F80]">{SITE.disclaimers.results}</p>
        </div>
      </section>

      {/* 12. LATEST BLOG POSTS */}
      <section className="bg-[#ECEEF5] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED] mb-2">
                Training Library
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B10] leading-none">
                Latest Fitness Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B10] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              Read All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col hover:border-[#7C3AED] transition-colors"
              >
                <div className="aspect-[4/3] bg-[#17171F] overflow-hidden">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#6B6F80]">
                    {post.category} · {post.date} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#0B0B10] leading-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA BANNER */}
      <section className="bg-[#0B0B10] text-[#F7F8FC] py-20 md:py-24">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E4DAFB] mb-3">
            No Pressure. No Long-Term Lock-In.
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-none text-white">
            Your First Step Is Free. Start Today.
          </h2>
          <p className="mt-4 text-base text-[#D6DAE6] max-w-xl mx-auto leading-relaxed">
            Book a studio tour, try a coached class, or schedule a complimentary movement assessment with our team in Austin.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/free-trial"
              className="h-12 px-8 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center violet-glow-hover"
            >
              Claim Free 7-Day Pass
            </Link>
            <a
              href={SITE.phoneHref}
              className="h-12 px-8 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold inline-flex items-center justify-center tabular-nums"
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
