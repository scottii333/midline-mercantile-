"use client";

import { Mail, TriangleAlert } from "lucide-react";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import type { CONTACT } from "@/content/ui";

type EnquiryErrorDialogProps = {
  text: (typeof CONTACT)["en"]["errorDialog"];
  /** Where to write instead. Left out until the owner confirms an address. */
  email?: string;
  isOpen: boolean;
  onClose: () => void;
};

/** Shown when the server could not take the request: says so, and points to email instead. */
export function EnquiryErrorDialog({ text, email, isOpen, onClose }: EnquiryErrorDialogProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => (open ? undefined : onClose())}>
      <AlertDialogContent>
        <span
          aria-hidden="true"
          className="mx-auto grid size-12 place-items-center rounded-chip bg-error/10 text-error"
        >
          <TriangleAlert className="size-6" />
        </span>
        <AlertDialogTitle>{text.title}</AlertDialogTitle>
        <AlertDialogDescription>{email ? text.lineWithEmail : text.line}</AlertDialogDescription>
        {email ? (
          <a
            href={`mailto:${email}`}
            dir="ltr"
            className="mt-4 flex min-h-11 items-center justify-center gap-2.5 rounded-field border border-silver bg-mist px-3.5 text-field font-semibold break-all text-signal-deep transition-colors hover:border-signal-deep hover:bg-sand"
          >
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {email}
          </a>
        ) : null}
        <div className="mt-5 flex">
          <AlertDialogClose className={buttonVariants({ variant: "ink", className: "w-full" })}>
            {text.close}
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
