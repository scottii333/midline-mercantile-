import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * The look of every form control: a soft field that lifts to paper with a blue ring on focus and
 * turns red when invalid. Shared by inputs, the textarea and the select trigger.
 */
export const FIELD_CONTROL =
  "block min-h-11 w-full rounded-field border border-field-border bg-bone px-3.5 py-2 text-field text-ink shadow-[inset_0_1px_2px_rgb(16_28_79/0.06)] placeholder:text-slate-mute transition-[border-color,background-color,box-shadow] duration-200 hover:border-signal-deep focus:border-signal-deep focus:bg-paper focus:shadow-none focus:ring-4 focus:ring-signal-deep/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-error aria-invalid:ring-4 aria-invalid:ring-error/15 disabled:opacity-50 motion-reduce:transition-none";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(FIELD_CONTROL, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(FIELD_CONTROL, "resize-y", className)} {...props} />;
}
