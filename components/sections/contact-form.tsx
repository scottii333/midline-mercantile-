"use client";

import { ChevronDown } from "lucide-react";
import { useActionState } from "react";

import { submitEnquiry, type EnquiryState } from "@/app/[lang]/actions";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { INTERESTS, type EnquiryField } from "@/lib/enquiry/validation";
import type { CONTACT } from "@/content/ui";
import { cn } from "@/lib/utils";

type Text = (typeof CONTACT)["en"];

const IDLE: EnquiryState = { status: "idle" };

const CONTROL =
  "block min-h-12 w-full rounded-field border border-field-border bg-bone px-4 py-3 text-field text-ink placeholder:text-slate-mute transition-[border-color,background-color,box-shadow] hover:border-signal-deep focus:border-signal-deep focus:bg-paper focus:ring-4 focus:ring-signal-deep/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-error aria-invalid:ring-4 aria-invalid:ring-error/15 disabled:opacity-50";

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; describedBy?: string; isInvalid: boolean }) => React.ReactNode;
};

function Field({ name, label, hint, error, children }: FieldProps) {
  const id = `enquiry-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-nav font-semibold">
        {label}
        {hint ? <span className="font-normal text-slate-mute">({hint})</span> : null}
      </label>
      {children({ id, describedBy: error ? errorId : undefined, isInvalid: Boolean(error) })}
      {error ? (
        <p id={errorId} className="mt-2 text-nav text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The quote form. Checked again on the server; the honeypot catches bots. */
export function ContactForm({ text }: { text: Text }) {
  const [state, formAction, isPending] = useActionState(submitEnquiry, IDLE);
  const errors: Partial<Record<EnquiryField, true>> =
    state.status === "invalid" ? state.errors : {};

  if (state.status === "success") {
    return (
      <p
        role="status"
        className="rounded-card border border-signal-deep bg-mist p-6 text-title font-semibold text-ink"
      >
        {text.success}
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <Field name="name" label={text.fields.name} error={errors.name && text.errors.name}>
          {({ id, describedBy, isInvalid }) => (
            <input
              id={id}
              name="name"
              required
              autoComplete="name"
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
              className={CONTROL}
            />
          )}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="company" label={text.fields.company} hint={text.optional}>
          {({ id }) => (
            <input id={id} name="company" autoComplete="organization" className={CONTROL} />
          )}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="email" label={text.fields.email} error={errors.email && text.errors.email}>
          {({ id, describedBy, isInvalid }) => (
            <input
              id={id}
              name="email"
              type="email"
              required
              autoComplete="email"
              dir="ltr"
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
              className={CONTROL}
            />
          )}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="phone" label={text.fields.phone} hint={text.optional}>
          {({ id }) => (
            <input
              id={id}
              name="phone"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              className={CONTROL}
            />
          )}
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field
          name="interest"
          label={text.fields.interest}
          error={errors.interest && text.errors.interest}
        >
          {({ id, describedBy, isInvalid }) => (
            <div className="relative">
              <select
                id={id}
                name="interest"
                required
                defaultValue=""
                aria-invalid={isInvalid}
                aria-describedby={describedBy}
                className={cn(CONTROL, "appearance-none pe-12")}
              >
                <option value="" disabled className="text-ink" />
                {INTERESTS.map((interest) => (
                  <option key={interest} value={interest} className="text-ink">
                    {text.interests[interest]}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2"
              />
            </div>
          )}
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field
          name="message"
          label={text.fields.message}
          error={errors.message && text.errors.message}
        >
          {({ id, describedBy, isInvalid }) => (
            <textarea
              id={id}
              name="message"
              required
              rows={5}
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
              className={cn(CONTROL, "resize-y")}
            />
          )}
        </Field>
      </div>

      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" className="sr-only" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <Button
          type="submit"
          size="lg"
          variant="brand"
          disabled={isPending}
          className="w-full sm:w-auto"
        >
          {isPending ? text.sending : text.submit}
          <ArrowIcon />
        </Button>
        <p role="alert" className="mt-4 min-h-6 text-nav text-error">
          {state.status === "unavailable" ? text.errors.unavailable : null}
        </p>
      </div>
    </form>
  );
}
