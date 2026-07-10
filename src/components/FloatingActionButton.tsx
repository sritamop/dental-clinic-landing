import { Calendar } from 'lucide-react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';

export function FloatingActionButton() {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 1.5, ease: 'power3.out' }
    );
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      ref={ref}
      href="#contact"
      onClick={handleClick}
      className="fixed right-4 bottom-4 md:right-6 md:bottom-6 z-40 inline-flex items-center gap-2 bg-teal text-pure-white font-body font-medium text-sm px-6 py-3.5 rounded-full shadow-[0_4px_24px_rgba(61,139,139,0.4)] hover:bg-deep-teal hover:shadow-[0_6px_32px_rgba(61,139,139,0.5)] hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
    >
      <Calendar className="w-4 h-4" strokeWidth={2} />
      <span className="hidden sm:inline">Book Now</span>
    </a>
  );
}
