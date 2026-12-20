interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <span className="font-serif text-[32px] font-semibold leading-none tracking-wide text-espresso-950">
        The Royal Rasoi
      </span>
      <div className="mt-3 flex items-center gap-3" aria-hidden="true">
        <span className="h-px w-8 bg-gold-400/70" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
        <span className="h-px w-8 bg-gold-400/70" />
      </div>
    </div>
  );
}
