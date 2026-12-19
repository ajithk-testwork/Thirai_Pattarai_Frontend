import { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs';
import { useGSAPReveal } from '../hooks/useGSAPAnimation';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ResilientImage } from '../components/ui/ResilientImage';
import { AdmissionCTA } from '../components/sections/AdmissionCTA';

export function ProgramsPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGSAPReveal(pageRef);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* HEADER */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Programs' }]} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                  Find Your Way Into <span className="text-muted-blue">Acting</span>.
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Explore acting and performing arts training designed to develop your expression,
                  confidence and performance skills.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAM DOSSIERS */}
        <section
          id="program-dossiers"
          className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
        >
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
            {PROGRAMS_DATA.map((program, idx) => {
              const isEven = idx % 2 === 1;
              const isLast = idx === PROGRAMS_DATA.length - 1;

              return (
                <article
                  key={program.slug}
                  data-gsap-reveal
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center ${
                    isLast ? '' : 'pb-gutter-xl border-b border-supporting-border'
                  }`}
                >
                  <Link
                    to={`/programs/${program.slug}`}
                    className={`lg:col-span-5 overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white block group ${
                      isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    <ResilientImage
                      src={program.image}
                      alt={program.imageAlt}
                      className={`w-full aspect-[4/3] object-cover ${
                        program.imageTop ? 'object-top' : ''
                      } group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </Link>

                  <div
                    className={`lg:col-span-7 flex flex-col gap-gutter-md ${
                      isEven ? 'lg:order-1' : ''
                    }`}
                  >
                    <span className="font-label text-label-md uppercase text-muted-blue">
                      {program.kicker}
                    </span>
                    <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
                      {program.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted max-w-xl text-pretty">
                      {program.shortDescription}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-label uppercase text-on-surface-muted">
                      {program.skillsCovered.map((skill, sIdx) => (
                        <Fragment key={skill}>
                          {sIdx > 0 && <span aria-hidden="true">·</span>}
                          <span>{skill}</span>
                        </Fragment>
                      ))}
                    </div>

                    <div className="pt-1">
                      <Link
                        to={`/programs/${program.slug}`}
                        className="group inline-flex items-center gap-2 w-fit px-gutter-lg py-gutter-sm border border-charcoal rounded-sm font-label text-label-md uppercase text-charcoal hover:bg-muted-blue hover:text-pure-white hover:border-muted-blue transition-colors whitespace-nowrap"
                      >
                        <span>Learn More</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <AdmissionCTA showImage={false} kicker="Auditions Open" />
      </div>
    </PageTransition>
  );
}
