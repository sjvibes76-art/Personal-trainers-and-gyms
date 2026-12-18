import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Check, Star } from 'lucide-react';
import { BLOG_POSTS, IMAGES, REVIEW_BADGES, SITE, TESTIMONIALS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';
import { useAppState } from '../context/AppContext';

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`Serving ${SITE.cityState} Since 2017`}
        title="Our Story, Standards & Community"
        subtitle="Volt Athletics was founded on a simple promise: build a gym with serious strength equipment and expert coaching that feels genuinely welcoming on day one."
        crumbs={[{ label: 'About' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10]">
                Built for Everyday Longevity
              </h2>
              <p className="text-base text-[#1B1B24] leading-relaxed">
                Most gyms force a choice between chaotic box clubs and intimidating hardcore basements. We opened on Congress Ave to unite competition-grade racks, smart small-group conditioning, and sunlit mobility work under one supportive roof.
              </p>
              <p className="text-sm text-[#6B6F80] leading-relaxed">
                Every member receives a welcoming movement screen, transparent pricing with zero surprise annual fees, and direct access to coaches holding accredited U.S. certifications ({SITE.certifications.join(', ')}).
              </p>
            </div>
            <div className="lg:col-span-6 rounded-[12px] overflow-hidden border border-[#D6DAE6] bg-[#17171F]">
              <SafeImage src={IMAGES.facilityFloor} alt="Volt Athletics Austin strength floor" className="w-full h-full min-h-[280px]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Mission & Values', text: 'Coach every human with patience, teach crisp mechanics before adding load, and celebrate consistency over perfection.' },
              { title: 'Community Involvement', text: 'Quarterly charity lift-a-thons benefiting Austin Food Bank, free teen athlete clinics, and monthly Lady Bird Lake runs.' },
              { title: 'Safety & Cleanliness', text: 'Hourly EPA-registered equipment sanitation, HEPA-filtered studio airflow, CPR-AED certified staff, and an on-floor AED unit.' },
            ].map((card) => (
              <div key={card.title} className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
                <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7 md:p-9">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-5">Local Recognition</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-[#1B1B24]">
              {[
                'Best Boutique Strength Gym — Austin Local Reader Pick',
                'Top 5% ClassPass Studio Partner (3 Years)',
                '4.9★ Google Rating Across 410+ Reviews',
                'NSCA Recognized Coaching Facility',
              ].map((award) => (
                <li key={award} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews & Proof"
        title="640+ Five-Star Member Experiences"
        subtitle="See why busy professionals, beginners, runners, and active adults across Austin call Volt Athletics their home gym."
        crumbs={[{ label: 'Reviews' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {REVIEW_BADGES.map((b) => (
              <div key={b.platform} className="rounded-[12px] bg-white border border-[#D6DAE6] p-5 text-center">
                <p className="font-display text-3xl font-extrabold text-[#0B0B10] tabular-nums">{b.rating}</p>
                <p className="text-xs font-semibold text-[#1B1B24] mt-1">{b.platform}</p>
                <p className="text-[11px] text-[#6B6F80]">{b.count}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <article key={t.name} className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 flex flex-col">
                <div className="flex items-center gap-0.5 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#7C3AED] text-[#7C3AED]" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-[#1B1B24] leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 pt-4 border-t border-[#ECEEF5]">
                  <p className="text-sm font-semibold text-[#0B0B10]">{t.name}</p>
                  <p className="text-xs text-[#6B6F80]">{t.role} · {t.platform}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-[#6B6F80] text-center">{SITE.disclaimers.results}</p>
        </div>
      </section>
    </>
  );
}

export function BlogIndexPage() {
  const { favoritePosts, toggleFavoritePost } = useAppState();
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Saved', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const posts = BLOG_POSTS.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Saved') return favoritePosts.includes(p.slug);
    return p.category === filter;
  });

  return (
    <>
      <PageHero
        eyebrow="Fitness Library"
        title="Training Guides & Practical Tips"
        subtitle="Clear, evidence-minded advice on strength training, beginner habits, mobility, and everyday nutrition. Save favorite guides to read later."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`h-9 px-4 rounded-full text-xs font-semibold transition-colors ${
                  filter === cat ? 'bg-[#7C3AED] text-white' : 'bg-[#ECEEF5] text-[#1B1B24] hover:bg-[#D6DAE6]'
                }`}
              >
                {cat === 'Saved' ? `Saved (${favoritePosts.length})` : cat}
              </button>
            ))}
          </div>

          {posts.length === 0 ? (
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-12 text-center">
              <p className="text-sm text-[#6B6F80]">No saved articles yet. Click the bookmark button on any guide to save it locally.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post) => {
                const isSaved = favoritePosts.includes(post.slug);
                return (
                  <article key={post.slug} className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col">
                    <div className="aspect-[16/9] bg-[#17171F]">
                      <SafeImage src={post.image} alt={post.title} className="w-full h-full" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-[#6B6F80]">
                          {post.category} · {post.date} · {post.readTime}
                        </p>
                        <button
                          type="button"
                          aria-label={isSaved ? `Unsave ${post.title}` : `Save ${post.title}`}
                          onClick={() => toggleFavoritePost(post.slug)}
                          className={`p-2 rounded-full transition-colors ${
                            isSaved ? 'bg-[#E4DAFB] text-[#7C3AED]' : 'text-[#6B6F80] hover:bg-[#ECEEF5]'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#7C3AED]' : ''}`} aria-hidden="true" />
                        </button>
                      </div>
                      <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#0B0B10] leading-tight">
                        <Link to={`/blog/${post.slug}`} className="hover:text-[#7C3AED] transition-colors">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`} className="mt-4 text-xs font-semibold text-[#7C3AED] hover:underline">
                        Read article &rarr;
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams();
  const { favoritePosts, toggleFavoritePost } = useAppState();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="pt-36 pb-24 max-w-[700px] mx-auto px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold uppercase text-[#0B0B10]">Article Not Found</h1>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#7C3AED] text-white text-sm font-semibold">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Blog
        </Link>
      </section>
    );
  }

  const isSaved = favoritePosts.includes(post.slug);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${post.date} · ${post.readTime}`}
        title={post.title}
        subtitle={`Written by ${post.author}, ${SITE.businessName} Coaching Team`}
        crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}
      >
        <button
          type="button"
          onClick={() => toggleFavoritePost(post.slug)}
          className={`h-10 px-5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
            isSaved ? 'bg-[#E4DAFB] text-[#0B0B10]' : 'border border-white/25 text-white hover:bg-white/10'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#7C3AED] text-[#7C3AED]' : ''}`} aria-hidden="true" />
          {isSaved ? 'Saved to Favorites' : 'Save Article'}
        </button>
      </PageHero>

      <article className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-8">
          <div className="rounded-[12px] overflow-hidden border border-[#D6DAE6] aspect-[16/9] bg-[#17171F]">
            <SafeImage src={post.image} alt={post.title} className="w-full h-full" />
          </div>
          <div className="space-y-5 text-base text-[#1B1B24] leading-relaxed">
            {post.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B10] mb-3">Key Takeaways</h2>
            <ul className="space-y-2 text-sm text-[#1B1B24]">
              {post.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-[#6B6F80]">{SITE.disclaimers.medical}</p>
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all guides
          </Link>
        </div>
      </article>
    </>
  );
}
