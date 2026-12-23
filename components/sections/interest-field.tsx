"use client";

import { FormField } from "@/components/ui/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CONTACT } from "@/content/ui";
import { INTERESTS } from "@/lib/enquiry/validation";

type InterestFieldProps = {
  text: (typeof CONTACT)["en"];
  value: string | null;
  error?: string;
  onChange: (value: string | null) => void;
};

/** What the visitor wants: our own dropdown, sent as `interest`. */
export function InterestField({ text, value, error, onChange }: InterestFieldProps) {
  function labelOf(current: string | null): string | null {
    const option = INTERESTS.find((candidate) => candidate === current);
    return option ? text.interests[option] : text.choose;
  }

  return (
    <FormField name="interest" label={text.fields.interest} error={error}>
      {({ id, describedBy, isInvalid }) => (
        <Select name="interest" required value={value} onValueChange={onChange}>
          <SelectTrigger id={id} aria-invalid={isInvalid} aria-describedby={describedBy}>
            <SelectValue>{labelOf}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {INTERESTS.map((option) => (
              <SelectItem key={option} value={option}>
                {text.interests[option]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FormField>
  );
}
