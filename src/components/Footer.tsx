import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../data/siteData';
import { validateEmail } from '../utils/calculators';

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B0B10] text-[#F7F8FC] pt-16 pb-10 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#D6DAE6] leading-relaxed max-w-xs">
              {SITE.tagline} Strength training, small-group classes, recovery, and nationwide online coaching from {SITE.cityState}.
            </p>
            <div className="space-y-2 text-sm text-[#D6DAE6]">
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white transition-colors">
                <MapPin className="h-4 w-4 text-[#7C3AED] mt-0.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE.address}</span>
              </a>
              <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-white transition-colors tabular-nums">
                <Phone className="h-4 w-4 text-[#7C3AED] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a href={SITE.emailHref} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-[#7C3AED] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>
            </div>
            <div className="text-xs text-[#D6DAE6]/80 pt-1">
              <p>{SITE.hours.weekdays}</p>
              <p>{SITE.hours.weekends}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">Training</h3>
            <ul className="space-y-2.5 text-sm text-[#D6DAE6]">
              <li><Link to="/programs" className="hover:text-white transition-colors">All Programs</Link></li>
              <li><Link to="/personal-training" className="hover:text-white transition-colors">Personal Training</Link></li>
              <li><Link to="/schedule" className="hover:text-white transition-colors">Class Schedule</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Memberships</Link></li>
              <li><Link to="/online-coaching" className="hover:text-white transition-colors">Online Coaching</Link></li>
              <li><Link to="/tools" className="hover:text-white transition-colors">Calculators</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">Studio</h3>
            <ul className="space-y-2.5 text-sm text-[#D6DAE6]">
              <li><Link to="/trainers" className="hover:text-white transition-colors">Coaches</Link></li>
              <li><Link to="/transformations" className="hover:text-white transition-colors">Transformations</Link></li>
              <li><Link to="/facility" className="hover:text-white transition-colors">Facility Tour</Link></li>
              <li><Link to="/nutrition" className="hover:text-white transition-colors">Nutrition</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link to="/gift-passes" className="hover:text-white transition-colors">Gift Passes</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Front Desk Shop</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-2">
                Weekly Training Tips
              </h3>
              <p className="text-sm text-[#D6DAE6] mb-3">
                Get free beginner workouts, mobility tips, and challenge dates.
              </p>
              {!subscribed ? (
                <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for training tips
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@example.com"
                    className="flex-1 h-11 px-4 rounded-full bg-[#17171F] border border-white/15 text-sm text-white placeholder:text-[#D6DAE6]/50 focus:border-[#7C3AED] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-full bg-[#7C3AED] hover:bg-[#6528D1] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              ) : (
                <div className="inline-flex items-center gap-2 text-sm text-[#E4DAFB]">
                  <CheckCircle2 className="h-4 w-4 text-[#7C3AED] shrink-0" aria-hidden="true" />
                  <span>Confirmed locally—no email was sent (demo mode).</span>
                </div>
              )}
              {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#D6DAE6]/70 mb-2">
                Credentials
              </p>
              <p className="text-xs text-[#D6DAE6] leading-relaxed">
                {SITE.certifications.join(' · ')}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#D6DAE6]/70 mb-2">
                Connect
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#D6DAE6]">
                {SITE.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {social.name}
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 border-b border-white/10 space-y-2 text-[11px] text-[#D6DAE6]/75 leading-relaxed">
          <p>{SITE.disclaimers.medical}</p>
          <p>{SITE.disclaimers.results}</p>
          <p>{SITE.disclaimers.membership}</p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D6DAE6]/75">
          <p>&copy; {new Date().getFullYear()} {SITE.businessName}. All rights reserved. Austin, TX.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/legal#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/legal#terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/legal#membership-terms" className="hover:text-white transition-colors">Membership Terms</Link>
            <Link to="/legal#waiver" className="hover:text-white transition-colors">Liability Waiver</Link>
            <Link to="/legal#health-safety" className="hover:text-white transition-colors">Health &amp; Safety</Link>
            <Link to="/legal#ccpa" className="hover:text-white transition-colors">CCPA Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
