'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/site';

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  'Company Registration (Pvt Ltd / LLP / OPC)',
  'GST Registration & Returns',
  'Income Tax & TDS Filings',
  'Trademark Registration & IP',
  'Annual ROC Compliance',
  'FSSAI License',
  'Import Export Code (IEC)',
  'Business Conversion',
  'Company Changes & Closure',
  'Legal Documentation & Agreements',
  'Other Corporate Consultancy',
];

export default function EnquiryForm({ defaultService = '', compact = false }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(defaultService || SERVICE_OPTIONS[0]);
  const [prevDefaultService, setPrevDefaultService] = useState(defaultService);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  if (defaultService !== prevDefaultService) {
    setPrevDefaultService(defaultService);
    if (defaultService) {
      setServiceRequired(defaultService);
      setSubmitted(false);
      setServerError('');
      setErrors({});
    }
  }

  function clearFieldError(field: string) {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.fullName = 'Please enter your full name (2 to 120 characters).';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (phone.trim().length > 24 || !/^\+?[0-9]{10,14}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    const trimmedEmail = email.trim();
    if (trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    const trimmedMsg = message.trim();
    if (trimmedMsg.length < 5 || trimmedMsg.length > 2000) {
      nextErrors.message = 'Please briefly describe your requirement (5 to 2000 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          serviceRequired,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Unable to submit enquiry right now. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError('Network error while submitting your enquiry. Please call or WhatsApp us.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] p-8 shadow-[0_8px_30px_rgba(16,24,40,0.05)]">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1769E8]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-bold text-[#172033]">Enquiry Received</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#172033]">
              Thank you. Our team will contact you shortly.
            </p>
            <p className="mt-2 text-xs text-[#697586]">
              Selected service: <span className="font-semibold text-[#172033]">{serviceRequired}</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`${SITE_INFO.whatsappUrl}%20Enquiry%20regarding%20${encodeURIComponent(serviceRequired)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1769E8] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3478F6]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setPhone('');
                  setEmail('');
                  setMessage('');
                  setErrors({});
                  setServerError('');
                }}
                className="rounded-full border border-[#E6EAF0] bg-[#F5F7FA] px-5 py-2.5 text-xs font-semibold text-[#172033] transition-colors hover:border-[#1769E8]"
              >
                Send Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-[20px] border border-[#E6EAF0] bg-[#FFFFFF] shadow-[0_8px_30px_rgba(16,24,40,0.05)] ${
        compact ? 'p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[#172033]">
              Full Name <span className="text-[#1769E8]">*</span>
            </label>
            <input
              id="enquiry-name"
              type="text"
              autoComplete="name"
              maxLength={120}
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'enquiry-name-error' : undefined}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError('fullName');
              }}
              placeholder="e.g. Aarav Sharma"
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#697586]/70 focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
            {errors.fullName && (
              <p id="enquiry-name-error" className="mt-1 text-xs text-red-600" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#172033]">
              Phone Number <span className="text-[#1769E8]">*</span>
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              autoComplete="tel"
              maxLength={24}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError('phone');
              }}
              placeholder="+91 98XXXXXXXX"
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#697586]/70 focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none tabular-nums"
            />
            {errors.phone && (
              <p id="enquiry-phone-error" className="mt-1 text-xs text-red-600" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#172033]">
              Email <span className="text-[#1769E8]">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              placeholder="name@company.com"
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#697586]/70 focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            />
            {errors.email && (
              <p id="enquiry-email-error" className="mt-1 text-xs text-red-600" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-service" className="block text-xs font-semibold text-[#172033]">
              Service Required <span className="text-[#1769E8]">*</span>
            </label>
            <select
              id="enquiry-service"
              aria-invalid={Boolean(errors.serviceRequired)}
              aria-describedby={errors.serviceRequired ? 'enquiry-service-error' : undefined}
              value={serviceRequired}
              onChange={(e) => {
                setServiceRequired(e.target.value);
                clearFieldError('serviceRequired');
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
            >
              {defaultService && !SERVICE_OPTIONS.includes(defaultService) && (
                <option value={defaultService}>{defaultService}</option>
              )}
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.serviceRequired && (
              <p id="enquiry-service-error" className="mt-1 text-xs text-red-600" role="alert">
                {errors.serviceRequired}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-message" className="block text-xs font-semibold text-[#172033]">
            Message <span className="text-[#1769E8]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={compact ? 3 : 4}
            maxLength={2000}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            placeholder="Share your business entity type, timeline, or compliance question..."
            className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#697586]/70 focus:border-[#1769E8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.message && (
            <p id="enquiry-message-error" className="mt-1 text-xs text-red-600" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {serverError && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700" role="alert">
            {serverError}
          </p>
        )}

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1769E8] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_8px_20px_rgba(23,105,232,0.22)] transition-all hover:bg-[#3478F6] disabled:opacity-60 sm:w-auto"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
