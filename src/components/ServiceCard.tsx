import type { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="group bg-mist rounded-2xl p-10 border border-light-stone transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:border-teal hover:shadow-[0_8px_32px_rgba(26,26,26,0.06)] hover:-translate-y-1">
      <Icon className="w-8 h-8 text-teal mb-6" strokeWidth={1.5} />
      <h3 className="font-display text-[22px] text-charcoal mb-2">{title}</h3>
      <p className="text-body text-warm-gray">{description}</p>
    </div>
  );
}
