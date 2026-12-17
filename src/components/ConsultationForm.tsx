import {FormEvent, useState} from 'react';
import {CheckCircle2, AlertCircle} from 'lucide-react';
import {PrimaryButton} from './PrimaryButton';

interface FormState {
  name: string;
  email: string;
  country: string;
  businessType: '' | 'e-commerce' | 'IT services' | 'other';
  hasUsCompany: '' | 'Yes' | 'No';
  helpNeeded: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  country: '',
  businessType: '',
  hasUsCompany: '',
  helpNeeded: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ConsultationForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.country.trim()) {
      next.country = 'Please enter your country of residence.';
    }
    if (!form.businessType) {
      next.businessType = 'Please select your type of business.';
    }
    if (!form.hasUsCompany) {
      next.hasUsCompany = 'Please select Yes or No.';
    }
    if (!form.helpNeeded.trim()) {
      next.helpNeeded = 'Please let us know what you need help with.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          country: form.country.trim(),
          businessType: form.businessType,
          hasUsCompany: form.hasUsCompany,
          helpNeeded: form.helpNeeded.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ||
            'Something went wrong while sending your request. Please try again.'
        );
        return;
      }

      setSubmittedId(data.id || 'confirmed');
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(
        'Unable to reach the server right now. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#FFFFFF] border border-[#10B981] rounded-2xl p-7 sm:p-10 shadow-[0_22px_48px_-24px_rgba(6,78,59,0.25)]"
      >
        <div className="w-11 h-11 rounded-xl bg-[#E6F0E9] text-[#064E3B] flex items-center justify-center mb-5">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#073B32]">
          Consultation request received
        </h2>
        <p className="mt-3 text-[15px] text-[#202923] leading-relaxed max-w-lg">
          Thank you for reaching out to Novera Tax. Your consultation details have been recorded for review by Yasir Riaz, CPA.
        </p>
        <p className="mt-2 font-mono text-[12px] text-[#68756D] tabular-nums">
          Reference: {submittedId}
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="text-[14px] font-semibold text-[#064E3B] hover:text-[#073B32] underline underline-offset-4 decoration-[#D6B36A]"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#073B32] bg-[#FAF7F0]/55 placeholder:text-[#68756D]/65 transition-colors focus:outline-none focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#064E3B]/20 ${
      hasError
        ? 'border-red-600 focus:border-red-600'
        : 'border-[#E2DBD0] focus:border-[#064E3B]'
    }`;

  return (
    <form
      name="consultation"
      method="POST"
      data-netlify="true"
      noValidate
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-[#D6B36A]/45 rounded-2xl p-6 sm:p-10 space-y-6 shadow-[0_24px_52px_-24px_rgba(7,59,50,0.16)]"
    >
      <input type="hidden" name="form-name" value="consultation" />

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-[14px]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* 1. Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-[14px] font-semibold text-[#073B32] mb-1.5"
        >
          Name <span className="text-[#8D6E32]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={inputClass(Boolean(errors.name))}
          placeholder="Your full name"
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1.5 text-[13px] text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      {/* 2. Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="block text-[14px] font-semibold text-[#073B32] mb-1.5"
        >
          Email <span className="text-[#8D6E32]">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value})}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={inputClass(Boolean(errors.email))}
          placeholder="you@company.com"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1.5 text-[13px] text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      {/* 3. Country of residence */}
      <div>
        <label
          htmlFor="contact-country"
          className="block text-[14px] font-semibold text-[#073B32] mb-1.5"
        >
          Country of residence <span className="text-[#8D6E32]">*</span>
        </label>
        <input
          id="contact-country"
          name="country"
          type="text"
          autoComplete="country-name"
          required
          value={form.country}
          onChange={(e) => setForm({...form, country: e.target.value})}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={errors.country ? 'contact-country-error' : undefined}
          className={inputClass(Boolean(errors.country))}
          placeholder="e.g. Pakistan, United Kingdom, United Arab Emirates"
        />
        {errors.country && (
          <p id="contact-country-error" className="mt-1.5 text-[13px] text-red-700">
            {errors.country}
          </p>
        )}
      </div>

      {/* 4. Type of business */}
      <div>
        <label
          htmlFor="contact-business-type"
          className="block text-[14px] font-semibold text-[#073B32] mb-1.5"
        >
          Type of business <span className="text-[#8D6E32]">*</span>
        </label>
        <select
          id="contact-business-type"
          name="businessType"
          required
          value={form.businessType}
          onChange={(e) =>
            setForm({
              ...form,
              businessType: e.target.value as FormState['businessType'],
            })
          }
          aria-invalid={Boolean(errors.businessType)}
          aria-describedby={
            errors.businessType ? 'contact-business-type-error' : undefined
          }
          className={inputClass(Boolean(errors.businessType))}
        >
          <option value="">Select type of business</option>
          <option value="e-commerce">e-commerce</option>
          <option value="IT services">IT services</option>
          <option value="other">other</option>
        </select>
        {errors.businessType && (
          <p
            id="contact-business-type-error"
            className="mt-1.5 text-[13px] text-red-700"
          >
            {errors.businessType}
          </p>
        )}
      </div>

      {/* 5. Do you already have a U.S. company? */}
      <fieldset>
        <legend className="block text-[14px] font-semibold text-[#073B32] mb-2">
          Do you already have a U.S. company? <span className="text-[#8D6E32]">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(['Yes', 'No'] as const).map((choice) => {
            const selected = form.hasUsCompany === choice;
            return (
              <label
                key={choice}
                className={`flex items-center justify-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-lg border text-[14.5px] font-medium cursor-pointer transition-colors ${
                  selected
                    ? 'bg-[#E6F0E9] border-[#064E3B] text-[#073B32]'
                    : 'bg-[#FAF7F0]/55 border-[#E2DBD0] text-[#202923] hover:bg-[#F3EBDD]/70'
                }`}
              >
                <input
                  type="radio"
                  name="hasUsCompany"
                  value={choice}
                  checked={selected}
                  onChange={() => setForm({...form, hasUsCompany: choice})}
                  className="accent-[#064E3B]"
                />
                <span>{choice}</span>
              </label>
            );
          })}
        </div>
        {errors.hasUsCompany && (
          <p className="mt-1.5 text-[13px] text-red-700">{errors.hasUsCompany}</p>
        )}
      </fieldset>

      {/* 6. What do you need help with? */}
      <div>
        <label
          htmlFor="contact-help"
          className="block text-[14px] font-semibold text-[#073B32] mb-1.5"
        >
          What do you need help with? <span className="text-[#8D6E32]">*</span>
        </label>
        <textarea
          id="contact-help"
          name="helpNeeded"
          rows={4}
          required
          value={form.helpNeeded}
          onChange={(e) => setForm({...form, helpNeeded: e.target.value})}
          aria-invalid={Boolean(errors.helpNeeded)}
          aria-describedby={errors.helpNeeded ? 'contact-help-error' : undefined}
          className={inputClass(Boolean(errors.helpNeeded))}
          placeholder="Briefly describe your business and the U.S. company, tax, or bookkeeping help you are looking for."
        />
        {errors.helpNeeded && (
          <p id="contact-help-error" className="mt-1.5 text-[13px] text-red-700">
            {errors.helpNeeded}
          </p>
        )}
      </div>

      <div className="pt-2">
        <PrimaryButton
          type="submit"
          variant="jade"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          {submitting ? 'Sending request...' : 'Book a free consultation'}
        </PrimaryButton>
      </div>
    </form>
  );
}
