import type { LucideIcon } from 'lucide-react';

interface TechCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function TechCard({ icon: Icon, title, description }: TechCardProps) {
  return (
    <div className="flex items-start gap-5 bg-pure-white rounded-2xl p-8 border border-light-stone">
      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-cream border border-light-stone flex items-center justify-center">
        <Icon className="w-7 h-7 text-teal" strokeWidth={1.5} />
      </div>
      <div>
        <h3 className="font-body font-medium text-lg text-charcoal mb-1">{title}</h3>
        <p className="text-body text-warm-gray">{description}</p>
      </div>
    </div>
  );
}
