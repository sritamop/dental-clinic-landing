import { SectionHeader } from '@/components/SectionHeader';
import { TestimonialCard } from '@/components/TestimonialCard';
import { ScrollReveal } from '@/components/ScrollReveal';

const testimonials = [
  {
    quote: 'The most comfortable dental experience I\'ve ever had. Dr. Chen explained every step, and the results exceeded my expectations.',
    name: 'Emily R.',
    role: 'Marketing Director',
    image: `${import.meta.env.BASE_URL}images/testimonial-1.jpg`,
  },
  {
    quote: 'I used to dread dentist appointments. Zenith changed that completely — the atmosphere is calming, and the team is incredibly gentle.',
    name: 'Marcus T.',
    role: 'Software Engineer',
    image: `${import.meta.env.BASE_URL}images/testimonial-2.jpg`,
  },
  {
    quote: 'My smile transformation was life-changing. The attention to detail and follow-up care made all the difference.',
    name: 'Priya S.',
    role: 'Entrepreneur',
    image: `${import.meta.env.BASE_URL}images/testimonial-3.jpg`,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-charcoal section-y section-x">
      <div className="content-max">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Patient Stories"
            headline="Words From\nOur Patients"
            light
          />
        </ScrollReveal>

        <ScrollReveal
          className="mt-16"
          stagger={0.15}
          y={30}
        >
          <div
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {/* Spacer for centering on desktop */}
            <div className="hidden lg:block flex-shrink-0 w-[calc((100%-720px)/2)]" />
            {testimonials.map((t) => (
              <TestimonialCard
                key={t.name}
                quote={t.quote}
                name={t.name}
                role={t.role}
                image={t.image}
              />
            ))}
            {/* Spacer for centering on desktop */}
            <div className="hidden lg:block flex-shrink-0 w-[calc((100%-720px)/2)]" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
