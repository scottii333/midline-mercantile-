"use client";

import { useActionState, useState } from "react";

import { submitEnquiry, type EnquiryState } from "@/app/[lang]/actions";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EnquiryErrorDialog } from "@/components/sections/enquiry-error-dialog";
import { COMPANY } from "@/content/company";
import { INTERESTS, type EnquiryField } from "@/lib/enquiry/validation";
import type { CONTACT } from "@/content/ui";

type Text = (typeof CONTACT)["en"];

const IDLE: EnquiryState = { status: "idle" };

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
  // Each failed send returns a new state object, so the dialog opens again on every failure.
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const isErrorOpen = state.status === "unavailable" && dismissed !== state;
  const interestItems = INTERESTS.map((interest) => ({
    value: interest,
    label: text.interests[interest],
  }));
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
            <Input
              id={id}
              name="name"
              required
              autoComplete="name"
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="company" label={text.fields.company} hint={text.optional}>
          {({ id }) => <Input id={id} name="company" autoComplete="organization" />}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="email" label={text.fields.email} error={errors.email && text.errors.email}>
          {({ id, describedBy, isInvalid }) => (
            <Input
              id={id}
              name="email"
              type="email"
              required
              autoComplete="email"
              dir="ltr"
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </Field>
      </div>
      <div className="sm:col-span-1">
        <Field name="phone" label={text.fields.phone} hint={text.optional}>
          {({ id }) => <Input id={id} name="phone" type="tel" autoComplete="tel" dir="ltr" />}
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field
          name="interest"
          label={text.fields.interest}
          error={errors.interest && text.errors.interest}
        >
          {({ id, describedBy, isInvalid }) => (
            <Select name="interest" required items={interestItems}>
              <SelectTrigger id={id} aria-invalid={isInvalid} aria-describedby={describedBy}>
                <SelectValue placeholder={text.choose} />
              </SelectTrigger>
              <SelectContent>
                {INTERESTS.map((interest) => (
                  <SelectItem key={interest} value={interest}>
                    {text.interests[interest]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
            <Textarea
              id={id}
              name="message"
              required
              rows={5}
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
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
      </div>
      <EnquiryErrorDialog
        text={text.errorDialog}
        email={COMPANY.enquiryEmail}
        isOpen={isErrorOpen}
        onClose={() => setDismissed(state)}
      />
    </form>
  );
}
