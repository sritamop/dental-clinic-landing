import { ScanFace, Cpu, Waves, Shield } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { TechCard } from '@/components/TechCard';
import { ScrollReveal } from '@/components/ScrollReveal';

const technologies = [
  {
    icon: ScanFace,
    title: '3D Digital Imaging',
    description: 'Precise diagnostics with minimal radiation exposure using our advanced CBCT scanner.',
  },
  {
    icon: Cpu,
    title: 'CAD/CAM Technology',
    description: 'Same-day crowns and restorations crafted with digital precision in our in-house lab.',
  },
  {
    icon: Waves,
    title: 'Laser Dentistry',
    description: 'Gentle, precise treatments with faster healing and reduced discomfort.',
  },
  {
    icon: Shield,
    title: 'Sedation Options',
    description: 'Nitrous oxide and oral sedation for a completely anxiety-free experience.',
  },
];

export function TechnologySection() {
  return (
    <section id="technology" className="bg-mist section-y section-x">
      <div className="content-max">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Our Technology"
            headline="Technology That\nSets Us Apart"
          />
        </ScrollReveal>

        <ScrollReveal
          className="mt-20"
          stagger={0.12}
          scale={0.95}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech) => (
              <TechCard
                key={tech.title}
                icon={tech.icon}
                title={tech.title}
                description={tech.description}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
