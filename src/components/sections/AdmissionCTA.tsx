import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_PHOTO_ASSETS } from '../../data/navigation';
import { ResilientImage } from '../ui/ResilientImage';

interface AdmissionCTAProps {
  kicker?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  to?: string;
  showImage?: boolean;
}

export function AdmissionCTA({
  kicker = '07 · Admissions',
  heading = 'Your Story Starts Here.',
  description = 'Take the first step towards discovering the performer within you.',
  buttonLabel = 'Apply for Admission',
  to = '/admissions',
  showImage = true,
}: AdmissionCTAProps) {
  if (!showImage) {
    return (
      <section className="bg-pure-white py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-muted-blue">{kicker}</span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal uppercase">
              {heading}
            </h2>
          </div>
          <Link
            to={to}
            className="group inline-flex items-center gap-2 px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm font-label text-label-lg uppercase hover:bg-charcoal transition-colors whitespace-nowrap"
          >
            <span>{buttonLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      id="admissions"
      className="bg-pure-white border-b border-supporting-border py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-muted-blue">{kicker}</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
            {heading}
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-xl text-pretty">
            {description}
          </p>
          <div className="pt-gutter-sm">
            <Link
              to={to}
              className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm uppercase font-label text-label-lg hover:bg-charcoal transition-colors duration-200 whitespace-nowrap"
            >
              <span>{buttonLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
          <ResilientImage
            src={STUDIO_PHOTO_ASSETS.ctaStage}
            alt="Two Tamil stage actors performing under dramatic theatre spotlights"
            className="w-full aspect-[4/3] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
