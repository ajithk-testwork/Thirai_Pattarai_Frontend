import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENTORS_DATA } from '../../data/mentors';
import { useGSAPReveal } from '../../hooks/useGSAPAnimation';
import { ResilientImage } from '../ui/ResilientImage';

export function Mentors() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  const leadMentor = MENTORS_DATA.find((m) => m.isLead) || MENTORS_DATA[0];
  const secondaryMentors = MENTORS_DATA.filter((m) => m.id !== leadMentor.id);

  return (
    <section
      ref={sectionRef}
      id="mentors"
      className="bg-soft-off-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div
          data-gsap-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-supporting-border pb-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-muted-blue">
              04 · Faculty &amp; Mentors
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
              Learn from Experience.
            </h2>
          </div>

          <Link
            to="/mentors"
            className="group inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors w-fit whitespace-nowrap"
          >
            <span>View All Mentors</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <article
            data-gsap-reveal
            className="lg:col-span-6 bg-pure-white border border-supporting-border rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="overflow-hidden rounded-sm bg-soft-off-white">
              <ResilientImage
                src={leadMentor.image}
                alt={leadMentor.imageAlt}
                className="w-full aspect-square object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                {leadMentor.role}
              </span>
              <h3 className="font-title text-headline-md text-charcoal">{leadMentor.name}</h3>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {leadMentor.bio}
              </p>
              <span className="font-label text-label-sm uppercase text-on-surface-muted pt-gutter-xs">
                {leadMentor.experience}
              </span>
            </div>
          </article>

          <div className="lg:col-span-6 flex flex-col gap-gutter-xl">
            {secondaryMentors.map((mentor) => (
              <article
                key={mentor.id}
                data-gsap-reveal
                className="bg-pure-white border border-supporting-border rounded-sm grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <div
                  className={`sm:col-span-5 bg-soft-off-white ${
                    mentor.reverseOrder ? 'sm:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={mentor.image}
                    alt={mentor.imageAlt}
                    className="w-full h-full min-h-64 object-cover object-top"
                  />
                </div>
                <div
                  className={`sm:col-span-7 p-gutter-lg flex flex-col justify-center gap-gutter-xs ${
                    mentor.reverseOrder ? 'sm:order-1' : ''
                  }`}
                >
                  <span className="font-label text-label-md uppercase text-muted-blue">
                    {mentor.role}
                  </span>
                  <h3 className="font-title text-headline-sm text-charcoal">{mentor.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {mentor.bio}
                  </p>
                  <span className="font-label text-label-sm uppercase text-on-surface-muted pt-gutter-xs">
                    {mentor.experience}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
