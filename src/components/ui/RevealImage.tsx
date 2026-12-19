import { ResilientImage } from './ResilientImage';

interface RevealImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  objectPositionClass?: string;
  priority?: boolean;
  className?: string;
  hoverZoom?: boolean;
}

export function RevealImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectPositionClass = '',
  priority = false,
  className = '',
  hoverZoom = true,
}: RevealImageProps) {
  return (
    <div
      className={`overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white ${className}`}
    >
      <ResilientImage
        src={src}
        alt={alt}
        priority={priority}
        className={`w-full ${aspectClass} object-cover ${objectPositionClass} ${
          hoverZoom
            ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
            : ''
        }`}
      />
    </div>
  );
}
