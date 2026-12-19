import { FormEvent, useState } from 'react';
import { AlertCircle, Info, Loader2 } from 'lucide-react';
import { PROGRAMS_DATA } from '../../data/programs';
import {
  submitContactEnquiry,
  SubmissionResult,
  validateEmail,
  validatePhone,
} from '../../services/enquiryService';

interface EnquiryFormProps {
  defaultProgram?: string;
}

export function EnquiryForm({ defaultProgram }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interestedProgram, setInterestedProgram] = useState(
    defaultProgram || `${PROGRAMS_DATA[0].number} · ${PROGRAMS_DATA[0].title}`
  );
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);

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
    if (!interestedProgram) {
      errors.interestedProgram = 'Please select a program of interest.';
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
      const result = await submitContactEnquiry({
        fullName,
        phone,
        email,
        interestedProgram,
        message,
      });
      setSubmitResult(result);
    } catch {
      setSubmitResult({
        status: 'error',
        message: 'Unable to process enquiry right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="font-label text-label-sm uppercase text-charcoal">
          Full Name <span className="text-error">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: '' }));
          }}
          placeholder="Your full name"
          className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
        />
        {fieldErrors.fullName && (
          <span className="font-body text-xs text-error">{fieldErrors.fullName}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-phone" className="font-label text-label-sm uppercase text-charcoal">
          Phone Number <span className="text-error">*</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }));
          }}
          placeholder="+91 98XXX XXXXX"
          className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
        />
        {fieldErrors.phone && (
          <span className="font-body text-xs text-error">{fieldErrors.phone}</span>
        )}
      </div>

      <div className="sm:col-span-2 flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="font-label text-label-sm uppercase text-charcoal">
          Email Address <span className="text-error">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
          }}
          placeholder="you@example.com"
          className="w-full px-gutter-md py-3 bg-pure-white text-charcoal border border-supporting-border rounded-sm font-body text-body-sm focus:border-muted-blue focus:ring-1 focus:ring-muted-blue focus:outline-none"
        />
        {fieldErrors.email && (
          <span className="font-body text-xs text-error">{fieldErrors.email}</span>
        )}
      </div>

      <div className="sm:col-span-2 flex flex-col gap-1.5">
        <label htmlFor="contact-program" className="font-label text-label-sm uppercase text-charcoal">
          Interested Program <span className="text-error">*</span>
        </label>
        <select
          id="contact-program"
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
        <label htmlFor="contact-message" className="font-label text-label-sm uppercase text-charcoal">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your questions or interest in acting and theatre..."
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
          <span>{isSubmitting ? 'Validating Enquiry...' : 'Submit Enquiry'}</span>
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
  );
}
