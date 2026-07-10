interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  light?: boolean;
}

export function SectionHeader({ eyebrow, headline, light = false }: SectionHeaderProps) {
  return (
    <div className="text-center">
      <span
        className={`text-label block mb-4 ${light ? 'text-soft-gold' : 'text-teal'}`}
      >
        {eyebrow}
      </span>
      <h2
        className={`text-h2 whitespace-pre-line ${light ? 'text-cream' : 'text-charcoal'}`}
      >
        {headline}
      </h2>
      <div
        className={`w-10 h-0.5 mx-auto mt-6 ${light ? 'bg-soft-gold' : 'bg-teal'}`}
      />
    </div>
  );
}
