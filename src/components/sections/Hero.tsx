import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { STUDIO_PHOTO_ASSETS } from '../../data/navigation';
import { ResilientImage } from '../ui/ResilientImage';
import { MagneticButton } from '../ui/MagneticButton';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 1. TOP: Eyebrow enters from top
      tl.from('[data-hero-top]', {
        y: -24,
        opacity: 0,
        duration: 0.65,
        clearProps: 'transform,opacity',
      })
        // 2. LEFT: Main heading enters from left
        .from(
          '[data-hero-left]',
          {
            x: -44,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        // 3. RIGHT: Stage photography enters from right
        .from(
          '[data-hero-right]',
          {
            x: 44,
            opacity: 0,
            duration: 0.9,
            clearProps: 'transform,opacity',
          },
          '-=0.75'
        )
        // 4. BOTTOM: Description, CTAs, and scroll cue enter from bottom
        .from(
          '[data-hero-bottom]',
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        );
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} id="hero" className="bg-pure-white border-b border-supporting-border">
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl py-section-md lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div
              data-hero-top
              className="inline-flex items-center px-3 py-1.5 bg-light-blue w-fit rounded-sm"
            >
              <span className="font-label text-label-md uppercase text-muted-blue">
                Thirai Pattarai | Acting &amp; Performing Arts
              </span>
            </div>

            <h1
              data-hero-left
              className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance"
            >
              Not Just An Actor.{' '}
              <span className="text-muted-blue block mt-gutter-xs">Become The Story.</span>
            </h1>

            <p
              data-hero-bottom
              className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-lg text-pretty"
            >
              Discover your voice, explore your emotions and transform your passion into powerful
              performances.
            </p>

            <div data-hero-bottom className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <MagneticButton>
                <Link
                  to="/programs"
                  className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm uppercase font-label text-label-lg hover:bg-charcoal transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Explore Programs</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-pure-white text-charcoal border border-charcoal rounded-sm uppercase font-label text-label-lg hover:bg-soft-off-white hover:border-muted-blue hover:text-muted-blue transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Join the Academy
              </Link>
            </div>

            <div data-hero-bottom className="pt-gutter-md hidden lg:flex items-center gap-2 text-on-surface-muted">
              <ArrowDown className="w-3.5 h-3.5 text-muted-blue" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase">Scroll to explore</span>
            </div>
          </div>

          <div data-hero-right className="lg:col-span-6">
            <figure className="relative">
              <div className="overflow-hidden rounded-sm shadow-[0_24px_48px_-16px_rgba(34,37,43,0.16)] border border-supporting-border bg-soft-off-white">
                <ResilientImage
                  src={STUDIO_PHOTO_ASSETS.heroStage}
                  alt="South Indian classical stage performer illuminated against a dark theatre backdrop"
                  priority
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>
              <figcaption className="mt-gutter-md flex items-center justify-between text-on-surface-muted border-t border-supporting-border pt-gutter-sm">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  Stage &amp; Cinema Craft
                </span>
                <span className="font-body text-body-sm">Tamil Theatre &amp; Performance</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
