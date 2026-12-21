"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Paperclip,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import {
  submitEnquiry,
  validateAttachmentClient,
} from "@/lib/enquiryService";
import PrimaryButton from "./PrimaryButton";

const enquirySchema = z
  .object({
    fullName: z.string().trim().min(2, "Please enter your full name."),
    businessEmail: z
      .string()
      .trim()
      .email("Please enter a valid business email address."),
    companyName: z
      .string()
      .trim()
      .max(160, "Company name is too long.")
      .optional()
      .default(""),
    country: z.string().trim().min(2, "Please specify your country."),
    phone: z
      .string()
      .trim()
      .min(6, "Please include your phone number with country code (e.g. +1 555 0100)."),
    serviceRequired: z.string().min(1, "Please select a service."),
    projectType: z.string().min(1, "Please select a project type."),
    currency: z.enum(["USD", "INR"], {
      errorMap: () => ({ message: "Please select a budget currency." }),
    }),
    estimatedBudget: z
      .string()
      .min(1, "Please select an estimated project budget."),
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
  })
  .superRefine((data, ctx) => {
    const allowed = siteConfig.budgetRangesByCurrency[data.currency] || [];
    if (data.estimatedBudget && !allowed.includes(data.estimatedBudget)) {
      ctx.addIssue({
        code: "custom",
        path: ["estimatedBudget"],
        message: "Please select a valid budget range for the selected currency.",
      });
    }
  });

export default function ContactForm({ defaultService = "", defaultEngagement = "" }) {
  const [fileInputKey, setFileInputKey] = useState(0);
  const [attachment, setAttachment] = useState(null);
  const [attachmentError, setAttachmentError] = useState("");
  const [submissionState, setSubmissionState] = useState(null);

  const initialDescription = defaultEngagement
    ? `Interested in ${defaultEngagement.replace("-", " ")} engagement model. `
    : "";

  const {
    register,
    control,
    setValue,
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
      currency: "USD",
      estimatedBudget: "",
      expectedStartDate: "",
      projectDescription: initialDescription,
      preferredCommunication: "Email",
      privacyConsent: false,
    },
  });

  const selectedCurrency =
    useWatch({
      control,
      name: "currency",
      defaultValue: "USD",
    }) || "USD";

  const availableBudgetRanges =
    siteConfig.budgetRangesByCurrency[selectedCurrency] ||
    siteConfig.budgetRangesByCurrency.USD;

  const handleCurrencyChange = (event) => {
    const nextCurrency = event.target.value;
    setValue("currency", nextCurrency, { shouldValidate: true });
    setValue("estimatedBudget", "", { shouldValidate: false });
  };

  const handleAttachmentChange = (event) => {
    const file = event.target.files?.[0] || null;
    setAttachmentError("");
    if (!file) {
      setAttachment(null);
      return;
    }

    const validation = validateAttachmentClient(file);
    if (!validation.valid) {
      setAttachment(null);
      setAttachmentError(validation.message);
      setFileInputKey((prev) => prev + 1);
      return;
    }

    setAttachment(file);
  };

  const onSubmit = async (values) => {
    if (attachmentError) return;
    setSubmissionState(null);

    const result = await submitEnquiry({
      ...values,
      attachment,
    });

    setSubmissionState(result);

    if (result.ok) {
      reset();
      setAttachment(null);
      setAttachmentError("");
      setFileInputKey((prev) => prev + 1);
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
            Company Name (Optional)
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

        {/* Estimated Project Budget (Currency + Dynamic Range) */}
        <div>
          <label htmlFor="estimatedBudget" className={labelClass}>
            Estimated Project Budget *
          </label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <div className="sm:w-32 sm:shrink-0">
              <label htmlFor="budgetCurrency" className="sr-only">
                Budget Currency
              </label>
              <select
                id="budgetCurrency"
                aria-label="Budget currency"
                value={selectedCurrency}
                onChange={handleCurrencyChange}
                aria-invalid={!!errors.currency}
                className="w-full rounded-[3px] border border-line bg-offwhite/60 px-3 py-2.5 text-sm font-semibold text-navy transition-colors focus:border-magenta focus:bg-white focus:ring-2 focus:ring-magenta/15 focus:outline-none"
              >
                {siteConfig.budgetCurrencies.map((curr) => (
                  <option key={curr.value} value={curr.value}>
                    {curr.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <select
                id="estimatedBudget"
                aria-invalid={!!errors.estimatedBudget}
                {...register("estimatedBudget")}
                className="w-full rounded-[3px] border border-line bg-white px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-magenta focus:ring-2 focus:ring-magenta/15 focus:outline-none"
              >
                <option value="">
                  Select budget range ({selectedCurrency})...
                </option>
                {availableBudgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {errors.currency && (
            <p className={errorClass}>{errors.currency.message}</p>
          )}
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
          Optional Project Brief Attachment (PDF, DOC, DOCX, TXT — Max 10 MB)
        </label>
        <div className="mt-1.5 flex items-center gap-3 rounded-[3px] border border-dashed border-line bg-offwhite/70 px-4 py-3">
          <Paperclip className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            key={fileInputKey}
            id="projectBrief"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleAttachmentChange}
            className="w-full text-xs text-charcoal file:mr-3 file:rounded-[3px] file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-magenta"
          />
        </div>
        {attachmentError && <p className={errorClass}>{attachmentError}</p>}
        {attachment && !attachmentError && (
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
          className={`mt-6 rounded-[3px] border p-4 text-sm ${
            submissionState.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {submissionState.ok ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            )}
            <div className="flex-1">
              <p className="font-semibold">
                {submissionState.ok
                  ? "Enquiry Submitted Successfully"
                  : submissionState.code === "API_NOT_CONFIGURED"
                    ? "Enquiry Service Not Configured"
                    : "Unable to Submit Enquiry"}
              </p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                {submissionState.message}
              </p>
              {submissionState.ok && submissionState.referenceId && (
                <p className="mt-2 inline-block rounded-[3px] border border-emerald-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-emerald-900">
                  Reference ID: {submissionState.referenceId}
                </p>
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
