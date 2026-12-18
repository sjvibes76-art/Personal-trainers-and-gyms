import { useState } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { EVENTS, SHOP_ITEMS, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { BrandLogo } from '../components/BrandLogo';
import { formatCurrencyUSD, validateEmail } from '../utils/calculators';

export function ShopPage() {
  const [inquiredItem, setInquiredItem] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Display Only · Front Desk Pickup"
        title="Volt Gear & Everyday Fuel"
        subtitle="Browse apparel, insulated bottles, and third-party tested supplements available inside our Austin lobby. No online checkout—just ask our front desk team."
        crumbs={[{ label: 'Shop' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
          {inquiredItem && (
            <div role="status" className="rounded-[12px] bg-[#E4DAFB] border border-[#7C3AED]/30 p-4 flex items-center gap-3 text-sm text-[#0B0B10]">
              <CheckCircle2 className="h-5 w-5 text-[#7C3AED] shrink-0" aria-hidden="true" />
              <span>
                <strong>{inquiredItem}</strong> is noted as display-only. Stop by the front desk at {SITE.addressStreet} to check current sizes or stock.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SHOP_ITEMS.map((item) => (
              <article key={item.id} className="rounded-[12px] bg-white border border-[#D6DAE6] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-[#0B0B10] flex flex-col items-center justify-center p-6 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#7C3AED] mb-3" strokeWidth={1.5} aria-hidden="true" />
                  <p className="font-display text-2xl font-bold uppercase text-white">{item.name}</p>
                  <p className="text-xs text-[#D6DAE6]/80 mt-1">{item.sizes}</p>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs text-[#6B6F80]">{item.category}</p>
                    <p className="font-display text-2xl font-extrabold text-[#0B0B10] tabular-nums">
                      {formatCurrencyUSD(item.price)}
                    </p>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#0B0B10]">{item.name}</h2>
                  <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed flex-1">{item.description}</p>
                  <button
                    type="button"
                    onClick={() => setInquiredItem(item.name)}
                    className="mt-5 h-10 rounded-full bg-[#0B0B10] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-colors"
                  >
                    Ask at Front Desk
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function EventsPage() {
  const [selected, setSelected] = useState(EVENTS[0].title);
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
        eyebrow="Community Calendar"
        title="Events, Workshops & Challenges"
        subtitle="Build momentum together through seasonal 6-week accountability challenges, technique clinics, and weekend community meetups around Austin."
        crumbs={[{ label: 'Events & Challenges' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EVENTS.map((ev) => (
              <article key={ev.id} className="rounded-[12px] bg-white border border-[#D6DAE6] p-6 flex flex-col">
                <p className="text-xs font-semibold uppercase text-[#7C3AED]">{ev.type}</p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase text-[#0B0B10] leading-tight">
                  {ev.title}
                </h2>
                <p className="mt-2 text-xs text-[#6B6F80] tabular-nums">
                  {ev.date} · {ev.time}
                </p>
                <p className="mt-3 text-sm text-[#6B6F80] leading-relaxed flex-1">{ev.description}</p>
                <div className="mt-4 pt-3 border-t border-[#ECEEF5] text-xs space-y-1">
                  <p className="font-semibold text-[#0B0B10]">{ev.price}</p>
                  <p className="text-[#6B6F80]">{ev.spots}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(ev.title);
                    setDone(false);
                    document.getElementById('event-rsvp-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-5 h-10 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-xs font-semibold"
                >
                  Register Interest
                </button>
              </article>
            ))}
          </div>

          <div id="event-rsvp-form" className="max-w-xl mx-auto rounded-[12px] bg-white border border-[#D6DAE6] p-7 md:p-9">
            {!done ? (
              <>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">Event Registration</h2>
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="ev-sel" className="block text-xs font-medium text-[#1B1B24] mb-1">Select Event</label>
                    <select id="ev-sel" value={selected} onChange={(e) => setSelected(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] bg-white text-sm">
                      {EVENTS.map((ev) => <option key={ev.id}>{ev.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ev-name" className="block text-xs font-medium text-[#1B1B24] mb-1">Full Name</label>
                    <input id="ev-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  <div>
                    <label htmlFor="ev-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Email</label>
                    <input id="ev-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                  </div>
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button type="submit" className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold">
                    Reserve Spot
                  </button>
                  <p className="text-[11px] text-[#6B6F80] text-center">{SITE.disclaimers.healthFormNotice}</p>
                </form>
              </>
            ) : (
              <div className="py-5 text-center space-y-2">
                <CheckCircle2 className="h-11 w-11 text-[#7C3AED] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">RSVP Logged</h2>
                <p className="text-sm text-[#6B6F80]">
                  Saved locally for {name} — {selected}. No email was sent in demo mode.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const GIFT_OPTIONS = [
  { label: '$50 Gift Pass', value: '$50' },
  { label: '$100 Gift Pass', value: '$100' },
  { label: '1 Month Plus', value: '$169' },
  { label: '3 PT Sessions', value: '$315' },
];

export function GiftPassesPage() {
  const [selected, setSelected] = useState(GIFT_OPTIONS[1]);
  const [recipient, setRecipient] = useState('Jamie');
  const [sender, setSender] = useState('Alex');
  const [message, setMessage] = useState('Wishing you strong workouts and great energy this year!');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [previewed, setPreviewed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) return setError('Enter a valid recipient email for the demo preview.');
    setError('');
    setPreviewed(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Demo Preview · No Real Payment"
        title="Give the Gift of Strength"
        subtitle="Preview a digital Volt Athletics gift pass for birthdays, holidays, or milestone celebrations. This page is a non-billing demo."
        crumbs={[{ label: 'Gift Passes' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1100px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 rounded-[12px] bg-white border border-[#D6DAE6] p-7">
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10] mb-5">
              Customize Gift Pass
            </h2>
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {GIFT_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSelected(opt)}
                  className={`h-12 px-4 rounded-[12px] border text-sm font-semibold transition-colors ${
                    selected.label === opt.label
                      ? 'border-[#7C3AED] bg-[#E4DAFB]/50 text-[#0B0B10]'
                      : 'border-[#D6DAE6] hover:border-[#0B0B10]/30 text-[#1B1B24]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gp-rec" className="block text-xs font-medium text-[#1B1B24] mb-1">To</label>
                  <input id="gp-rec" value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                </div>
                <div>
                  <label htmlFor="gp-sen" className="block text-xs font-medium text-[#1B1B24] mb-1">From</label>
                  <input id="gp-sen" value={sender} onChange={(e) => setSender(e.target.value)} className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="gp-email" className="block text-xs font-medium text-[#1B1B24] mb-1">Recipient Email (demo)</label>
                <input id="gp-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="friend@example.com" className="w-full h-11 px-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
              </div>
              <div>
                <label htmlFor="gp-msg" className="block text-xs font-medium text-[#1B1B24] mb-1">Personal Message</label>
                <textarea id="gp-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3.5 rounded-[12px] border border-[#D6DAE6] text-sm" />
              </div>
              {error && <p className="text-xs font-medium text-red-600">{error}</p>}
              <button type="submit" className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold">
                Save Demo Gift Preview
              </button>
              <p className="text-[11px] text-[#6B6F80] text-center">
                Demo only—no payment is processed and no gift card is emailed.
              </p>
            </form>
            {previewed && (
              <p className="mt-4 text-xs font-semibold text-[#7C3AED] text-center">
                Demo gift card preview updated for {recipient}. Purchase live passes at the front desk.
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6F80] mb-3">
              Live Card Preview (Demo)
            </p>
            <div className="rounded-[16px] bg-gradient-to-br from-[#0B0B10] via-[#17171F] to-[#261447] text-white p-8 shadow-2xl border border-white/15 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <BrandLogo variant="light" linkTo={null} />
                <span className="font-display text-3xl font-extrabold text-[#E4DAFB] tabular-nums">
                  {selected.value}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#D6DAE6]/70">Gift Pass · {selected.label}</p>
                <p className="mt-2 text-lg font-medium leading-snug text-white">
                  &ldquo;{message || 'Stronger Every Day.'}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#D6DAE6]">
                <span>To: <strong className="text-white">{recipient || 'Recipient'}</strong></span>
                <span>From: <strong className="text-white">{sender || 'Friend'}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
