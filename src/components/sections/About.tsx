import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_PHOTO_ASSETS } from '../../data/navigation';
import { useGSAPReveal } from '../../hooks/useGSAPAnimation';
import { ResilientImage } from '../ui/ResilientImage';

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          <div data-gsap-reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md uppercase text-muted-blue">
              01 · About Thirai Pattarai
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
              Acting is more than performance. It is the art of understanding people.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-muted text-pretty">
              Thirai Pattarai is a contemporary theatre and cinema acting studio built around
              disciplined craft, emotional honesty, and ensemble work. Rather than teaching
              mechanical formulas, we guide performers to observe human behaviour deeply and inhabit
              every moment with truth.
            </p>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Rooted in Indian performance traditions and modern conservatory practice, our rehearsal
              floor bridges live stage presence with the intimate precision of the cinema camera.
            </p>

            <div className="pt-gutter-md border-t border-supporting-border grid grid-cols-2 gap-gutter-lg">
              <div>
                <span className="font-label text-label-md uppercase text-muted-blue block">
                  Focus
                </span>
                <span className="font-body text-body-sm text-charcoal">
                  Theatre &amp; Cinema Acting
                </span>
              </div>
              <div>
                <span className="font-label text-label-md uppercase text-muted-blue block">
                  Ethos
                </span>
                <span className="font-body text-body-sm text-charcoal">Karkka Kasadara</span>
              </div>
            </div>

            <div className="pt-1">
              <Link
                to="/about"
                className="group inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div
            data-gsap-reveal
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-end"
          >
            <div className="sm:col-span-8 overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
              <ResilientImage
                src={STUDIO_PHOTO_ASSETS.aboutRehearsal}
                alt="Ensemble of South Indian classical performers rehearsing under stage lighting"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="sm:col-span-4 overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white">
              <ResilientImage
                src={STUDIO_PHOTO_ASSETS.aboutPortrait}
                alt="Black and white studio portrait of a South Indian classical performer in expressive posture"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
