import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { TRAINERS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';

export function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaching Team"
        title="Certified Coaches Who Know Your Name"
        subtitle="Our trainers hold accredited U.S. credentials (NSCA, NASM, ACSM, E-RYT 500, CPR-AED) and prioritize safe technique, realistic habits, and steady encouragement."
        crumbs={[{ label: 'Trainers' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRAINERS.map((t) => (
            <article
              key={t.slug}
              className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-52 shrink-0 bg-[#17171F]">
                {t.image ? (
                  <SafeImage src={t.image} alt={t.name} className="w-full h-56 sm:h-full object-top" />
                ) : (
                  <div
                    className="w-full h-56 sm:h-full flex flex-col items-center justify-center text-white"
                    style={{ backgroundColor: t.accentColor }}
                  >
                    <span className="font-display text-6xl font-extrabold">{t.initials}</span>
                    <span className="text-xs text-[#E4DAFB] mt-1">{t.experienceYears} yrs exp</span>
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-[#6B6F80]">{t.experienceYears} years coaching</p>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mt-0.5">
                  {t.name}
                </h2>
                <p className="text-xs font-semibold text-[#7C3AED] mt-0.5">{t.title}</p>
                <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed flex-1">{t.bio}</p>
                <p className="mt-3 text-xs text-[#1B1B24] font-medium">
                  {t.certifications.join(' · ')}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/trainers/${t.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:text-[#6528D1]"
                  >
                    Full Bio &amp; Philosophy
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/free-trial"
                    className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#0B0B10] hover:bg-[#17171F] text-white text-xs font-semibold"
                  >
                    Train With {t.name.split(' ')[0]}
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

export function TrainerBioPage() {
  const { slug } = useParams();
  const trainer = TRAINERS.find((t) => t.slug === slug);

  if (!trainer) {
    return (
      <section className="pt-36 pb-24 max-w-[700px] mx-auto px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold uppercase text-[#0B0B10]">Coach Not Found</h1>
        <Link to="/trainers" className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#7C3AED] text-white text-sm font-semibold">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Team
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`${trainer.title} · ${trainer.experienceYears} Years Experience`}
        title={trainer.name}
        subtitle={trainer.bio}
        crumbs={[{ label: 'Trainers', to: '/trainers' }, { label: trainer.name }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/free-trial"
            className="h-12 px-7 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center violet-glow-hover"
          >
            Train With {trainer.name.split(' ')[0]}
          </Link>
          <a
            href={trainer.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-6 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold inline-flex items-center gap-1.5"
          >
            Instagram
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 rounded-[12px] overflow-hidden border border-[#D6DAE6] bg-[#17171F]">
            {trainer.image ? (
              <SafeImage src={trainer.image} alt={trainer.name} className="w-full aspect-[4/3] object-top" />
            ) : (
              <div
                className="w-full aspect-[4/3] flex flex-col items-center justify-center text-white"
                style={{ backgroundColor: trainer.accentColor }}
              >
                <span className="font-display text-7xl font-extrabold">{trainer.initials}</span>
                <span className="text-xs text-[#E4DAFB] mt-2">{trainer.name}</span>
              </div>
            )}
          </div>
          <div className="md:col-span-7 space-y-6">
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
              <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B10] mb-2">
                Training Philosophy
              </h2>
              <p className="text-base text-[#1B1B24] leading-relaxed italic">
                &ldquo;{trainer.philosophy}&rdquo;
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#0B0B10] mb-3">
                  Certifications
                </h3>
                <ul className="space-y-1.5 text-sm text-[#6B6F80]">
                  {trainer.certifications.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#0B0B10] mb-3">
                  Specialties
                </h3>
                <ul className="space-y-1.5 text-sm text-[#6B6F80]">
                  {trainer.specialties.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
