import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageSquare, Phone } from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { SITE } from '../data/siteData';

export function FloatingWidgets() {
  const { cookieChoice, setCookieChoice } = useAppState();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Desktop subtle floating actions */}
      {showTop && (
        <div className="hidden md:flex fixed right-6 bottom-6 z-40 flex-col items-end gap-2.5 no-print">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="h-10 w-10 rounded-full bg-[#17171F] text-white border border-white/15 shadow-lg inline-flex items-center justify-center hover:bg-[#0B0B10] transition-colors"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            to="/free-trial"
            className="h-11 px-5 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold shadow-xl inline-flex items-center justify-center whitespace-nowrap violet-glow-hover"
          >
            Start Free Trial
          </Link>
        </div>
      )}

      {/* Mobile compact single-bar CTA keeping combined sticky height under 15% of viewport */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0B10]/95 backdrop-blur-md border-t border-white/10 px-3 py-2 flex items-center gap-2 no-print">
        <a
          href={SITE.phoneHref}
          aria-label={`Call ${SITE.phoneDisplay}`}
          className="h-10 w-11 rounded-full bg-[#17171F] border border-white/15 text-white inline-flex items-center justify-center shrink-0"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={SITE.smsHref}
          aria-label={`Text ${SITE.phoneDisplay}`}
          className="h-10 w-11 rounded-full bg-[#17171F] border border-white/15 text-white inline-flex items-center justify-center shrink-0"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link
          to="/free-trial"
          className="flex-1 h-10 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-xs font-semibold inline-flex items-center justify-center whitespace-nowrap"
        >
          Start Free Trial
        </Link>
      </div>

      {/* Cookie consent banner */}
      {cookieChoice === null && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-16 md:bottom-6 left-4 right-4 md:right-auto md:max-w-md z-40 rounded-[12px] bg-[#17171F] text-[#F7F8FC] border border-white/15 shadow-2xl p-4 no-print"
        >
          <p className="text-xs text-[#D6DAE6] leading-relaxed">
            We use essential browser storage to save your class demo bookings and preferences. Review our{' '}
            <Link to="/legal#privacy" className="underline text-white hover:text-[#E4DAFB]">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCookieChoice('accepted')}
              className="h-9 px-4 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-xs font-semibold transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => setCookieChoice('declined')}
              className="h-9 px-4 rounded-full border border-white/20 text-[#F7F8FC] hover:bg-white/10 text-xs font-semibold transition-colors"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
