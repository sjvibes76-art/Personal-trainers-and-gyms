import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MEMBERSHIP_TIERS, PLAN_COMPARISON_ROWS, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { formatCurrencyUSD } from '../utils/calculators';

type TermKey = 'monthly' | 'six' | 'twelve';

export function PricingPage() {
  const [term, setTerm] = useState<TermKey>('monthly');

  const getPrice = (tier: (typeof MEMBERSHIP_TIERS)[number]) => {
    if (term === 'six') return tier.sixMonthPrice;
    if (term === 'twelve') return tier.twelveMonthPrice;
    return tier.monthlyPrice;
  };

  return (
    <>
      <PageHero
        eyebrow="Memberships & Pricing"
        title="Straightforward Pricing. No Hidden Fees."
        subtitle="Choose flexible month-to-month access or save with a 6- or 12-month commitment. All rates listed in USD."
        crumbs={[{ label: 'Memberships & Pricing' }]}
      >
        <div
          role="group"
          aria-label="Billing term options"
          className="inline-flex items-center p-1 rounded-full bg-[#17171F] border border-white/15 gap-1"
        >
          {[
            { id: 'monthly' as TermKey, label: 'Month-to-Month' },
            { id: 'six' as TermKey, label: '6 Months' },
            { id: 'twelve' as TermKey, label: '12 Months' },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setTerm(option.id)}
              className={`h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                term === option.id
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#D6DAE6] hover:text-white'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-20">
          {/* 3 Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-[12px] bg-white p-7 flex flex-col border ${
                  tier.popular ? 'border-[#7C3AED] shadow-lg' : 'border-[#D6DAE6]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                    {tier.name}
                  </h2>
                  {tier.popular && (
                    <span className="text-xs font-semibold uppercase text-[#7C3AED]">Most Popular</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#6B6F80]">{tier.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold text-[#0B0B10] tabular-nums">
                    {formatCurrencyUSD(getPrice(tier))}
                  </span>
                  <span className="text-sm text-[#6B6F80]">/ month</span>
                </div>
                <p className="text-xs text-[#6B6F80] mt-1 tabular-nums">
                  Enrollment fee: {tier.enrollmentFee === 0 ? '$0' : formatCurrencyUSD(tier.enrollmentFee)} ·{' '}
                  {term === 'monthly' ? 'Cancel with 30 days notice' : term === 'six' ? '6-month term' : '12-month term'}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#1B1B24] flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/free-trial"
                  className={`mt-8 h-12 rounded-full text-sm font-semibold inline-flex items-center justify-center transition-colors ${
                    tier.popular
                      ? 'bg-[#7C3AED] hover:bg-[#6528D1] text-white violet-glow-hover'
                      : 'bg-[#0B0B10] hover:bg-[#17171F] text-white'
                  }`}
                >
                  Start {tier.name} Free Trial
                </Link>
              </div>
            ))}
          </div>

          {/* Day Passes & Discounts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                Day &amp; Visitor Passes
              </h2>
              <div className="mt-4 divide-y divide-[#D6DAE6] text-sm">
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Single Day Open Gym Pass</span>
                  <span className="font-bold text-[#0B0B10] tabular-nums">$25</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Drop-In Group Class (Strength / HIIT)</span>
                  <span className="font-bold text-[#0B0B10] tabular-nums">$28</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Drop-In Yoga or Pilates Class</span>
                  <span className="font-bold text-[#0B0B10] tabular-nums">$24</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">7-Day Visiting Athlete Pass</span>
                  <span className="font-bold text-[#0B0B10] tabular-nums">$65</span>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B0B10]">
                Community Discounts
              </h2>
              <p className="mt-2 text-sm text-[#6B6F80] leading-relaxed">
                Show a valid ID at the front desk during signup to apply these monthly savings:
              </p>
              <div className="mt-4 divide-y divide-[#D6DAE6] text-sm">
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Active Military, Veterans &amp; First Responders</span>
                  <span className="font-bold text-[#7C3AED]">15% Off</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Full-Time College Students</span>
                  <span className="font-bold text-[#7C3AED]">15% Off</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Active Adults (Ages 60+)</span>
                  <span className="font-bold text-[#7C3AED]">15% Off</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-medium text-[#1B1B24]">Household Add-On (2nd Member)</span>
                  <span className="font-bold text-[#7C3AED]">10% Off</span>
                </div>
              </div>
            </div>
          </div>

          {/* Compare Plans Table */}
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10] mb-6">
              Compare Plans
            </h2>
            <div className="overflow-x-auto rounded-[12px] bg-white border border-[#D6DAE6]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0B0B10] text-white">
                  <tr>
                    <th className="py-4 px-5 font-semibold">Feature</th>
                    <th className="py-4 px-5 font-semibold">Basic</th>
                    <th className="py-4 px-5 font-semibold text-[#E4DAFB]">Plus</th>
                    <th className="py-4 px-5 font-semibold">Elite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEEF5]">
                  {PLAN_COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 px-5 font-medium text-[#1B1B24]">{row.feature}</td>
                      <td className="py-3.5 px-5 text-[#6B6F80] tabular-nums">{row.basic}</td>
                      <td className="py-3.5 px-5 text-[#0B0B10] font-medium tabular-nums">{row.plus}</td>
                      <td className="py-3.5 px-5 text-[#0B0B10] tabular-nums">{row.elite}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Editable Billing Terms */}
          <div className="rounded-[12px] bg-white border border-[#D6DAE6] p-6 md:p-8 space-y-2 text-sm text-[#6B6F80] leading-relaxed">
            <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">
              Enrollment, Billing &amp; Cancellation Terms
            </h3>
            <p>{SITE.disclaimers.membership}</p>
            <p>
              Month-to-month plans require 30 days written notice to cancel. Annual maintenance fee is $0.
              See full terms on our{' '}
              <Link to="/legal#membership-terms" className="text-[#7C3AED] font-medium underline">
                Membership Terms &amp; Cancellation Policy
              </Link>{' '}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
