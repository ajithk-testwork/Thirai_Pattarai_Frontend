import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_PHOTO_ASSETS } from '../data/navigation';
import { useGSAPReveal } from '../hooks/useGSAPAnimation';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ResilientImage } from '../components/ui/ResilientImage';

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Authentic Expression',
    copy: 'Moving past rehearsed mannerisms to discover truthful emotional impulse grounded in real human behaviour.',
  },
  {
    number: '02',
    title: 'Emotional Understanding',
    copy: 'Studying empathy, subtext, and inner conflict so performers inhabit a character’s perspective without judgment.',
  },
  {
    number: '03',
    title: 'Confidence',
    copy: 'Cultivating poise through disciplined breath, physical alignment, and supportive ensemble practice on the floor.',
  },
  {
    number: '04',
    title: 'Creativity',
    copy: 'Encouraging curiosity, improvisation, and courageous artistic choices across stage and screen forms.',
  },
  {
    number: '05',
    title: 'Performing Arts',
    copy: 'Honouring the craft of live Tamil theatre alongside the intimate precision required by contemporary cinema.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Observation',
    description:
      'Training attention toward everyday human rhythm, posture, speech cadence, and unspoken emotion.',
  },
  {
    number: '02',
    title: 'Expression',
    description:
      'Channeling internal understanding clearly through voice, breath, stillness, and physical form.',
  },
  {
    number: '03',
    title: 'Practice',
    description:
      'Refining craft through structured scene work, partner listening, and honest mentor feedback.',
  },
  {
    number: '04',
    title: 'Performance',
    description:
      'Bringing lived truth before live audiences and cinema lenses with composure and ensemble presence.',
  },
];

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGSAPReveal(pageRef);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* HERO */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-20">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                <div className="inline-flex items-center px-3 py-1.5 bg-light-blue w-fit rounded-sm">
                  <span className="font-label text-label-md uppercase text-muted-blue">
                    Our Story
                  </span>
                </div>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                  Discover the Artist <span className="text-muted-blue">Within</span>.
                </h1>
                <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-lg text-pretty">
                  A Tamil Nadu-based contemporary acting and performing arts studio dedicated to
                  craft, ensemble discipline, and honest human storytelling.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white shadow-[0_24px_48px_-16px_rgba(34,37,43,0.12)]">
                  <ResilientImage
                    src={STUDIO_PHOTO_ASSETS.aboutRehearsal}
                    alt="Ensemble of South Indian classical performers on a lit theatre stage"
                    priority
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: WHO WE ARE */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div data-gsap-reveal className="lg:col-span-4 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                01 · Who We Are
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                A Rehearsal Space Built Around Craft.
              </h2>
            </div>

            <div
              data-gsap-reveal
              className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-xl"
            >
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Thirai Pattarai exists to nurture thoughtful, expressive performers across theatre
                and cinema. Guided by the Tamil ethos of <em className="not-italic text-charcoal font-medium">Karkka Kasadara</em>—learning thoroughly and without flaw—our studio approaches acting as a lifelong discipline of observation, empathy, and physical readiness.
              </p>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Rather than offering shortcuts or mechanical dialogue delivery, our sessions invite
                students into an open ensemble floor where voice, body, and emotional truth are
                trained together with patience and rigour.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 03: OUR PHILOSOPHY */}
        <section className="bg-soft-off-white border-b border-supporting-border py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
            <div data-gsap-reveal className="flex flex-col gap-gutter-xs border-b border-supporting-border pb-gutter-lg">
              <span className="font-label text-label-md uppercase text-muted-blue">
                02 · Our Philosophy
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
                Principles That Shape the Performer.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  data-gsap-reveal
                  className="bg-pure-white border border-supporting-border rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-md text-muted-blue tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-title text-headline-sm text-charcoal">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {pillar.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: OUR APPROACH */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
            <div data-gsap-reveal className="flex flex-col gap-gutter-xs border-b border-supporting-border pb-gutter-lg">
              <span className="font-label text-label-md uppercase text-muted-blue">
                03 · Our Approach
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Observation · Expression · Practice · Performance
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
              {APPROACH_STEPS.map((step) => (
                <div
                  key={step.number}
                  data-gsap-reveal
                  className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-supporting-border"
                >
                  <span className="font-label text-label-md uppercase text-muted-blue tabular-nums">
                    {step.number} · {step.title}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: THEATRE AND CINEMA */}
        <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div data-gsap-reveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
                <ResilientImage
                  src={STUDIO_PHOTO_ASSETS.heroStage}
                  alt="South Indian classical stage performer under dark theatrical lighting"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white sm:mt-8">
                <ResilientImage
                  src={STUDIO_PHOTO_ASSETS.aboutPortrait}
                  alt="Black and white studio study of a South Indian performer in physical pose"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
            </div>

            <div data-gsap-reveal className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md uppercase text-muted-blue">
                04 · Theatre &amp; Cinema
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Where Live Stage Command Meets Cinema Precision.
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Theatre builds vocal reach, spatial command, and uninterrupted presence before a
                live audience. Cinema demands micro-level stillness, eyeline accuracy, and truth
                within the intimate frame of the lens.
              </p>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                At Thirai Pattarai, both mediums reinforce each other—giving performers the grounded
                stamina of stage discipline and the nuanced clarity of screen acting.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 06: CTA */}
        <section className="bg-pure-white py-section-md lg:py-section-lg">
          <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Begin Training
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Ready to Discover Your Potential?
              </h2>
            </div>

            <Link
              to="/programs"
              className="group inline-flex items-center gap-2 px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm font-label text-label-lg uppercase hover:bg-charcoal transition-colors whitespace-nowrap"
            >
              <span>Explore Our Programs</span>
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
