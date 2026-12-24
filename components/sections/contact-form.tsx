"use client";

import {
  useActionState,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type FormEvent,
} from "react";

import { submitEnquiry, type EnquiryState } from "@/app/[lang]/actions";
import { InterestField } from "@/components/sections/interest-field";
import { EnquiryErrorDialog } from "@/components/sections/enquiry-error-dialog";
import { WhatsappToggle } from "@/components/sections/whatsapp-toggle";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { PhoneField } from "@/components/ui/phone-field";
import { COMPANY } from "@/content/company";
import { DEFAULT_COUNTRY, isCountryCode, type CountryCode } from "@/content/countries";
import type { CONTACT } from "@/content/ui";
import { useEnquiryErrors } from "@/hooks/use-enquiry-errors";
import { useLocale } from "@/hooks/use-locale";
import { enquiryInterest } from "@/lib/enquiry/interest-store";
import { INTERESTS, type EnquiryField } from "@/lib/enquiry/validation";

type Text = (typeof CONTACT)["en"];

const IDLE: EnquiryState = { status: "idle" };

const FIELD_OF_INPUT: Record<string, EnquiryField | undefined> = {
  name: "name",
  email: "email",
  phone: "phone",
  message: "message",
};

function isTextControl(target: EventTarget): target is HTMLInputElement | HTMLTextAreaElement {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

/** The quote form. Checked as you go, and again on the server; the honeypot catches bots. */
export function ContactForm({ text }: { text: Text }) {
  const locale = useLocale();
  const [state, formAction, isPending] = useActionState(submitEnquiry, IDLE);
  const failure = state.status === "invalid" || state.status === "unavailable" ? state : null;
  const values = failure?.values;
  const { hasError, check, checkAll, clear } = useEnquiryErrors(
    state.status === "invalid" ? state.errors : {},
  );

  // Choices are held outside the DOM, so a failed send does not reset them. The interest is
  // shared, so a quote link beside an activity can choose it.
  const interest = useSyncExternalStore(
    enquiryInterest.subscribe,
    enquiryInterest.getSnapshot,
    enquiryInterest.getServerSnapshot,
  );
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [isWhatsapp, setIsWhatsapp] = useState(false);
  // Each failed send returns a new state object, so the dialog opens again on every failure.
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const isErrorOpen = state.status === "unavailable" && dismissed !== state;

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const target = event.target;
    const field = isTextControl(target) ? FIELD_OF_INPUT[target.name] : undefined;
    if (field && isTextControl(target) && target.form) check(target.form, field);
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    const field = isTextControl(target) ? FIELD_OF_INPUT[target.name] : undefined;
    if (field && isTextControl(target) && target.form && hasError(field)) {
      check(target.form, field);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const first = checkAll(event.currentTarget);
    if (!first) return;
    event.preventDefault();
    document.getElementById(`enquiry-${first}`)?.focus();
  }

  const errorOf = (field: EnquiryField) => (hasError(field) ? text.errors[field] : undefined);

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
    <form
      action={formAction}
      noValidate
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      onInput={handleInput}
      className="grid gap-6 sm:grid-cols-2"
    >
      <FormField name="name" label={text.fields.name} error={errorOf("name")}>
        {({ id, describedBy, isInvalid }) => (
          <Input
            id={id}
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            defaultValue={values?.name}
            aria-invalid={isInvalid}
            aria-describedby={describedBy}
          />
        )}
      </FormField>
      <FormField name="company" label={text.fields.company} hint={text.optional}>
        {({ id }) => (
          <Input
            id={id}
            name="company"
            maxLength={100}
            autoComplete="organization"
            defaultValue={values?.company}
          />
        )}
      </FormField>
      <div className="sm:col-span-2">
        <FormField name="email" label={text.fields.email} error={errorOf("email")}>
          {({ id, describedBy, isInvalid }) => (
            <Input
              id={id}
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              dir="ltr"
              defaultValue={values?.email}
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </FormField>
      </div>
      <div className="grid items-start gap-6 sm:col-span-2 sm:grid-cols-[1fr_auto]">
        <FormField
          name="phone"
          label={text.fields.phone}
          hint={text.optional}
          error={errorOf("phone")}
        >
          {({ id, describedBy, isInvalid }) => (
            <PhoneField
              id={id}
              locale={locale}
              text={text.phoneField}
              country={country}
              onCountryChange={(next) => isCountryCode(next) && setCountry(next)}
              defaultNumber={values?.phone}
              isInvalid={isInvalid}
              describedBy={describedBy}
            />
          )}
        </FormField>
        <WhatsappToggle text={text.whatsapp} isOn={isWhatsapp} onChange={setIsWhatsapp} />
      </div>
      <div className="sm:col-span-2">
        <InterestField
          text={text}
          value={interest}
          error={interest ? undefined : errorOf("interest")}
          onChange={(next) => {
            enquiryInterest.choose(INTERESTS.find((option) => option === next) ?? null);
            clear("interest");
          }}
        />
      </div>
      <div className="sm:col-span-2">
        <FormField name="message" label={text.fields.message} error={errorOf("message")}>
          {({ id, describedBy, isInvalid }) => (
            <Textarea
              id={id}
              name="message"
              required
              rows={5}
              maxLength={2000}
              defaultValue={values?.message}
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </FormField>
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
