import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/ui/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="bg-pure-white py-section-lg border-b border-supporting-border">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg items-start">
          <span className="font-label text-label-md uppercase text-muted-blue tabular-nums">
            Error 404
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
            Page Not Found.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-lg text-pretty">
            The route you requested does not exist or may have moved. Return to the Thirai Pattarai
            home page or explore our acting programs.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-gutter-xl py-gutter-md bg-muted-blue text-pure-white rounded-sm font-label text-label-lg uppercase hover:bg-charcoal transition-colors whitespace-nowrap"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center px-gutter-xl py-gutter-md border border-charcoal text-charcoal rounded-sm font-label text-label-lg uppercase hover:border-muted-blue hover:text-muted-blue transition-colors whitespace-nowrap"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
