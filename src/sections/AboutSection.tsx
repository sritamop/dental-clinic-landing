import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Happy Patients' },
  { value: 50, suffix: '+', label: '5-Star Reviews' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image slide in from left
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Content slide in from right
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Stats counter animation
      statRefs.current.forEach((statEl, index) => {
        if (!statEl) return;
        const target = stats[index].value;

        gsap.fromTo(
          { val: 0 },
          { val: 0 },
          {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
            onUpdate: function () {
              const current = Math.round(this.targets()[0].val);
              if (statEl) {
                statEl.textContent = current.toLocaleString() + stats[index].suffix;
              }
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-cream section-y section-x"
    >
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className={reduced ? '' : 'opacity-0'}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/clinic-interior.jpg`}
              alt="Modern dental clinic interior with warm wood tones and natural light"
              className="w-full rounded-2xl shadow-[0_20px_60px_rgba(26,26,26,0.08)] aspect-[4/5] object-cover"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className={`lg:pl-8 ${reduced ? '' : 'opacity-0'}`}
          >
            <span className="text-label text-teal block mb-4">
              Our Practice
            </span>
            <h2 className="text-h2 text-charcoal whitespace-pre-line mb-6">
              A Team Dedicated{"\n"}to Your Comfort
            </h2>
            <p className="text-body-large text-warm-gray mb-10">
              Led by Dr. Sarah Chen, Zenith Dental brings together decades of clinical expertise with a genuine passion for patient care. Our modern facility combines cutting-edge technology with a warm, welcoming environment — because we believe exceptional dentistry should never feel clinical.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 lg:gap-12 mb-10">
              {stats.map((stat, index) => (
                <div key={stat.label}>
                  <span
                    ref={(el) => { statRefs.current[index] = el; }}
                    className="font-display text-4xl text-charcoal block"
                  >
                    {reduced ? `${stat.value}${stat.suffix}` : '0'}
                  </span>
                  <span className="text-caption text-warm-gray">{stat.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#team"
              className="inline-flex items-center gap-2 text-teal text-body hover:underline transition-all"
            >
              Meet Our Team
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
