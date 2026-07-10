interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  image: string;
}

export function TestimonialCard({ quote, name, role, image }: TestimonialCardProps) {
  return (
    <div className="min-w-[360px] md:min-w-[360px] w-[85vw] md:w-auto bg-[rgba(255,251,245,0.05)] border border-[rgba(255,251,245,0.1)] rounded-2xl p-10 scroll-snap-align-center">
      <span className="font-display text-5xl text-soft-gold opacity-40 leading-none block -mb-2">
        &ldquo;
      </span>
      <p className="text-body-large text-cream mt-2">{quote}</p>
      <div className="flex items-center gap-4 mt-8">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="font-body font-medium text-sm text-cream">{name}</p>
          <p className="text-caption text-warm-gray">{role}</p>
        </div>
      </div>
    </div>
  );
}
