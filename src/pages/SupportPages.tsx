import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { CAREERS, FAQS, LEGAL_SECTIONS, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { validateEmail, validatePhone } from '../utils/calculators';

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Answers Before Your First Visit"
        subtitle="Everything beginners and returning lifters ask about memberships, cancelling or freezing, equipment, personal training, and safety."
        crumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7F8FC] transition-colors"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#7C3AED]">{item.category}</p>
                    <h2 className="text-base font-semibold text-[#0B0B10] mt-0.5">{item.q}</h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-[#6B6F80] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#6B6F80] leading-relaxed border-t border-[#ECEEF5] pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  const [role, setRole] = useState(CAREERS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
        eyebrow="Join the Coaching Team"
        title="Build Your Career at Volt Athletics"
        subtitle="We hire thoughtful, dependable coaches and hospitality leaders who love helping everyday Texans feel strong and welcomed."
        crumbs={[{ label: 'Careers' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1100px] mx-auto px-5 md:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREERS.map((job) => (
              <article key={job.title} className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 flex flex-col">
                <p className="text-xs text-[#7C3AED] font-semibold">{job.type} · {job.location}</p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#0B0B10]">{job.title}</h2>
                <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">{job.summary}</p>
                <ul className="mt-4 pt-3 border-t border-[#ECEEF5] space-y-1 text-xs text-[#1B1B24]">
                  {job.requirements.map((r) => <li key={r}>· {r}</li>)}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setRole(job.title);
                    setDone(false);
                    document.getElementById('careers-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-5 h-10 rounded-full bg-[#0B0B10] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-colors"
                >
                  Apply for Role
                </button>
              </article>
            ))}
          </div>

          <div id="careers-form" className="max-w-xl mx-auto rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            {!done ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Quick Application</h2>
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="c-role" className="block text-xs font-medium text-[#1B1B24] mb-1">Position</label>
                    <select id="c-role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                      {CAREERS.map((j) => <option key={j.title}>{j.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-[#1B1B24] mb-1">Full Name</label>
                    <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Email</label>
                    <input id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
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
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Application Saved</h2>
                <p className="text-sm text-[#6B6F80]">Saved locally for {name} ({role}). No email was sent in demo mode.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Memberships');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!validateEmail(email)) return setError('Please enter a valid email.');
    if (phone && !validatePhone(phone)) return setError('Please enter a valid U.S. phone number.');
    if (!message.trim()) return setError('Please enter a short message.');
    setError('');
    setDone(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Visit or Reach Out"
        title="Contact Volt Athletics"
        subtitle="Call, text, email, or stop by Congress Ave in downtown Austin. Validated 2-hour parking is right behind the building."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-7 space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Hours &amp; Location</h2>
              <div className="space-y-3 text-sm text-[#1B1B24]">
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-[#7C3AED]">
                  <MapPin className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{SITE.address}</span>
                </a>
                <a href={SITE.phoneHref} className="flex items-center gap-2.5 hover:text-[#7C3AED] tabular-nums">
                  <Phone className="h-4 w-4 text-[#7C3AED] shrink-0" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
                <a href={SITE.emailHref} className="flex items-center gap-2.5 hover:text-[#7C3AED]">
                  <Mail className="h-4 w-4 text-[#7C3AED] shrink-0" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </div>
              <div className="pt-3 border-t border-[#ECEEF5] text-sm text-[#6B6F80] space-y-1">
                <p>{SITE.hours.weekdays}</p>
                <p>{SITE.hours.weekends}</p>
              </div>
              <p className="text-xs text-[#6B6F80] leading-relaxed">{SITE.parkingInfo}</p>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a href={SITE.phoneHref} className="h-10 px-5 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-xs font-semibold inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Call Now
                </a>
                <a href={SITE.smsHref} className="h-10 px-5 rounded-full bg-[#0B0B10] hover:bg-[#17171F] text-white text-xs font-semibold inline-flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Text Us
                </a>
              </div>
            </div>

            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[12px] bg-[#17171F] text-white border border-white/10 p-8 text-center hover:border-[#7C3AED] transition-colors"
            >
              <MapPin className="h-8 w-8 text-[#7C3AED] mx-auto mb-2" aria-hidden="true" />
              <p className="font-display text-2xl font-bold uppercase">420 Congress Ave, Austin</p>
              <p className="text-xs text-[#D6DAE6] mt-1">Open in Google Maps &rarr;</p>
            </a>
          </div>

          <div className="lg:col-span-7 rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            {!done ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Send a Message</h2>
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-name" className="block text-xs font-medium text-[#1B1B24] mb-1">Full Name</label>
                      <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                    </div>
                    <div>
                      <label htmlFor="ct-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Email</label>
                      <input id="ct-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-phone" className="block text-xs font-medium text-[#1B1B24] mb-1">Phone (optional)</label>
                      <input id="ct-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 123-4567" className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm tabular-nums" />
                    </div>
                    <div>
                      <label htmlFor="ct-topic" className="block text-xs font-medium text-[#1B1B24] mb-1">Interested In</label>
                      <select id="ct-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                        <option>Memberships</option>
                        <option>Free 7-Day Trial</option>
                        <option>Personal Training</option>
                        <option>Group Classes</option>
                        <option>Online Coaching</option>
                        <option>General Question</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ct-msg" className="block text-xs font-medium text-[#1B1B24] mb-1">Message</label>
                    <textarea id="ct-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                    <p className="mt-1 text-[11px] text-[#6B6F80]">{SITE.disclaimers.healthFormNotice}</p>
                  </div>
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button type="submit" className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold violet-glow-hover">
                    Send Message
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Message Saved</h2>
                <p className="text-sm text-[#6B6F80]">
                  Thank you, {name}. Your note about {topic} was logged in demo mode (no email was sent).
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies & Notices"
        title="Legal & Member Agreements"
        subtitle="Sample privacy, CCPA, membership terms, cancellation guidelines, waiver outline, and health & safety policy for U.S. visitors."
        crumbs={[{ label: 'Legal' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1100px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3">
            <nav aria-label="Legal sections" className="sticky top-24 space-y-1.5 text-sm">
              {LEGAL_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block py-1.5 text-[#6B6F80] hover:text-[#7C3AED] transition-colors"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-8">
            {LEGAL_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-8 space-y-3"
              >
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">{sec.title}</h2>
                {sec.body.map((p) => (
                  <p key={p} className="text-sm text-[#6B6F80] leading-relaxed">{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="min-h-[75vh] bg-[#0B0B10] text-white pt-32 pb-20 flex items-center">
      <div className="max-w-xl mx-auto px-5 text-center space-y-5">
        <p className="font-display text-8xl font-extrabold text-[#7C3AED] leading-none tabular-nums">404</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold uppercase">Page Not Found</h1>
        <p className="text-sm text-[#D6DAE6] leading-relaxed">
          That page must be out on a recovery walk. Jump back to one of our main sections below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="h-11 px-6 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center">
            Home
          </Link>
          <Link to="/programs" className="h-11 px-6 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold inline-flex items-center">
            Programs
          </Link>
          <Link to="/contact" className="h-11 px-6 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold inline-flex items-center">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
