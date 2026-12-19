import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROGRAMS_DATA } from '../../data/programs';
import { useGSAPReveal } from '../../hooks/useGSAPAnimation';
import { ResilientImage } from '../ui/ResilientImage';

export function Programs() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div
          data-gsap-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-supporting-border pb-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-muted-blue">
              02 · Acting Programs
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
              Discover Your Craft.
            </h2>
          </div>
          <Link
            to="/programs"
            className="group inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors w-fit whitespace-nowrap"
          >
            <span>Explore All Programs</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-gutter-xl gap-y-12">
          {PROGRAMS_DATA.slice(0, 2).map((program) => (
            <article
              key={program.slug}
              data-gsap-reveal
              className={`${program.homeColSpan} group flex flex-col gap-gutter-md pb-gutter-lg border-b border-supporting-border`}
            >
              <Link
                to={`/programs/${program.slug}`}
                className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white block"
              >
                <ResilientImage
                  src={program.image}
                  alt={program.imageAlt}
                  className={`w-full ${program.homeAspect} object-cover ${
                    program.imageTop ? 'object-top' : ''
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                />
              </Link>
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-muted-blue">
                    {program.kicker}
                  </span>
                  <h3 className="font-title text-headline-md text-charcoal">
                    <Link
                      to={`/programs/${program.slug}`}
                      className="hover:text-muted-blue transition-colors"
                    >
                      {program.title}
                    </Link>
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                    {program.shortDescription}
                  </p>
                </div>
                <Link
                  to={`/programs/${program.slug}`}
                  className="shrink-0 inline-flex items-center gap-1 font-label text-label-md uppercase text-muted-blue hover:text-charcoal pt-1 whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}

          {PROGRAMS_DATA.slice(2, 5).map((program) => (
            <article
              key={program.slug}
              data-gsap-reveal
              className={`${program.homeColSpan} group flex flex-col gap-gutter-md pb-gutter-lg border-b border-supporting-border`}
            >
              <Link
                to={`/programs/${program.slug}`}
                className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white block"
              >
                <ResilientImage
                  src={program.image}
                  alt={program.imageAlt}
                  className={`w-full ${program.homeAspect} object-cover ${
                    program.imageTop ? 'object-top' : ''
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                />
              </Link>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  {program.kicker}
                </span>
                <h3 className="font-title text-headline-sm text-charcoal">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="hover:text-muted-blue transition-colors"
                  >
                    {program.title}
                  </Link>
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {program.shortDescription}
                </p>
                <Link
                  to={`/programs/${program.slug}`}
                  className="inline-flex items-center gap-1 font-label text-label-md uppercase text-muted-blue hover:text-charcoal pt-1 w-fit whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}

          {PROGRAMS_DATA.slice(5, 6).map((program) => (
            <article
              key={program.slug}
              data-gsap-reveal
              className="md:col-span-12 group grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center pt-gutter-sm"
            >
              <Link
                to={`/programs/${program.slug}`}
                className="md:col-span-5 overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white block"
              >
                <ResilientImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
              <div className="md:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  {program.kicker}
                </span>
                <h3 className="font-title text-headline-md text-charcoal">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="hover:text-muted-blue transition-colors"
                  >
                    {program.title}
                  </Link>
                </h3>
                <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                  {program.shortDescription}
                </p>
                <Link
                  to={`/programs/${program.slug}`}
                  className="inline-flex items-center gap-1 font-label text-label-md uppercase text-muted-blue hover:text-charcoal pt-1 w-fit whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
