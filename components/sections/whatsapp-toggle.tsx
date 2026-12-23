"use client";

import { Switch } from "@/components/ui/switch";

type WhatsappToggleProps = {
  text: { label: string; yes: string; no: string };
  isOn: boolean;
  onChange: (isOn: boolean) => void;
};

/** "WhatsApp connected?" with a switch under it. Sends `whatsapp=yes|no` with the form. */
export function WhatsappToggle({ text, isOn, onChange }: WhatsappToggleProps) {
  return (
    <div>
      <span id="enquiry-whatsapp-label" className="mb-2 block text-nav font-semibold">
        {text.label}
      </span>
      <span className="flex min-h-11 items-center gap-3">
        <Switch
          aria-labelledby="enquiry-whatsapp-label"
          checked={isOn}
          onCheckedChange={onChange}
        />
        <span aria-hidden="true" className="min-w-8 text-nav font-semibold">
          {isOn ? text.yes : text.no}
        </span>
      </span>
      <input type="hidden" name="whatsapp" value={isOn ? "yes" : "no"} />
    </div>
  );
}
