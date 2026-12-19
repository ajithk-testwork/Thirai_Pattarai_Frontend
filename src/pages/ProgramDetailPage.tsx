import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ResilientImage } from '../components/ui/ResilientImage';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROGRAMS_DATA.findIndex((p) => p.slug === slug);
  const program = currentIndex >= 0 ? PROGRAMS_DATA[currentIndex] : undefined;

  if (!program) {
    return (
      <PageTransition>
        <section className="bg-pure-white py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg items-start">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Programs', to: '/programs' },
                { label: 'Not Found' },
              ]}
            />
            <h1 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
              Program Not Found.
            </h1>
            <p className="font-body text-body-md text-on-surface-muted max-w-lg">
              The requested training program could not be located. Return to our programs directory
              to explore all six studio tracks.
            </p>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-gutter-lg py-gutter-sm bg-muted-blue text-pure-white rounded-sm font-label text-label-md uppercase hover:bg-charcoal transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Programs</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const prevProgram = PROGRAMS_DATA[(currentIndex - 1 + PROGRAMS_DATA.length) % PROGRAMS_DATA.length];
  const nextProgram = PROGRAMS_DATA[(currentIndex + 1) % PROGRAMS_DATA.length];

  return (
    <PageTransition>
      {/* PROGRAM HERO */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Programs', to: '/programs' },
                { label: program.title },
              ]}
            />
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Programs</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-muted-blue">
                {program.kicker}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md text-charcoal uppercase text-balance">
                {program.title}
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-muted text-pretty">
                {program.introduction}
              </p>

              <div className="pt-gutter-sm">
                <Link
                  to={`/admissions?program=${encodeURIComponent(program.slug)}`}
                  className="group inline-flex items-center gap-2 px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm font-label text-label-lg uppercase hover:bg-charcoal transition-colors whitespace-nowrap"
                >
                  <span>Apply for This Program</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
                <ResilientImage
                  src={program.image}
                  alt={program.imageAlt}
                  priority
                  className={`w-full aspect-[4/3] object-cover ${
                    program.imageTop ? 'object-top' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + LEARNING OBJECTIVES + SKILLS */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Program Overview
              </span>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-muted text-pretty">
                {program.overview}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-supporting-border">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Learning Objectives
              </span>
              <ul className="flex flex-col gap-gutter-md">
                {program.learningObjectives.map((objective, idx) => (
                  <li key={objective} className="flex items-start gap-3">
                    <span className="font-label text-label-sm text-muted-blue tabular-nums pt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-body text-body-md text-charcoal">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-lg border-t border-supporting-border">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Training Approach
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {program.trainingApproach}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg bg-soft-off-white border border-supporting-border rounded-sm p-gutter-lg md:p-gutter-xl">
            <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-supporting-border">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Skills Covered
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {program.skillsCovered.map((skill) => (
                  <li key={skill} className="font-body text-body-sm text-charcoal">
                    · {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Course Information
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  Duration
                </span>
                <span className="font-body text-body-sm text-charcoal">
                  {program.courseInfoPlaceholders.duration}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  Schedule
                </span>
                <span className="font-body text-body-sm text-charcoal">
                  {program.courseInfoPlaceholders.schedule}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  Eligibility
                </span>
                <span className="font-body text-body-sm text-charcoal">
                  {program.courseInfoPlaceholders.eligibility}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  Fee Details
                </span>
                <span className="font-body text-body-sm text-charcoal">
                  {program.courseInfoPlaceholders.fee}
                </span>
              </div>
            </div>

            <Link
              to={`/admissions?program=${encodeURIComponent(program.slug)}`}
              className="group inline-flex items-center justify-center gap-2 w-full px-gutter-lg py-3.5 bg-muted-blue text-pure-white rounded-sm font-label text-label-md uppercase hover:bg-charcoal transition-colors mt-gutter-xs"
            >
              <span>Apply for Admission</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </aside>
        </div>
      </section>

      {/* PREV / NEXT PROGRAM NAVIGATION */}
      <section className="bg-pure-white py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <Link
            to={`/programs/${prevProgram.slug}`}
            className="group inline-flex items-center gap-2 font-label text-label-md uppercase text-charcoal hover:text-muted-blue transition-colors"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Previous: {prevProgram.title}</span>
          </Link>

          <Link
            to={`/programs/${nextProgram.slug}`}
            className="group inline-flex items-center gap-2 font-label text-label-md uppercase text-charcoal hover:text-muted-blue transition-colors"
          >
            <span>Next: {nextProgram.title}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
