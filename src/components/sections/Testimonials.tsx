import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, User } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/testimonials';

export function Testimonials() {
  const [storyIndex, setStoryIndex] = useState(0);
  const current = TESTIMONIALS_DATA[storyIndex];

  return (
    <section
      id="stories"
      className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-muted-blue">
              06 · Student Testimonials
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Stories from the Stage.
            </h2>
            <div className="flex items-center gap-gutter-sm pt-gutter-sm">
              <button
                id="story-prev"
                type="button"
                onClick={() =>
                  setStoryIndex(
                    (prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length
                  )
                }
                aria-label="Previous student story"
                className="w-10 h-10 rounded-full border border-supporting-border flex items-center justify-center text-charcoal hover:bg-muted-blue hover:border-muted-blue hover:text-pure-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                id="story-next"
                type="button"
                onClick={() => setStoryIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length)}
                aria-label="Next student story"
                className="w-10 h-10 rounded-full border border-supporting-border flex items-center justify-center text-charcoal hover:bg-muted-blue hover:border-muted-blue hover:text-pure-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-label text-label-sm text-on-surface-muted pl-2 tabular-nums">
                {String(storyIndex + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS_DATA.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 bg-soft-off-white border border-supporting-border rounded-sm p-gutter-lg md:p-gutter-xl min-h-[260px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-gutter-lg w-full"
              >
                <blockquote className="font-title text-headline-md text-charcoal text-balance">
                  {current.quote}
                </blockquote>
                <div className="flex items-center gap-gutter-md">
                  <div
                    className="w-14 h-14 rounded-full bg-light-blue border border-muted-blue/30 flex items-center justify-center text-muted-blue shrink-0"
                    aria-hidden="true"
                  >
                    <User className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-charcoal">{current.name}</span>
                    <span className="font-label text-label-md uppercase text-muted-blue">
                      {current.course}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
