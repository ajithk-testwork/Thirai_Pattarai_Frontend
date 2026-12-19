import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { TRAINING_JOURNEY_STEPS } from '../../data/programs';
import { ResilientImage } from '../ui/ResilientImage';

export function TrainingJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('[data-timeline-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-timeline-grid]',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-timeline-step]', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-timeline-grid]',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs border-b border-supporting-border pb-gutter-lg">
          <span className="font-label text-label-md uppercase text-muted-blue">
            03 · The Training Journey
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
            From Passion to Performance.
          </h2>
        </div>

        <div data-timeline-grid className="relative">
          <div
            data-timeline-line
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-supporting-border"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-gutter-xl border-l lg:border-l-0 border-supporting-border pl-6 lg:pl-0">
            {TRAINING_JOURNEY_STEPS.map((step) => (
              <div
                key={step.number}
                data-timeline-step
                className="relative flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className={`w-10 h-10 rounded-full font-label text-label-md flex items-center justify-center relative z-10 tabular-nums ${
                      step.isFinal
                        ? 'bg-muted-blue text-pure-white'
                        : 'bg-light-blue border border-muted-blue text-muted-blue'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="font-label text-label-md uppercase text-muted-blue">
                    {step.title}
                  </span>
                </div>
                <div className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
                  <ResilientImage
                    src={step.image}
                    alt={step.imageAlt}
                    className={`w-full aspect-[4/3] object-cover ${
                      step.imageTop ? 'object-top' : ''
                    }`}
                  />
                </div>
                <p className="font-body text-body-sm text-on-surface-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
