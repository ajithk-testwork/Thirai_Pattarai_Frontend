import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GALLERY_FRAMES } from '../../data/gallery';
import { useGSAPReveal } from '../../hooks/useGSAPAnimation';
import { ResilientImage } from '../ui/ResilientImage';
import { LightboxModal } from '../ui/LightboxModal';

const PREVIEW_IDS = [
  'stage-monologue-lighting',
  'cinema-screen-test',
  'character-subtext-study',
  'backstage-focus',
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  useGSAPReveal(sectionRef);

  const previewFrames = PREVIEW_IDS.map((id) =>
    GALLERY_FRAMES.find((frame) => frame.id === id)
  ).filter((frame): frame is NonNullable<typeof frame> => Boolean(frame));

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div
          data-gsap-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-supporting-border pb-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-muted-blue">
              05 · Student Gallery
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
              Moments Behind the Performance.
            </h2>
          </div>

          <Link
            to="/gallery"
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm border border-charcoal rounded-sm text-charcoal hover:bg-muted-blue hover:border-muted-blue hover:text-pure-white font-label text-label-md uppercase transition-colors w-fit whitespace-nowrap"
          >
            <span>Explore Gallery</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div data-gsap-reveal className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-start">
          {previewFrames[0] && (
            <figure className="md:col-span-5 group flex flex-col gap-gutter-xs">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white text-left cursor-pointer block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-blue"
                aria-label={`Inspect ${previewFrames[0].title}`}
              >
                <ResilientImage
                  src={previewFrames[0].image}
                  alt={previewFrames[0].imageAlt}
                  className="w-full aspect-[3/4] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </button>
              <figcaption className="flex justify-between font-label text-label-sm uppercase text-on-surface-muted pt-1">
                <span>{previewFrames[0].title}</span>
                <span className="text-muted-blue">{previewFrames[0].categoryLabel}</span>
              </figcaption>
            </figure>
          )}

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {previewFrames[1] && (
              <figure className="sm:col-span-2 group flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white text-left cursor-pointer block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-blue"
                  aria-label={`Inspect ${previewFrames[1].title}`}
                >
                  <ResilientImage
                    src={previewFrames[1].image}
                    alt={previewFrames[1].imageAlt}
                    className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>
                <figcaption className="flex justify-between font-label text-label-sm uppercase text-on-surface-muted pt-1">
                  <span>{previewFrames[1].title}</span>
                  <span className="text-muted-blue">{previewFrames[1].categoryLabel}</span>
                </figcaption>
              </figure>
            )}

            {previewFrames.slice(2, 4).map((frame, offset) => (
              <figure key={frame.id} className="group flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(offset + 2)}
                  className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white text-left cursor-pointer block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-blue"
                  aria-label={`Inspect ${frame.title}`}
                >
                  <ResilientImage
                    src={frame.image}
                    alt={frame.imageAlt}
                    className="w-full aspect-square object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>
                <figcaption className="flex justify-between font-label text-label-sm uppercase text-on-surface-muted pt-1">
                  <span>{frame.title}</span>
                  <span className="text-muted-blue">{frame.categoryLabel}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal
        frames={previewFrames}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
