"use client";

import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { EnquiryInterest } from "@/content/ui";
import { enquiryInterest } from "@/lib/enquiry/interest-store";

type QuoteLinkProps = {
  interest: EnquiryInterest;
  label: string;
  /** What the quote is for, read out after the label so each link is distinct. */
  subject: string;
  className?: string;
};

/** Goes to the quote form with this activity already chosen. Without JS it is a plain anchor link. */
export function QuoteLink({ interest, label, subject, className }: QuoteLinkProps) {
  return (
    <Link
      href="/#contact"
      onClick={() => enquiryInterest.choose(interest)}
      className={buttonVariants({ variant: "brand", className })}
    >
      {label}
      <span className="sr-only">: {subject}</span>
      <ArrowIcon />
    </Link>
  );
}
