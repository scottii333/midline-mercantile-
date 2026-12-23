"use client";

import { useState } from "react";

import {
  readValues,
  validateValues,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry/validation";

const FIELD_ORDER: readonly EnquiryField[] = ["name", "email", "phone", "interest", "message"];

type Checked = Partial<Record<EnquiryField, boolean>>;

/**
 * Which fields show an error. A field the visitor has left (or tried to send) is checked in the
 * browser with the same rules as the server; until then the server's answer, if any, is shown.
 */
export function useEnquiryErrors(serverErrors: EnquiryErrors) {
  const [checked, setChecked] = useState<Checked>({});

  function hasError(field: EnquiryField): boolean {
    return checked[field] ?? Boolean(serverErrors[field]);
  }

  /** Checks one field from the form's current contents. */
  function check(form: HTMLFormElement, field: EnquiryField) {
    const errors = validateValues(readValues(new FormData(form)));
    setChecked((current) => ({ ...current, [field]: Boolean(errors[field]) }));
  }

  /** Checks every field; returns the first wrong one, or null when the form can be sent. */
  function checkAll(form: HTMLFormElement): EnquiryField | null {
    const errors = validateValues(readValues(new FormData(form)));
    setChecked(Object.fromEntries(FIELD_ORDER.map((field) => [field, Boolean(errors[field])])));
    return FIELD_ORDER.find((field) => errors[field]) ?? null;
  }

  /** Marks a field as fine, for choices that cannot be typed wrong (a picked option). */
  function clear(field: EnquiryField) {
    setChecked((current) => ({ ...current, [field]: false }));
  }

  return { hasError, check, checkAll, clear };
}
