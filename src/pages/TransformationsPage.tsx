import { Link } from 'react-router-dom';
import { SITE, TRANSFORMATIONS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';

export function TransformationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Transformations Built on Consistency"
        subtitle="Real stories from everyday members across Austin who traded guesswork for steady coaching, sustainable nutrition, and supportive accountability."
        crumbs={[{ label: 'Transformations' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] px-5 py-4 text-xs text-[#1B1B24] leading-relaxed">
            <strong>Disclaimer:</strong> {SITE.disclaimers.resultsPhotos}
          </div>

          <div className="grid grid-cols-1 gap-8">
            {TRANSFORMATIONS.map((story) => (
              <article
                key={story.id}
                className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 bg-[#17171F]">
                  {story.image && (
                    <SafeImage
                      src={story.image}
                      alt={`${story.name} member transformation story`}
                      className="w-full h-full min-h-[260px]"
                    />
                  )}
                </div>
                <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase text-[#7C3AED]">
                    {story.program} · {story.timeline}
                  </p>
                  <h2 className="mt-1 font-display text-4xl font-extrabold uppercase text-[#0B0B10]">
                    {story.name}, {story.age} — {story.goal}
                  </h2>
                  <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed">{story.summary}</p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-[10px] bg-[#ECEEF5] p-4">
                      <p className="text-[11px] font-semibold uppercase text-[#6B6F80]">Starting Point</p>
                      <p className="text-sm font-semibold text-[#1B1B24] mt-1">{story.beforeStat}</p>
                    </div>
                    <div className="rounded-[10px] bg-[#E4DAFB]/50 p-4">
                      <p className="text-[11px] font-semibold uppercase text-[#7C3AED]">Milestone Reached</p>
                      <p className="text-sm font-semibold text-[#0B0B10] mt-1">{story.afterStat}</p>
                    </div>
                  </div>
                  <blockquote className="mt-5 text-base font-medium text-[#0B0B10] italic">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center pt-6">
            <Link
              to="/free-trial"
              className="h-12 px-8 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center violet-glow-hover"
            >
              Start Your Own Story Free
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
