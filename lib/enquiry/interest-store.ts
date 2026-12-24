import type { EnquiryInterest } from "@/content/ui";

/**
 * What the visitor wants a quote for. A tiny shared store, so a "Get a quote" link beside an
 * activity can fill in the form further down the page without a context around everything.
 */
let current: EnquiryInterest | null = null;
const listeners = new Set<() => void>();

export const enquiryInterest = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: (): EnquiryInterest | null => current,
  getServerSnapshot: (): EnquiryInterest | null => null,
  choose(next: EnquiryInterest | null) {
    if (next === current) return;
    current = next;
    listeners.forEach((listener) => listener());
  },
};
