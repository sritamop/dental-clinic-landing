import { Instagram, Facebook, Linkedin } from 'lucide-react';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#about' },
  { label: 'Technology', href: '#technology' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'General Dentistry', href: '#services' },
  { label: 'Cosmetic Dentistry', href: '#services' },
  { label: 'Implants', href: '#services' },
  { label: 'Orthodontics', href: '#services' },
  { label: 'Pediatric Care', href: '#services' },
  { label: 'Emergency', href: '#services' },
];

export function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-cream">
      <div className="content-max section-x pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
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
              <span className="text-nav tracking-[0.12em] text-cream">ZENITH</span>
            </div>
            <p className="text-caption text-warm-gray mb-5">Modern Dental Care</p>
            <div className="flex items-center gap-5">
              <a href="#" className="text-warm-gray hover:text-cream transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="#" className="text-warm-gray hover:text-cream transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="#" className="text-warm-gray hover:text-cream transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-medium text-sm text-cream mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-[14px] text-warm-gray hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-medium text-sm text-cream mb-4">Treatments</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-[14px] text-warm-gray hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-medium text-sm text-cream mb-4">Get in Touch</h4>
            <div className="space-y-2.5 text-[14px] text-warm-gray">
              <p>128 Harbor Drive, Suite 300<br />San Francisco, CA 94111</p>
              <p>
                <a href="tel:+14155550147" className="hover:text-cream transition-colors">
                  (415) 555-0147
                </a>
              </p>
              <p>
                <a href="mailto:hello@zenithdental.com" className="hover:text-cream transition-colors">
                  hello@zenithdental.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[rgba(255,251,245,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption text-warm-gray">
            2024 Zenith Dental. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-caption text-warm-gray">
            <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
