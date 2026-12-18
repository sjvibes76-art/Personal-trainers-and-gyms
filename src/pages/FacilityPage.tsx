import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { FACILITY_AMENITIES, FACILITY_EQUIPMENT, IMAGES, SITE } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/UiPrimitives';

const TOUR_ZONES = [
  { id: 'floor', label: 'Main Strength Floor', image: IMAGES.facilityFloor, caption: '10 competition power racks, calibrated plates, dumbbell runs up to 125 lb, and Concept2 erg row.' },
  { id: 'hiit', label: 'HIIT & Conditioning Studio', image: IMAGES.groupHiit, caption: 'Dark architectural lighting, acoustic baffles, kettlebells, SkiErgs, and rowing erg stations.' },
  { id: 'yoga', label: 'Yoga & Pilates Studio', image: IMAGES.yogaMobility, caption: 'Pale oak hardwood, floor-to-ceiling morning daylight, Manduka mats, and mobility blocks.' },
  { id: 'turf', label: '45-Yard Turf & Evening Zone', image: IMAGES.heroStrength, caption: 'Prowler sleds, loaded carries, trap bars, and dedicated open-gym lifting platforms.' },
];

export function FacilityPage() {
  const [zone, setZone] = useState(TOUR_ZONES[0]);

  return (
    <>
      <PageHero
        eyebrow={SITE.address}
        title="Built for Serious Training and Everyday Comfort"
        subtitle="14,500 square feet of spotless strength equipment, natural-light mobility studio, 45-yard turf lane, sauna, and validated downtown garage parking."
        crumbs={[{ label: 'Facility' }]}
      />

      <section className="py-16 md:py-24 bg-[#F7F8FC]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-20">
          {/* Interactive Virtual Tour Switcher */}
          <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10]">
                Interactive Studio Tour
              </h2>
              <div className="flex flex-wrap gap-2">
                {TOUR_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZone(z)}
                    className={`h-9 px-4 rounded-full text-xs font-semibold transition-colors ${
                      zone.id === z.id
                        ? 'bg-[#7C3AED] text-white'
                        : 'bg-[#ECEEF5] text-[#1B1B24] hover:bg-[#D6DAE6]'
                    }`}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-[12px] overflow-hidden bg-white border border-[#D6DAE6]">
              <div className="aspect-[16/9] max-h-[520px] w-full bg-[#17171F]">
                <SafeImage src={zone.image} alt={zone.label} className="w-full h-full" />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10]">{zone.label}</h3>
                  <p className="text-sm text-[#6B6F80] mt-0.5">{zone.caption}</p>
                </div>
                <Link
                  to="/free-trial"
                  className="h-10 px-5 rounded-full bg-[#0B0B10] text-white text-xs font-semibold inline-flex items-center justify-center whitespace-nowrap shrink-0"
                >
                  Book In-Person Tour
                </Link>
              </div>
            </div>
          </div>

          {/* Equipment list */}
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10] mb-8">
              Equipment Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FACILITY_EQUIPMENT.map((group) => (
                <div key={group.category} className="rounded-[12px] bg-white border border-[#D6DAE6] p-7">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0B0B10] mb-4">
                    {group.category}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#1B1B24]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="rounded-[12px] bg-[#ECEEF5] border border-[#D6DAE6] p-7 md:p-10">
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#0B0B10] mb-8">
              Amenities &amp; Comforts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACILITY_AMENITIES.map((a) => (
                <div key={a.title} className="rounded-[12px] bg-white border border-[#D6DAE6] p-5">
                  <h3 className="text-base font-bold text-[#0B0B10]">{a.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6B6F80] leading-relaxed">{a.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
