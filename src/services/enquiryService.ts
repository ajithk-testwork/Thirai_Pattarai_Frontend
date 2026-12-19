export interface ContactEnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  interestedProgram: string;
  message: string;
}

export interface AdmissionEnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  age: string;
  interestedProgram: string;
  previousExperience: string;
  message: string;
}

export interface SubmissionResult {
  status: 'integration_placeholder' | 'error';
  message: string;
  referenceSummary?: string;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

/**
 * Integration-ready submission handler.
 * Replace the placeholder delay below with your production API call
 * (e.g., fetch('/api/enquiries', { method: 'POST', ... })) when a backend endpoint is connected.
 */
export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (!payload.fullName.trim() || !validatePhone(payload.phone) || !validateEmail(payload.email)) {
    return {
      status: 'error',
      message: 'Please complete all required fields with valid contact details.',
    };
  }

  return {
    status: 'integration_placeholder',
    message:
      'Validation passed. Submission integration placeholder active — connect a backend enquiry endpoint to dispatch this request.',
    referenceSummary: `Prepared enquiry for ${payload.fullName.trim()} (${payload.interestedProgram}).`,
  };
}

/**
 * Integration-ready admission submission handler.
 * Replace with your production admissions API endpoint when connected.
 */
export async function submitAdmissionEnquiry(
  payload: AdmissionEnquiryPayload
): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 750));

  const parsedAge = Number(payload.age);
  if (
    !payload.fullName.trim() ||
    !validatePhone(payload.phone) ||
    !validateEmail(payload.email) ||
    Number.isNaN(parsedAge) ||
    parsedAge < 8 ||
    parsedAge > 90
  ) {
    return {
      status: 'error',
      message: 'Please ensure all required fields and applicant age are valid.',
    };
  }

  return {
    status: 'integration_placeholder',
    message:
      'Validation passed. Admission integration placeholder active — connect your backend admissions endpoint to store and confirm applications.',
    referenceSummary: `Prepared admission dossier for ${payload.fullName.trim()} (${payload.interestedProgram}).`,
  };
}
