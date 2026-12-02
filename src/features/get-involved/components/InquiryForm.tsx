"use client";

import { useMemo, useState, type FormEvent } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldErrors } from "react-hook-form";
import { inquiryForms } from "../data/get-involved";
import type { InquiryKind } from "../types/get-involved";
import { OfficialSocialLinks } from "./OfficialSocialLinks";

type InquiryValues = Record<string, string | boolean>;
const phonePattern = /^\+?[0-9][0-9\s().-]{6,18}$/;

function createSchema(kind: InquiryKind) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const field of inquiryForms[kind].fields) {
    let fieldSchema = z.string().trim().max(2000, "Keep this response under 2,000 characters.");
    if (field.required) fieldSchema = fieldSchema.min(1, `${field.label} is required.`);
    if (field.type === "email") fieldSchema = fieldSchema.email("Enter a valid email address.");
    if (field.type === "tel") fieldSchema = fieldSchema.refine((value) => value.length === 0 || phonePattern.test(value), "Enter a valid phone number or leave this field blank.");
    shape[field.name] = fieldSchema;
  }
  return z.object({ ...shape, consent: z.boolean().refine(Boolean, "Please acknowledge the form status and contact-use note.") }) as unknown as z.ZodType<InquiryValues, InquiryValues>;
}

function errorEntries(errors: FieldErrors<InquiryValues>) {
  return Object.entries(errors).map(([name, error]) => [name, typeof error?.message === "string" ? error.message : "Please check this field."] as const);
}

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const form = inquiryForms[kind];
  const schema = useMemo(() => createSchema(kind), [kind]);
  const defaultValues = useMemo<InquiryValues>(() => Object.fromEntries([
    ...form.fields.map((field) => [field.name, ""]),
    ["consent", false],
  ]), [form.fields]);
  const { register, handleSubmit, formState: { errors } } = useForm<InquiryValues>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onSubmit",
  });
  const [notice, setNotice] = useState("");
  const visibleErrors = errorEntries(errors);

  function handleLocalValidation() {
    // No destination exists: deliberately do not send, store, or claim receipt of personal data.
    setNotice("Your entries passed local validation, but this form is not connected. Nothing was sent or stored. Contact PRANYUS through an official profile below; do not include sensitive personal information.");
  }

  function handleInvalid() {
    setNotice("");
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    setNotice("");
    void handleSubmit(handleLocalValidation, handleInvalid)(event);
  };

  return <section aria-labelledby={`${kind}-form-title`} className="rounded-2xl border border-border bg-white p-5 sm:p-8 shadow-xs">
    <h2 id={`${kind}-form-title`} className="text-2xl font-bold text-navy">{form.title}</h2>
    <p className="mt-2 leading-relaxed text-muted-foreground">{form.description}</p>
    <p className="mt-4 rounded-lg bg-ice-blue border border-light-blue p-4 text-sm leading-relaxed text-muted-foreground">No inquiry service or privacy-policy destination is configured. This page keeps entries in temporary browser memory only; it does not send or store them. Please do not enter sensitive information.</p>
    {visibleErrors.length > 0 && <div role="alert" className="mt-5 rounded-lg border border-red-700/30 bg-red-50 p-4 text-sm text-red-900"><p className="font-bold">Please check the highlighted fields:</p><ul className="mt-2 list-disc space-y-1 pl-5">{visibleErrors.map(([name, message]) => <li key={name}><a className="underline" href={`#${name}`}>{form.fields.find((field) => field.name === name)?.label ?? "Consent"}: {message}</a></li>)}</ul></div>}
    <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">{form.fields.map((field) => {
        const error = errors[field.name];
        const describedBy = [error ? `${field.name}-error` : "", field.placeholder ? `${field.name}-hint` : ""].filter(Boolean).join(" ") || undefined;
        const fieldProps = { id: field.name, required: field.required, "aria-invalid": Boolean(error), "aria-describedby": describedBy, ...register(field.name) };
        return <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
          <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-navy">{field.label}{field.required && <span aria-hidden="true" className="text-red-700"> *</span>}{field.required && <span className="sr-only"> (required)</span>}</label>
          {field.type === "textarea" ? <textarea {...fieldProps} rows={4} maxLength={2000} className="w-full rounded-lg border border-[#526273]/55 bg-white px-3 py-2.5 text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            : field.type === "select" ? <select {...fieldProps} className="min-h-11 w-full rounded-lg border border-[#526273]/55 bg-white px-3 py-2.5 text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value="">Select an option</option>{field.options?.map((option) => <option key={option} value={option}>{option}</option>)}</select>
              : <input {...fieldProps} type={field.type} inputMode={field.type === "tel" ? "tel" : undefined} autoComplete={field.name === "fullName" || field.name === "contactPerson" ? "name" : field.name === "email" ? "email" : field.name === "phone" ? "tel" : undefined} maxLength={200} placeholder={field.placeholder} className="min-h-11 w-full rounded-lg border border-[#526273]/55 bg-white px-3 py-2.5 text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />}
          {field.placeholder && <p id={`${field.name}-hint`} className="mt-1 text-xs text-muted-foreground">{field.placeholder}</p>}{error?.message && <p id={`${field.name}-error`} className="mt-1 text-sm font-medium text-red-800">{String(error.message)}</p>}
        </div>;
      })}</div>
      <div><div className="flex items-start gap-3"><input id="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : "consent-note"} className="mt-1 h-4 w-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" {...register("consent")} /><label htmlFor="consent" className="text-sm leading-relaxed text-foreground">I consent to PRANYUS reviewing this inquiry and contacting me about it if a secure submission channel is connected. This preview currently sends nothing.</label></div><p id="consent-note" className="sr-only">Consent is required to continue local validation.</p>{errors.consent?.message && <p id="consent-error" className="mt-1 text-sm font-medium text-red-800">{String(errors.consent.message)}</p>}</div>
      <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground hover:bg-primary-hover active:bg-primary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">Check inquiry form</button>
      {notice && <p role="status" className="rounded-lg border border-sky bg-ice-blue p-4 text-sm leading-relaxed text-navy">{notice}</p>}
    </form>
    <div className="mt-7 border-t border-border pt-5"><h3 className="font-bold text-navy">Official PRANYUS profiles</h3><p className="mt-1 text-sm text-muted-foreground">No verified email address or telephone number is available in the project information.</p><div className="mt-2"><OfficialSocialLinks /></div></div>
  </section>;
}
