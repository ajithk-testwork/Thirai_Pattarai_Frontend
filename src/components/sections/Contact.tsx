import { CONTACT_PLACEHOLDERS } from '../../data/contact';
import { EnquiryForm } from '../ui/EnquiryForm';

export function Contact() {
  return (
    <section id="contact" className="bg-pure-white py-section-md lg:py-section-lg">
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-muted-blue">
              Studio Contact
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Begin a Conversation.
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
          <h3 className="font-title text-headline-sm text-charcoal mb-gutter-md">Enquiry Form</h3>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
