import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Site-wide content width and gutters: 16px at 320, 24px from 640, 32px from 1024; max 1400px. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8", className)} {...props} />
  );
}
