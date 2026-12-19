import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  GALLERY_FILTER_OPTIONS,
  GALLERY_FRAMES,
  GalleryCategory,
} from '../data/gallery';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ResilientImage } from '../components/ui/ResilientImage';
import { LightboxModal } from '../components/ui/LightboxModal';
import { AdmissionCTA } from '../components/sections/AdmissionCTA';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredFrames = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_FRAMES;
    return GALLERY_FRAMES.filter((frame) => frame.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      {/* GALLERY HEADER */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                Life Behind The <span className="text-muted-blue">Performance</span>.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Illustrative South Indian theatre, rehearsal, and acting workshop frames. Click any
                photograph to inspect in full screen.
              </p>
            </div>
          </div>

          <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md border-t border-supporting-border">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Gallery categories"
            >
              {GALLERY_FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(option.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-gutter-lg py-gutter-sm rounded-sm font-label text-label-md uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-muted-blue text-pure-white'
                        : 'border border-supporting-border text-charcoal hover:border-muted-blue hover:text-muted-blue'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
              {filteredFrames.length} {filteredFrames.length === 1 ? 'Frame' : 'Frames'}
            </span>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC MASONRY GALLERY */}
      <section
        id="gallery-grid"
        className="bg-pure-white py-section-md lg:py-section-lg border-b border-supporting-border"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          {filteredFrames.map((frame, index) => (
            <motion.figure
              key={frame.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`group ${frame.colSpan} flex flex-col gap-gutter-xs ${
                frame.extraPaddingTop ? 'pt-gutter-md' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="overflow-hidden rounded-sm border border-supporting-border bg-soft-off-white text-left cursor-pointer block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-blue"
                aria-label={`Open ${frame.title} in lightbox`}
              >
                <ResilientImage
                  src={frame.image}
                  alt={frame.imageAlt}
                  className={`w-full ${frame.heightClass} object-cover ${
                    frame.imageTop ? 'object-top' : ''
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                />
              </button>
              <figcaption className="flex items-center justify-between pt-1 gap-2">
                <span className="font-title text-title-md text-charcoal truncate">
                  {frame.title}
                </span>
                <span className="font-label text-label-sm uppercase text-muted-blue shrink-0">
                  {frame.categoryLabel}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <AdmissionCTA showImage={false} kicker="Auditions Open" />

      <LightboxModal
        frames={filteredFrames}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </PageTransition>
  );
}
