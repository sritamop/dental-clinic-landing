import { useState } from 'react';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { useScrollHeader } from '@/hooks/useScrollHeader';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#about' },
  { label: 'Technology', href: '#technology' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const scrolled = useScrollHeader(100);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
          scrolled
            ? 'bg-[rgba(255,251,245,0.9)] backdrop-blur-xl border-b border-light-stone'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full section-x flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <svg
              width="24"
              height="28"
              viewBox="0 0 24 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-teal"
            >
              <path
                d="M12 2C8.5 2 6 5 6 8C6 11 8 14 8 17C8 20 9.5 26 12 26C14.5 26 16 20 16 17C16 14 18 11 18 8C18 5 15.5 2 12 2Z"
                fill="currentColor"
                fillOpacity="0.15"
              />
              <path
                d="M12 0C7.5 0 4.5 4 4.5 8C4.5 11.5 7 14.5 7 18C7 22 9 28 12 28C15 28 17 22 17 18C17 14.5 19.5 11.5 19.5 8C19.5 4 16.5 0 12 0ZM12 25C10.5 25 9 20 9 18C9 15 6.5 12 6.5 8C6.5 5 8.5 2 12 2C15.5 2 17.5 5 17.5 8C17.5 12 15 15 15 18C15 20 13.5 25 12 25Z"
                fill="currentColor"
              />
            </svg>
            <span className="text-nav tracking-[0.12em] text-charcoal">ZENITH</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-nav text-charcoal hover:text-teal transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-teal transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] origin-center" />
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+14155550147"
              className="hidden sm:flex items-center gap-1.5 text-caption text-teal hover:text-deep-teal transition-colors"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2} />
              <span>(415) 555-0147</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden md:inline-flex items-center gap-1.5 bg-teal text-pure-white font-body font-medium text-[13px] px-6 py-2.5 rounded-full hover:bg-deep-teal transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
            >
              <Calendar className="w-3.5 h-3.5" strokeWidth={2} />
              Book Now
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-charcoal"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-cream transition-all duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-display text-3xl text-charcoal hover:text-teal transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="mt-4 inline-flex items-center gap-2 bg-teal text-pure-white font-body font-medium text-base px-8 py-3 rounded-full"
          >
            <Calendar className="w-4 h-4" strokeWidth={2} />
            Book Now
          </a>
        </nav>
      </div>
    </>
  );
}
