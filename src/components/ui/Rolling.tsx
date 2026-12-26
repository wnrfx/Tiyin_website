import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useCopy } from "@/lib/i18n";
import { cn } from "@/utils/cn";

/* Advance widths of Onest at weight 800, in em, read from the font file. */
const widths: Record<string, number> = {
  "0": 0.659,
  "1": 0.399,
  "2": 0.559,
  "3": 0.617,
  "4": 0.638,
  "5": 0.614,
  "6": 0.624,
  "7": 0.514,
  "8": 0.626,
  "9": 0.622,
};

const TRACKING = 0.035;
const ROW = 0.9;
const LIFT = 0.0755;
const digits = Object.keys(widths);

type RollingProps = {
  value: number;
  /** Start here on first render, then roll to `value`. */
  from?: number;
  /** How many digit slots to keep. Unused ones collapse to nothing. */
  places?: number;
  /** Fill unused slots with zeros, for minutes on a clock. */
  pad?: boolean;
  /** Thousands or millions of so’m, shown small after the digits. */
  unit?: "k" | "m";
  className?: string;
};

/** An odometer. Purely visual: pair it with real text for screen readers. */
export function Rolling({ value, from, places = 2, pad, unit, className }: RollingProps) {
  const { units } = useCopy();
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : (from ?? value));

  useEffect(() => {
    const id = window.setTimeout(() => setShown(value), from === undefined ? 0 : 350);
    return () => window.clearTimeout(id);
  }, [value, from]);

  const slots = String(Math.max(0, Math.round(shown))).padStart(places, pad ? "0" : " ");

  return (
    <span aria-hidden className={cn("roll", className)}>
      {slots.split("").map((c, i) => (
        <Slot key={slots.length - i} char={c} delay={i * 55} />
      ))}
      {unit && (
        <span className="roll-money">
          <span>{units[unit]}</span>
        </span>
      )}
    </span>
  );
}

function Slot({ char, delay }: { char: string; delay: number }) {
  const empty = char === " ";
  const row = empty ? 0 : Number(char);

  return (
    <span
      className="roll-cell"
      style={{ width: empty ? 0 : `${widths[char] - TRACKING}em`, opacity: empty ? 0 : 1 }}
    >
      <span
        className="roll-strip"
        style={{ transform: `translateY(${-(LIFT + ROW * row)}em)`, transitionDelay: `${delay}ms` }}
      >
        {digits.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}
