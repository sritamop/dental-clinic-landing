import { Stethoscope, Sparkles, Scan, AlignCenterHorizontal, Baby, Zap } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { ScrollReveal } from '@/components/ScrollReveal';

const services = [
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    description: 'Routine checkups, cleanings, fillings, and preventive care to keep your smile healthy for life.',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Veneers, whitening, and smile makeovers designed to enhance your natural beauty.',
  },
  {
    icon: Scan,
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacement using state-of-the-art implant technology.',
  },
  {
    icon: AlignCenterHorizontal,
    title: 'Orthodontics',
    description: 'Invisible aligners and modern braces for a straighter smile at any age.',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description: 'Gentle, child-friendly care that makes dental visits comfortable and even fun.',
  },
  {
    icon: Zap,
    title: 'Emergency Care',
    description: 'Same-day appointments for urgent dental issues. Relief when you need it most.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-pure-white section-y section-x">
      <div className="content-max">
        <ScrollReveal>
          <SectionHeader
            eyebrow="What We Offer"
            headline="Comprehensive Care\nfor Every Smile"
          />
        </ScrollReveal>

        <ScrollReveal
          className="mt-20"
          stagger={0.1}
          y={40}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
