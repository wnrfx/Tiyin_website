import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { cn } from "@/utils/cn";
import { jumpTo } from "@/lib/scroll";

const ink = "#0d2b34";

export const tones = {
  sky: { bg: "#7fd3e6", fg: ink },
  sun: { bg: "#ffcb3d", fg: ink },
  leaf: { bg: "#b9dd86", fg: ink },
  ink: { bg: ink, fg: "#ffffff" },
  white: { bg: "#ffffff", fg: ink },
  dawn: { bg: "#d3eef4", fg: ink },
  noon: { bg: "#ffe7a3", fg: ink },
  dusk: { bg: "#ffb48c", fg: ink },
} as const;

export type Tone = keyof typeof tones;
export type PlanId = "free" | "pro" | "family" | "business";

type PageState = {
  /** The short version of the page: key lines and demos only. */
  short: boolean;
  setShort: (next: boolean) => void;
  /** Briefly says how much shorter (or longer) the page just became. */
  note: string;
  plan: PlanId;
  setPlan: (next: PlanId) => void;
  /** Thousands of so’m a month the visitor cancelled in the subscriptions demo. */
  swept: number;
  setSwept: (next: number) => void;
};

type Stage = {
  report: (id: string, tone: Tone) => void;
  enter: (id: string) => void;
};

const PageContext = createContext<PageState | null>(null);
const StageContext = createContext<Stage | null>(null);
const NavToneContext = createContext<Tone>("sky");

/** Where to land if the section you were reading is hidden by the short version. */
const nextAfter: Record<string, string> = {
  day: "assistant",
  features: "pricing",
  questions: "start",
};

export function PageProvider({ children }: { children: ReactNode }) {
  const [short, setShortState] = useState(false);
  const [note, setNote] = useState("");
  const noteTimer = useRef(0);
  const [plan, setPlan] = useState<PlanId>("free");
  const [swept, setSwept] = useState(0);
  const [zones, setZones] = useState<Record<string, Tone>>({ top: "sky" });
  const [active, setActive] = useState("top");

  const stage = useMemo<Stage>(
    () => ({
      report: (id, tone) => setZones((z) => (z[id] === tone ? z : { ...z, [id]: tone })),
      enter: setActive,
    }),
    [],
  );

  /* Changing the length of the page shouldn't lose your place, so hold on to
     whatever section is in the middle of the screen. */
  const setShort = useCallback((next: boolean) => {
    const screens = () => Math.round(document.documentElement.scrollHeight / window.innerHeight);
    const was = screens();
    const middle = window.innerHeight / 2;
    const reading = Array.from(document.querySelectorAll<HTMLElement>("[data-zone]")).find((zone) => {
      const box = zone.getBoundingClientRect();
      return box.top <= middle && box.bottom > middle;
    });
    const before = reading?.getBoundingClientRect().top ?? 0;

    flushSync(() => setShortState(next));

    setNote(next ? `${was} screens down to ${screens()}` : `Back to all ${screens()} screens`);
    window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setNote(""), 3600);

    if (window.scrollY === 0 || !reading) return;

    const kept = reading.isConnected ? reading : document.getElementById(nextAfter[reading.id] ?? "top");
    if (!kept) return;
    const shift = kept.getBoundingClientRect().top - (reading.isConnected ? before : 0);
    if (Math.abs(shift) > 1) jumpTo(window.scrollY + shift);
  }, []);

  useEffect(() => () => window.clearTimeout(noteTimer.current), []);

  const page = useMemo<PageState>(
    () => ({ short, setShort, note, plan, setPlan, swept, setSwept }),
    [short, setShort, note, plan, swept],
  );

  return (
    <PageContext.Provider value={page}>
      <StageContext.Provider value={stage}>
        <NavToneContext.Provider value={zones[active] ?? "white"}>{children}</NavToneContext.Provider>
      </StageContext.Provider>
    </PageContext.Provider>
  );
}

export function usePage() {
  const page = useContext(PageContext);
  if (!page) throw new Error("usePage must be used inside PageProvider");
  return page;
}

export function useNavTone() {
  return tones[useContext(NavToneContext)];
}

type ZoneProps = {
  id: string;
  tone: Tone;
  tag?: "section" | "div" | "footer";
  label?: string;
  className?: string;
  children: ReactNode;
};

/** A block of colour. The navigation takes on the colour of whichever zone is beneath it. */
export function Zone({ id, tone, tag: Tag = "section", label, className, children }: ZoneProps) {
  const ref = useRef<HTMLElement | null>(null);
  const stage = useContext(StageContext);

  useEffect(() => {
    stage?.report(id, tone);
  }, [id, tone, stage]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !stage) return;
    const line = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) stage.enter(id);
      },
      { rootMargin: "-4% 0px -95% 0px" },
    );
    line.observe(el);
    return () => line.disconnect();
  }, [id, stage]);

  const colours = { "--bg": tones[tone].bg, "--fg": tones[tone].fg } as CSSProperties;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      id={id}
      data-zone
      tabIndex={-1}
      aria-label={label}
      className={cn("relative bg-bg text-fg outline-none transition-colors duration-500", className)}
      style={colours}
    >
      {children}
    </Tag>
  );
}
