import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL, FOOTER_QUICK_LINKS } from '../../data/navigation';
import { PROGRAMS_DATA } from '../../data/programs';
import { CONTACT_PLACEHOLDERS } from '../../data/contact';
import { ResilientImage } from '../ui/ResilientImage';

export function Footer() {
  return (
    <footer className="bg-charcoal text-pure-white py-section-md">
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <Link
            to="/"
            className="inline-flex items-center bg-pure-white px-3 py-1.5 rounded-sm w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-blue"
            aria-label="Thirai Pattarai Home"
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="Thirai Pattarai — Karkka Kasadara"
              className="h-10 w-auto object-contain"
              fallbackLabel="Thirai Pattarai"
            />
          </Link>
          <p className="font-body text-body-sm text-on-charcoal-muted max-w-xs">
            Contemporary Theatre &amp; Cinema Acting Academy — Karkka Kasadara.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-blue mb-gutter-xs">
            Quick Links
          </span>
          {FOOTER_QUICK_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-body text-body-sm text-pure-white hover:text-light-blue transition-colors w-fit"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-blue mb-gutter-xs">
            Programs
          </span>
          {PROGRAMS_DATA.map((prog) => (
            <Link
              key={prog.slug}
              to={`/programs/${prog.slug}`}
              className="font-body text-body-sm text-pure-white hover:text-light-blue transition-colors w-fit"
            >
              {prog.title}
            </Link>
          ))}
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-blue mb-gutter-xs">
            Studio Contact
          </span>
          <span className="font-body text-body-sm text-pure-white">
            {CONTACT_PLACEHOLDERS.phone}
          </span>
          <span className="font-body text-body-sm text-on-charcoal-muted">
            {CONTACT_PLACEHOLDERS.email}
          </span>
          <span className="font-body text-body-sm text-on-charcoal-muted">
            {CONTACT_PLACEHOLDERS.address}
          </span>
          <div className="flex items-center gap-gutter-md pt-gutter-sm">
            <a
              href={CONTACT_PLACEHOLDERS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm uppercase text-light-blue hover:text-pure-white transition-colors"
            >
              Instagram
            </a>
            <span className="text-on-charcoal-muted" aria-hidden="true">
              /
            </span>
            <a
              href={CONTACT_PLACEHOLDERS.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm uppercase text-light-blue hover:text-pure-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-pure-white/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-sm text-on-charcoal-muted">
          © 2026 Thirai Pattarai. All rights reserved.
        </span>
        <span className="font-label text-label-sm uppercase text-light-blue">Karkka Kasadara</span>
      </div>
    </footer>
  );
}
