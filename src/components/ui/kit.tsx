import { useId, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { useCopy } from "@/lib/i18n";
import { tones, type Tone } from "@/lib/page";
import { legalPage } from "@/lib/route";
import type { Status } from "@/lib/plans";
import { glideTo } from "@/lib/scroll";
import { cn } from "@/utils/cn";

/** Logo: a coin with a "t" whose foot curls up into a squirrel's tail. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-8", className)} aria-hidden>
      <circle cx="20" cy="20" r="20" fill="var(--fg)" />
      <g
        fill="none"
        stroke="var(--bg)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.4 8.6v14.6c0 5 3 8.4 7.6 8.4 5 0 8.4-3.7 8.4-8.9 0-4.4-2.7-7.2-6-7.2-2.7 0-4.5 1.9-4.5 4.2" />
        <path d="M8.8 14.8h8.6" />
      </g>
    </svg>
  );
}

export const button = (size: "md" | "sm" = "md", className?: string) =>
  cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-fg font-semibold text-bg",
    "transition-[transform,background-color,color] duration-200 ease-settle hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
    size === "md" ? "h-14 px-7 text-lg" : "h-10 px-5 text-base",
    className,
  );

export const ghost = (className?: string) =>
  cn(
    "inline-flex h-12 shrink-0 items-center justify-center rounded-full border-2 border-fg px-5 text-[1.0625rem] font-semibold",
    "transition-[transform,background-color,color] duration-200 ease-settle hover:bg-fg hover:text-bg active:scale-[0.97]",
    className,
  );

/** A surface with its own colours, used for the pretend app screens. */
export function Panel({
  tone = "white",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  const colours = { "--bg": tones[tone].bg, "--fg": tones[tone].fg } as CSSProperties;
  return (
    <div className={cn("bg-bg text-fg", className)} style={colours}>
      {children}
    </div>
  );
}

/** Says whether something is in early access or still to come. */
export function Badge({ status, className }: { status: Status; className?: string }) {
  const { status: words } = useCopy();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border-2 border-fg px-3.5 py-1 text-base font-semibold leading-snug",
        className,
      )}
    >
      {words[status]}
    </span>
  );
}

/** Where the navigation, the footer and the buttons lead. */
const homeSections = new Set([
  "top",
  "assistant",
  "subscriptions",
  "families",
  "business",
  "features",
  "pricing",
  "questions",
  "start",
]);

type JumpProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  to: string;
  focus?: string;
  onJump?: () => void;
};

/** An in-page link that glides instead of teleporting. From a legal page, it leads back to that part of the home page. */
export function Jump({ to, focus, onJump, ...props }: JumpProps) {
  const away = legalPage !== null && homeSections.has(to);
  return (
    <a
      {...props}
      href={away ? (to === "top" ? "/" : `/#${to}`) : `#${to}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || away) return;
        event.preventDefault();
        onJump?.();
        glideTo(to, focus);
      }}
    />
  );
}

type SwitchProps = {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  className?: string;
};

export function Switch({ label, checked, onChange, className }: SwitchProps) {
  const id = useId();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={id}
      onClick={() => onChange(!checked)}
      className={cn("flex min-h-11 items-center gap-2.5 font-medium", className)}
    >
      <span id={id}>{label}</span>
      <span
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full border-2 border-fg transition-colors duration-200",
          checked ? "bg-fg" : "bg-transparent",
        )}
      >
        <span
          className={cn(
            "absolute left-[3px] top-[3px] size-[18px] rounded-full transition-[transform,background-color] duration-300 ease-pop",
            checked ? "translate-x-5 bg-bg" : "bg-fg",
          )}
        />
      </span>
    </button>
  );
}

/** Settles into place as it enters. Never hides content, so nothing depends on it running. */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ type: "spring", stiffness: 70, damping: 13, delay }}
    >
      {children}
    </motion.div>
  );
}
