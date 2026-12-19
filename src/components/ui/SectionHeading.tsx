interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  size?: 'display' | 'headline';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  size = 'display',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  const titleClass =
    size === 'display'
      ? 'font-display text-display-md-mobile md:text-display-md text-charcoal text-balance'
      : 'font-display text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance';

  return (
    <div className={`flex flex-col gap-gutter-xs ${alignClass} ${className}`}>
      {kicker && (
        <span className="font-label text-label-md uppercase text-muted-blue">{kicker}</span>
      )}
      <h2 className={titleClass}>{title}</h2>
      {subtitle && (
        <p className="font-body text-body-md text-on-surface-muted max-w-2xl text-pretty mt-gutter-xs">
          {subtitle}
        </p>
      )}
    </div>
  );
}
