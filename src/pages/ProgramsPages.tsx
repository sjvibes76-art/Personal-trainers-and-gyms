import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROGRAMS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';

export function ProgramsOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Training Programs"
        title="Eight Paths to Lasting Strength"
        subtitle="Whether you thrive in a focused 1-on-1 setting, energetic group class, daylight yoga studio, or remote nationwide plan, every program is built around safe progression."
        crumbs={[{ label: 'Programs' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROGRAMS.map((program) => (
            <article
              key={program.slug}
              className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col hover:border-[#7C3AED] transition-colors"
            >
              <div className="aspect-[16/9] bg-[#17171F]">
                <SafeImage src={program.image} alt={program.title} className="w-full h-full" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col">
                <p className="text-xs text-[#6B6F80] mb-1.5">
                  {program.category} · {program.sessionLength} · {program.level}
                </p>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                  {program.title}
                </h2>
                <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">
                  {program.longDescription}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] hover:text-[#6528D1]"
                  >
                    Full Program Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/free-trial"
                    className="inline-flex items-center text-sm font-medium text-[#1B1B24] hover:text-[#0B0B10] underline"
                  >
                    Try It Free
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function ProgramDetailPage() {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <section className="pt-36 pb-24 max-w-[800px] mx-auto px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold uppercase text-[#0B0B10]">
          Program Not Found
        </h1>
        <p className="mt-3 text-[#6B6F80]">We could not find that training track.</p>
        <Link
          to="/programs"
          className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#7C3AED] text-white text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Programs
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`${program.category} · ${program.sessionLength} · ${program.level}`}
        title={program.title}
        subtitle={program.longDescription}
        crumbs={[{ label: 'Programs', to: '/programs' }, { label: program.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/free-trial"
            className="h-12 px-7 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center violet-glow-hover"
          >
            Try {program.title} Free
          </Link>
          <Link
            to="/schedule"
            className="h-12 px-7 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold inline-flex items-center justify-center"
          >
            See Class Times
          </Link>
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-16">
          <div className="rounded-[12px] overflow-hidden border border-[#D6DAE6] aspect-[16/9] max-h-[480px] w-full bg-[#17171F]">
            <SafeImage src={program.image} alt={program.title} className="w-full h-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-5">
                What&apos;s Included
              </h2>
              <ul className="space-y-3 text-sm text-[#1B1B24]">
                {program.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-5">
                Who It&apos;s For
              </h2>
              <ul className="space-y-3 text-sm text-[#1B1B24]">
                {program.whoItsFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7 md:p-9">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-6">
              Sample Training Week
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {program.sampleWeek.map((slot) => (
                <div key={slot.day} className="rounded-[12px] bg-white border border-[#D6DAE6] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
                    {slot.day}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#0B0B10] leading-snug">{slot.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-6">
              Program FAQs
            </h2>
            <div className="space-y-4">
              {program.faqs.map((faq) => (
                <div key={faq.q} className="rounded-[12px] bg-white border border-[#D6DAE6] p-6">
                  <h3 className="text-base font-semibold text-[#0B0B10]">{faq.q}</h3>
                  <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
