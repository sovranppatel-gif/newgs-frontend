"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Paperclip,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { buildMailtoEnquiryHref, submitEnquiry } from "@/lib/enquiryService";
import PrimaryButton from "./PrimaryButton";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address."),
  companyName: z.string().trim().min(2, "Please enter your company or project name."),
  country: z.string().trim().min(2, "Please specify your country."),
  phone: z
    .string()
    .trim()
    .min(6, "Please include your phone number with country code (e.g. +1 555 0100)."),
  serviceRequired: z.string().min(1, "Please select a service."),
  projectType: z.string().min(1, "Please select a project type."),
  estimatedBudget: z.string().min(1, "Please select an estimated budget range."),
  expectedStartDate: z.string().optional(),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your goals or requirements."),
  preferredCommunication: z
    .string()
    .min(1, "Please select a preferred communication method."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you agree to our Privacy Policy so we can respond.",
  }),
});

export default function ContactForm({ defaultService = "", defaultEngagement = "" }) {
  const [attachment, setAttachment] = useState(null);
  const [submissionState, setSubmissionState] = useState(null);
  const [lastSubmittedValues, setLastSubmittedValues] = useState(null);

  const initialDescription = defaultEngagement
    ? `Interested in ${defaultEngagement.replace("-", " ")} engagement model. `
    : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      companyName: "",
      country: "",
      phone: "",
      serviceRequired: defaultService || "",
      projectType: "",
      estimatedBudget: "",
      expectedStartDate: "",
      projectDescription: initialDescription,
      preferredCommunication: "Email",
      privacyConsent: false,
    },
  });

  const onSubmit = async (values) => {
    setSubmissionState(null);
    setLastSubmittedValues(values);

    const result = await submitEnquiry({
      ...values,
      attachment,
    });

    setSubmissionState(result);

    if (result.ok) {
      reset();
      setAttachment(null);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-magenta focus:outline-none focus:ring-2 focus:ring-magenta/15";
  const labelClass = "block text-xs font-semibold tracking-wide text-navy uppercase";
  const errorClass = "mt-1.5 text-xs font-medium text-red-600";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[3px] border border-line bg-white p-6 shadow-sm sm:p-8"
      aria-label="International project enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            className={inputClass}
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className={errorClass}>{errors.fullName.message}</p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label htmlFor="businessEmail" className={labelClass}>
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            className={inputClass}
            aria-invalid={!!errors.businessEmail}
            {...register("businessEmail")}
          />
          {errors.businessEmail && (
            <p className={errorClass}>{errors.businessEmail.message}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className={labelClass}>
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Acme Digital Ltd."
            className={inputClass}
            aria-invalid={!!errors.companyName}
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className={errorClass}>{errors.companyName.message}</p>
          )}
        </div>

        {/* Country */}
        <div>
          <label htmlFor="country" className={labelClass}>
            Country *
          </label>
          <input
            id="country"
            type="text"
            autoComplete="country-name"
            placeholder="United States / UK / UAE / Singapore"
            className={inputClass}
            aria-invalid={!!errors.country}
            {...register("country")}
          />
          {errors.country && (
            <p className={errorClass}>{errors.country.message}</p>
          )}
        </div>

        {/* Phone with country code */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone (with Country Code) *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 415 555 0140"
            className={inputClass}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p className={errorClass}>{errors.phone.message}</p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label htmlFor="serviceRequired" className={labelClass}>
            Service Required *
          </label>
          <select
            id="serviceRequired"
            className={inputClass}
            aria-invalid={!!errors.serviceRequired}
            {...register("serviceRequired")}
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className={errorClass}>{errors.serviceRequired.message}</p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project Type *
          </label>
          <select
            id="projectType"
            className={inputClass}
            aria-invalid={!!errors.projectType}
            {...register("projectType")}
          >
            <option value="">Select project type...</option>
            {siteConfig.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className={errorClass}>{errors.projectType.message}</p>
          )}
        </div>

        {/* Estimated Budget */}
        <div>
          <label htmlFor="estimatedBudget" className={labelClass}>
            Estimated Budget (USD) *
          </label>
          <select
            id="estimatedBudget"
            className={inputClass}
            aria-invalid={!!errors.estimatedBudget}
            {...register("estimatedBudget")}
          >
            <option value="">Select estimated budget...</option>
            {siteConfig.budgetRanges.map((range) => (
              <option key={range.value} value={range.label}>
                {range.label}
              </option>
            ))}
          </select>
          {errors.estimatedBudget && (
            <p className={errorClass}>{errors.estimatedBudget.message}</p>
          )}
        </div>

        {/* Expected Start Date */}
        <div>
          <label htmlFor="expectedStartDate" className={labelClass}>
            Expected Start Date
          </label>
          <input
            id="expectedStartDate"
            type="date"
            className={inputClass}
            {...register("expectedStartDate")}
          />
        </div>

        {/* Preferred Communication Method */}
        <div>
          <label htmlFor="preferredCommunication" className={labelClass}>
            Preferred Communication *
          </label>
          <select
            id="preferredCommunication"
            className={inputClass}
            aria-invalid={!!errors.preferredCommunication}
            {...register("preferredCommunication")}
          >
            {siteConfig.communicationMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
          {errors.preferredCommunication && (
            <p className={errorClass}>{errors.preferredCommunication.message}</p>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          rows={4}
          placeholder="Describe your product goals, key workflows, target users, or technical requirements..."
          className={inputClass}
          aria-invalid={!!errors.projectDescription}
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p className={errorClass}>{errors.projectDescription.message}</p>
        )}
      </div>

      {/* Optional Project Brief Attachment */}
      <div className="mt-5">
        <label htmlFor="projectBrief" className={labelClass}>
          Optional Project Brief Attachment (PDF, DOCX, TXT)
        </label>
        <div className="mt-1.5 flex items-center gap-3 rounded-[3px] border border-dashed border-line bg-offwhite/70 px-4 py-3">
          <Paperclip className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            id="projectBrief"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={(e) => setAttachment(e.target.files?.[0] || null)}
            className="w-full text-xs text-charcoal file:mr-3 file:rounded-[3px] file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-magenta"
          />
        </div>
        {attachment && (
          <p className="mt-1.5 text-xs text-charcoal">
            Attached: <span className="font-semibold">{attachment.name}</span>
          </p>
        )}
      </div>

      {/* Privacy Consent (Not forced for marketing or WhatsApp) */}
      <div className="mt-5">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal sm:text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-line text-magenta focus:ring-magenta"
            {...register("privacyConsent")}
          />
          <span>
            I agree to Grow Skills Tech Pvt. Ltd. processing this enquiry in
            accordance with the{" "}
            <a
              href="/privacy-policy"
              className="font-semibold text-magenta underline hover:text-magenta-accent"
            >
              Privacy Policy
            </a>
            . *
          </span>
        </label>
        {errors.privacyConsent && (
          <p className={errorClass}>{errors.privacyConsent.message}</p>
        )}
      </div>

      {/* Submission Feedback State */}
      {submissionState && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 rounded-xl border p-4 text-sm ${
            submissionState.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-950"
          }`}
        >
          <div className="flex items-start gap-3">
            {submissionState.ok ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            )}
            <div className="flex-1">
              <p className="font-semibold">
                {submissionState.ok
                  ? "Enquiry Submitted"
                  : submissionState.code === "BACKEND_NOT_CONFIGURED"
                    ? "Form Validated — Direct Email Ready"
                    : "Submission Notice"}
              </p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                {submissionState.message}
              </p>
              {!submissionState.ok && lastSubmittedValues && (
                <div className="mt-3">
                  <a
                    href={buildMailtoEnquiryHref(lastSubmittedValues)}
                    className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-magenta"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Send Validated Enquiry to {siteConfig.contact.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit Action */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="text-xs text-muted">
          NDA available upon request prior to reviewing sensitive project briefs.
        </p>
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Submit Project Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </PrimaryButton>
      </div>
    </form>
  );
}
