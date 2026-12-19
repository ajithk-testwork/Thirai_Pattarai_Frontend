import { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENTORS_DATA } from '../data/mentors';
import { useGSAPReveal } from '../hooks/useGSAPAnimation';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ResilientImage } from '../components/ui/ResilientImage';

export function MentorsPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGSAPReveal(pageRef);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* HERO */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Mentors' }]} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                  Learn From <span className="text-muted-blue">Experience</span>.
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Faculty profiles below use editable placeholders until verified mentor
                  biographies, experience, and credentials are supplied.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MENTOR PROFILE GRID */}
        <section className="bg-soft-off-white border-b border-supporting-border py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
            {MENTORS_DATA.map((mentor) => (
              <article
                key={mentor.id}
                data-gsap-reveal
                className="bg-pure-white border border-supporting-border rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="overflow-hidden rounded-sm bg-soft-off-white border border-supporting-border">
                  <ResilientImage
                    src={mentor.image}
                    alt={mentor.imageAlt}
                    className="w-full aspect-square object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs flex-1">
                  <span className="font-label text-label-sm uppercase text-muted-blue">
                    {mentor.role}
                  </span>
                  <h2 className="font-title text-headline-sm text-charcoal">{mentor.name}</h2>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {mentor.bio}
                  </p>
                </div>

                <div className="pt-gutter-md border-t border-supporting-border flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-charcoal">
                    {mentor.experience}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-body text-on-surface-muted">
                    {mentor.expertise.map((area, idx) => (
                      <Fragment key={area}>
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{area}</span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="bg-pure-white py-section-md">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Connect With Faculty
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Questions About Our Training Faculty?
              </h2>
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm font-label text-label-lg uppercase hover:bg-charcoal transition-colors whitespace-nowrap"
            >
              <span>Contact the Academy</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
