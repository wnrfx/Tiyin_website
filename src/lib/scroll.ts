import Lenis from "lenis";
import { flushSync } from "react-dom";

let lenis: Lenis | null = null;

/** Smooth wheel scrolling. Skipped entirely for people who prefer reduced motion. */
export function startSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const instance = new Lenis({ autoRaf: true, lerp: 0.12 });
  lenis = instance;

  return () => {
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function holdScroll(hold: boolean) {
  if (hold) lenis?.stop();
  else lenis?.start();
}

/** Move instantly, used to keep your place when the page changes length. */
export function jumpTo(y: number) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  } else {
    window.scrollTo(0, y);
  }
}

/** Where to land if the section you were reading is hidden by the short version. */
const nextAfter: Record<string, string> = {
  day: "assistant",
  features: "pricing",
  questions: "start",
};

/** Change the page without losing your place: hold on to whatever section is in the middle of the screen. */
export function keepPlace(change: () => void) {
  const middle = window.innerHeight / 2;
  const reading = Array.from(document.querySelectorAll<HTMLElement>("[data-zone]")).find((zone) => {
    const box = zone.getBoundingClientRect();
    return box.top <= middle && box.bottom > middle;
  });
  const before = reading?.getBoundingClientRect().top ?? 0;

  flushSync(change);

  if (window.scrollY === 0 || !reading) return;

  const same = document.getElementById(reading.id);
  const kept = same ?? document.getElementById(nextAfter[reading.id] ?? "top");
  if (!kept) return;
  const shift = kept.getBoundingClientRect().top - (same ? before : 0);
  if (Math.abs(shift) > 1) jumpTo(window.scrollY + shift);
}

/** Glide to a section, then hand keyboard focus over to it. */
export function glideTo(id: string, focusId?: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const arrive = () => {
    const next = (focusId && document.getElementById(focusId)) || target;
    next.focus({ preventScroll: true });
  };

  if (lenis) {
    lenis.start();
    lenis.scrollTo(target, {
      duration: 1.5,
      easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
      onComplete: arrive,
    });
  } else {
    target.scrollIntoView();
    arrive();
  }
}
