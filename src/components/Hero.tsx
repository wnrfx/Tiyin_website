import { useRef, useState, type CSSProperties } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Swap } from "@/components/ui/Swap";
import { Jump, button } from "@/components/ui/kit";
import { cast, type Squirrel } from "@/lib/cast";
import { useCopy } from "@/lib/i18n";
import { Zone, usePage, type Tone } from "@/lib/page";
import type { Copy } from "@/locales/en";
import { cn } from "@/utils/cn";

type Person = {
  id: keyof Copy["hero"]["people"];
  tone: Tone;
  who: Squirrel;
  /** Where the squirrel stands: distance from the right edge on phones, tuck behind the number on desktop. */
  phone: string;
  desk: string;
  number: number;
  unit: "k" | "m";
};

const people: Person[] = [
  {
    id: "me",
    tone: "sky",
    who: cast.everyone,
    phone: "-5vw",
    desk: "-0.08em",
    number: 85,
    unit: "k",
  },
  {
    id: "parent",
    tone: "leaf",
    who: cast.parent,
    phone: "-3vw",
    desk: "0.02em",
    number: 40,
    unit: "k",
  },
  {
    id: "subs",
    tone: "ink",
    who: cast.subs,
    phone: "2vw",
    desk: "-0.04em",
    number: 96,
    unit: "k",
  },
  {
    id: "business",
    tone: "sun",
    who: cast.offer,
    phone: "-12vw",
    desk: "0.02em",
    number: 14,
    unit: "m",
  },
];

export function Hero() {
  const { short, setShort } = usePage();
  const [at, setAt] = useState(0);
  const person = people[at];
  const { hero, units } = useCopy();
  const words = hero.people[person.id];

  const field = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: field, offset: ["start start", "end start"] });
  const duck = useTransform(scrollYProgress, [0.05, 0.9], ["0%", reduce ? "0%" : "78%"]);

  return (
    <div className="stage flex min-h-svh flex-col">
      <Zone
        id="top"
        tone={person.tone}
        label={hero.label}
        className="flex flex-1 flex-col justify-end overflow-x-clip"
      >
        <div ref={field} className="wrap relative pt-[5.5rem] sm:pt-24">
          <h1>
            <span className="sr-only" aria-live="polite">
              {words.before} {person.number}
              {units[person.unit]} {words.after}
            </span>
            <span
              aria-hidden
              className="headline relative z-10 mb-[24vw] block sm:mb-[0.3em]"
              style={{ fontSize: "var(--say)" }}
            >
              <Swap id={person.id}>{words.before}</Swap>
            </span>
            <span
              aria-hidden
              className="-mb-px flex items-end lg:relative lg:w-fit"
              style={{ fontSize: "var(--n)" }}
            >
              <Rolling value={person.number} from={30} unit={person.unit} className="relative z-10" />
              <span
                className="absolute bottom-0 right-(--phone) sm:right-[-2vw] lg:left-[calc(100%+var(--desk))] lg:right-auto"
                style={
                  {
                    height: "var(--squirrel)",
                    "--phone": person.phone,
                    "--desk": person.desk,
                  } as CSSProperties
                }
              >
                <Perch who={person.who} y={duck} className="h-full w-max" />
              </span>
            </span>
          </h1>
        </div>
      </Zone>

      <Zone id="ask" tone="white" tag="div" className="z-10">
        <div className="wrap grid gap-x-16 gap-y-5 pb-10 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-y-6 lg:pb-12 lg:pt-6">
          <p aria-hidden className="headline" style={{ fontSize: "var(--say)" }}>
            <Swap id={person.id}>{words.after}</Swap>
          </p>

          <div className="lg:row-span-2 lg:pt-[1.1rem]">
            <div className="grid text-[1.1875rem] leading-normal lg:text-[1.375rem]">
              {people.map((p, i) => (
                <p
                  key={p.id}
                  aria-hidden={i !== at}
                  className={cn(
                    "[grid-area:1/1] transition-opacity duration-300",
                    i === at ? "opacity-100 delay-150" : "invisible opacity-0",
                  )}
                >
                  {short ? hero.people[p.id].brief : hero.people[p.id].long}
                </p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7 lg:mt-6">
              <Jump to="start" focus="telegram-cta" className={button("md", "px-6 text-[1.0625rem] sm:px-7 sm:text-lg")}>
                {hero.cta}
              </Jump>
              <Jump
                to={short ? "assistant" : "day"}
                className="group inline-flex min-h-11 items-center gap-1.5 text-[1.0625rem] font-semibold underline decoration-2 underline-offset-8 sm:text-lg"
              >
                {hero.how}
                <ArrowDown
                  weight="bold"
                  className="size-5 transition-transform duration-300 ease-pop group-hover:translate-y-1"
                />
              </Jump>
            </div>
          </div>

          <fieldset className="self-end">
            <legend className="mb-3 text-lg font-semibold">{hero.who}</legend>
            <div className="flex flex-wrap gap-2.5">
              {people.map((p, i) => (
                <label
                  key={p.id}
                  className={cn(
                    "inline-flex min-h-12 items-center rounded-full border-2 border-fg px-5 text-[1.0625rem] font-medium transition-colors duration-200",
                    "has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-fg",
                    i === at ? "bg-fg text-bg" : "hover:bg-mist",
                  )}
                >
                  <input
                    type="radio"
                    name="who"
                    value={p.id}
                    checked={i === at}
                    onChange={() => setAt(i)}
                    className="sr-only"
                  />
                  {hero.people[p.id].label}
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShort(!short)}
              className="mt-5 min-h-11 text-left font-medium underline decoration-2 underline-offset-8 lg:hidden"
            >
              {short ? hero.full : hero.hurry}
            </button>
          </fieldset>
        </div>
      </Zone>
    </div>
  );
}
