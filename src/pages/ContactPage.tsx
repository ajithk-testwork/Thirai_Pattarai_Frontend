import { MapPin } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/contact';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { EnquiryForm } from '../components/ui/EnquiryForm';

export function ContactPage() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                Let&apos;s Start a <span className="text-muted-blue">Conversation</span>.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Have questions about our acting programs? Get in touch with Thirai Pattarai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS + ENQUIRY FORM */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Studio Contact Details
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Reach the Academy Desk.
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-supporting-border">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-muted-blue">Phone</span>
                <span className="font-body text-body-md text-charcoal">
                  {CONTACT_PLACEHOLDERS.phone}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-muted-blue">Email</span>
                <span className="font-body text-body-md text-charcoal">
                  {CONTACT_PLACEHOLDERS.email}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  Academy Address
                </span>
                <span className="font-body text-body-md text-charcoal">
                  {CONTACT_PLACEHOLDERS.address}
                </span>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-xs">
                <a
                  href={CONTACT_PLACEHOLDERS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors"
                >
                  Instagram
                </a>
                <span className="text-supporting-border" aria-hidden="true">
                  /
                </span>
                <a
                  href={CONTACT_PLACEHOLDERS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md uppercase text-muted-blue hover:text-charcoal transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-soft-off-white border border-supporting-border rounded-sm p-gutter-lg md:p-gutter-xl">
            <h2 className="font-title text-headline-sm text-charcoal mb-gutter-md">
              General Enquiry Form
            </h2>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* STUDIO LOCATION PLACEHOLDER */}
      <section className="bg-pure-white py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase text-muted-blue">
            Studio Location
          </span>
          <div className="bg-soft-off-white border border-supporting-border rounded-sm p-gutter-xl min-h-[260px] flex flex-col items-center justify-center text-center gap-3">
            <MapPin className="w-7 h-7 text-muted-blue" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-title text-title-lg text-charcoal">
              {CONTACT_PLACEHOLDERS.address}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted max-w-md">
              {CONTACT_PLACEHOLDERS.mapNote}
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
