import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../data/siteData';

const PRIMARY_LINKS = [
  { label: 'Programs', to: '/programs' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Trainers', to: '/trainers' },
];

const MORE_LINKS = [
  { label: 'Personal Training', to: '/personal-training' },
  { label: 'Online Coaching', to: '/online-coaching' },
  { label: 'Transformations', to: '/transformations' },
  { label: 'Facility Tour', to: '/facility' },
  { label: 'Nutrition & Wellness', to: '/nutrition' },
  { label: 'Calculators & Plan', to: '/tools' },
  { label: 'Events & Challenges', to: '/events' },
  { label: 'Gift Passes', to: '/gift-passes' },
  { label: 'Shop (Display)', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Blog & Tips', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isDarkHero = location.pathname === '/' || !scrolled;
  const headerTone = scrolled
    ? 'bg-[#0B0B10]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
    : isDarkHero
    ? 'bg-[#0B0B10]/80 backdrop-blur-sm border-b border-white/5'
    : 'bg-[#0B0B10] border-b border-white/10';

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${headerTone}`}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <BrandLogo variant="light" />

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-white border-[#7C3AED]'
                    : 'text-[#D6DAE6] border-transparent hover:text-white hover:border-[#7C3AED]/60'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#D6DAE6] hover:text-white whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors"
            >
              Explore
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-[340px] rounded-[12px] bg-[#17171F] border border-white/10 shadow-2xl p-3 grid grid-cols-2 gap-1"
              >
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-[8px] text-xs font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? 'bg-[#7C3AED] text-white'
                          : 'text-[#D6DAE6] hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D6DAE6] hover:text-white whitespace-nowrap shrink-0 transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#7C3AED]" strokeWidth={1.75} aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <Link
            to="/free-trial"
            className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold whitespace-nowrap shrink-0 violet-glow-hover"
          >
            Start Free Trial
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0B0B10] overflow-y-auto border-t border-white/10 px-5 py-6 z-50">
          <div className="flex flex-col gap-2 pb-6 border-b border-white/10">
            <Link
              to="/free-trial"
              className="w-full h-12 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold inline-flex items-center justify-center"
            >
              Start Free Trial
            </Link>
            <a
              href={SITE.phoneHref}
              className="w-full h-11 rounded-full border border-white/15 text-[#F7F8FC] text-sm font-medium inline-flex items-center justify-center gap-2 tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </a>
          </div>

          <div className="py-5 grid grid-cols-1 gap-1">
            {[{ label: 'Home', to: '/' }, ...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                    isActive ? 'bg-[#7C3AED] text-white' : 'text-[#D6DAE6] hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-[#D6DAE6]/80 space-y-1">
            <p>{SITE.hours.weekdays}</p>
            <p>{SITE.hours.weekends}</p>
            <p>{SITE.address}</p>
          </div>
        </div>
      )}
    </header>
  );
}
