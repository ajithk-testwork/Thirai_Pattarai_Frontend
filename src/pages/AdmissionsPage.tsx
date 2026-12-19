import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Info, Loader2 } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs';
import {
  submitAdmissionEnquiry,
  SubmissionResult,
  validateEmail,
  validatePhone,
} from '../services/enquiryService';
import { PageTransition } from '../components/ui/PageTransition';
import { Breadcrumb } from '../components/ui/Breadcrumb';

const EXPERIENCE_OPTIONS = [
  'Beginner — No prior formal training',
  'School / College Theatre Experience',
  'Short Films / Independent Stage Work',
  'Working Performer Seeking Conservatory Craft',
];

export function AdmissionsPage() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('program');
  const matchedProgram = PROGRAMS_DATA.find((p) => p.slug === initialSlug);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [interestedProgram, setInterestedProgram] = useState(
    matchedProgram
      ? `${matchedProgram.number} · ${matchedProgram.title}`
      : `${PROGRAMS_DATA[0].number} · ${PROGRAMS_DATA[0].title}`
  );
  const [previousExperience, setPreviousExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (matchedProgram) {
      setInterestedProgram(`${matchedProgram.number} · ${matchedProgram.title}`);
    }
  }, [matchedProgram]);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!validatePhone(phone)) {
      errors.phone = 'Please enter a valid 8–15 digit phone number.';
    }
    if (!validateEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const numericAge = Number(age);
    if (!age.trim() || Number.isNaN(numericAge) || numericAge < 8 || numericAge > 90) {
      errors.age = 'Please enter a valid age between 8 and 90.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitResult(null);

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const result = await submitAdmissionEnquiry({
        fullName,
        phone,
        email,
        age,
        interestedProgram,
        previousExperience,
        message,
      });
      setSubmitResult(result);
    } catch {
      setSubmitResult({
        status: 'error',
        message: 'Unable to process admission enquiry right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* HERO */}
      <section className="bg-pure-white border-b border-supporting-border py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase text-balance">
                Your Journey Into Acting{' '}
                <span className="text-muted-blue">Starts Here</span>.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Take your first step towards discovering your potential as a performer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSION ENQUIRY FORM & PLACEHOLDERS */}
      <section className="bg-pure-white py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-muted-blue">
                Admissions Information
              </span>
              <h2 className="font-display text-headline-md text-charcoal">
                Enquiry Details &amp; Guidance
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-supporting-border">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  Batch Schedule
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  [Batch Dates &amp; Timings Placeholder — Shared Upon Counselling]
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  Course Duration &amp; Fees
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  [Program Duration &amp; Fee Structure Placeholder — Provided by Academy Desk]
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-muted-blue">
                  Eligibility &amp; Audition
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  [Eligibility &amp; Audition Note Placeholder — Open to Aspiring Performers]
                </span>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 bg-soft-off-white border border-supporting-border rounded-sm p-gutter-lg md:p-gutter-xl">
            <h2 className="font-title text-headline-sm text-charcoal mb-gutter-md">
              Admission Enquiry Form
            </h2>

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="adm-name" className="font-label text-label-sm uppercase text-charcoal">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  id="adm-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  placeholder="Applicant full name"
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                />
                {fieldErrors.fullName && (
                  <span className="font-body text-xs text-error">{fieldErrors.fullName}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adm-phone" className="font-label text-label-sm uppercase text-charcoal">
                  Phone Number <span className="text-error">*</span>
                </label>
                <input
                  id="adm-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                  }}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                />
                {fieldErrors.phone && (
                  <span className="font-body text-xs text-error">{fieldErrors.phone}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adm-email" className="font-label text-label-sm uppercase text-charcoal">
                  Email <span className="text-error">*</span>
                </label>
                <input
                  id="adm-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  placeholder="applicant@example.com"
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                />
                {fieldErrors.email && (
                  <span className="font-body text-xs text-error">{fieldErrors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adm-age" className="font-label text-label-sm uppercase text-charcoal">
                  Age <span className="text-error">*</span>
                </label>
                <input
                  id="adm-age"
                  type="number"
                  min={8}
                  max={90}
                  required
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    if (fieldErrors.age) setFieldErrors((p) => ({ ...p, age: '' }));
                  }}
                  placeholder="e.g. 22"
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none tabular-nums"
                />
                {fieldErrors.age && (
                  <span className="font-body text-xs text-error">{fieldErrors.age}</span>
                )}
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="adm-program" className="font-label text-label-sm uppercase text-charcoal">
                  Interested Program <span className="text-error">*</span>
                </label>
                <select
                  id="adm-program"
                  value={interestedProgram}
                  onChange={(e) => setInterestedProgram(e.target.value)}
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                >
                  {PROGRAMS_DATA.map((prog) => {
                    const label = `${prog.number} · ${prog.title}`;
                    return (
                      <option key={prog.slug} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="adm-experience"
                  className="font-label text-label-sm uppercase text-charcoal"
                >
                  Previous Acting Experience
                </label>
                <select
                  id="adm-experience"
                  value={previousExperience}
                  onChange={(e) => setPreviousExperience(e.target.value)}
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                >
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="adm-message" className="font-label text-label-sm uppercase text-charcoal">
                  Message
                </label>
                <textarea
                  id="adm-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your interest in theatre, cinema, or preferred batch timing..."
                  className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 bg-muted-blue text-pure-white rounded-sm uppercase font-label text-label-md hover:bg-charcoal transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{isSubmitting ? 'Validating Application...' : 'Submit Admission Enquiry'}</span>
                </button>
              </div>

              {submitResult && submitResult.status === 'error' && (
                <div
                  role="alert"
                  className="sm:col-span-2 flex items-start gap-2.5 p-3.5 bg-pure-white border border-error/40 rounded-sm text-error"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="font-body text-body-sm">{submitResult.message}</p>
                </div>
              )}

              {submitResult && submitResult.status === 'integration_placeholder' && (
                <div
                  role="status"
                  className="sm:col-span-2 flex items-start gap-2.5 p-4 bg-light-blue border border-muted-blue/30 rounded-sm text-charcoal"
                >
                  <Info className="w-4 h-4 mt-0.5 text-muted-blue shrink-0" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-muted-blue">
                      Integration Ready · Validation Complete
                    </span>
                    <p className="font-body text-body-sm text-charcoal">{submitResult.message}</p>
                    {submitResult.referenceSummary && (
                      <p className="font-body text-xs text-on-surface-muted">
                        {submitResult.referenceSummary}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
