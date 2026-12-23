/**
 * Which hero photo is showing. A tiny shared store so the photos (behind the page) and their
 * status row (in front of it) stay in step without a context around the whole hero.
 */
export const SLIDE_INTERVAL_MS = 5000;

export type SlideSnapshot = {
  active: number;
  /** The photo that is fading out, kept so its push-in does not snap back. */
  previous: number | null;
  /** True once the other photos may be fetched (after the page has loaded, or on a click). */
  isReady: boolean;
  count: number;
};

const INITIAL: SlideSnapshot = { active: 0, previous: null, isReady: false, count: 0 };

let snapshot = INITIAL;
const listeners = new Set<() => void>();

function set(next: SlideSnapshot) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

export const heroSlides = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: () => snapshot,
  getServerSnapshot: () => INITIAL,
  reset(count: number) {
    set({ ...INITIAL, count });
  },
  makeReady() {
    if (!snapshot.isReady) set({ ...snapshot, isReady: true });
  },
  goTo(index: number) {
    if (index === snapshot.active || index < 0 || index >= snapshot.count) return;
    set({ ...snapshot, isReady: true, active: index, previous: snapshot.active });
  },
  next() {
    if (snapshot.count < 2) return;
    heroSlides.goTo((snapshot.active + 1) % snapshot.count);
  },
};
