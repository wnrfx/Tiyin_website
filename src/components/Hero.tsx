import { useRef, useState, type CSSProperties } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Swap } from "@/components/ui/Swap";
import { Jump, button } from "@/components/ui/kit";
import { cast, type Squirrel } from "@/lib/cast";
import { Zone, usePage, type Tone } from "@/lib/page";
import { cn } from "@/utils/cn";

type Person = {
  id: string;
  label: string;
  tone: Tone;
  who: Squirrel;
  /** Where the squirrel stands: distance from the right edge on phones, tuck behind the number on desktop. */
  phone: string;
  desk: string;
  before: string;
  number: number;
  unit: "k" | "m";
  after: string;
  long: string;
  brief: string;
};

const people: Person[] = [
  {
    id: "me",
    label: "Just me",
    tone: "sky",
    who: cast.everyone,
    phone: "-5vw",
    desk: "-0.08em",
    before: "You can spend",
    number: 85,
    unit: "k",
    after: "so’m today.",
    long: "Tiyin is an AI finance assistant. It sorts your spending from bank messages, counts the bills ahead, and tells you what’s left.",
    brief: "An AI finance assistant that sorts your spending and tells you what’s left.",
  },
  {
    id: "parent",
    label: "My family",
    tone: "leaf",
    who: cast.parent,
    phone: "-3vw",
    desk: "0.02em",
    before: "Madina has",
    number: 40,
    unit: "k",
    after: "so’m this week.",
    long: "Set daily or weekly limits, see where your children’s money goes, and send them more from the family chat. Up to five people.",
    brief: "Limits, spending and pocket money for up to five people.",
  },
  {
    id: "subs",
    label: "Too many subscriptions",
    tone: "ink",
    who: cast.subs,
    phone: "2vw",
    desk: "-0.04em",
    before: "You’re losing",
    number: 96,
    unit: "k",
    after: "so’m a month.",
    long: "Trials that ended, prices that crept up, charges that came twice. Tiyin finds them and helps you cancel the ones you pick.",
    brief: "Tiyin finds the subscriptions you forgot and helps you cancel them.",
  },
  {
    id: "business",
    label: "My café or shop",
    tone: "sun",
    who: cast.offer,
    phone: "-12vw",
    desk: "0.02em",
    before: "Your café made",
    number: 14,
    unit: "m",
    after: "so’m this week.",
    long: "That’s after purchases, rent and tax. Tiyin keeps your profit and loss, your tax calendar and a report for your accountant.",
    brief: "Profit after purchases, rent and tax, kept up to date.",
  },
];

export function Hero() {
  const { short, setShort } = usePage();
  const [at, setAt] = useState(0);
  const person = people[at];

  const field = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: field, offset: ["start start", "end start"] });
  const duck = useTransform(scrollYProgress, [0.05, 0.9], ["0%", reduce ? "0%" : "78%"]);

  return (
    <div className="stage flex min-h-svh flex-col">
      <Zone
        id="top"
        tone={person.tone}
        label="Introduction"
        className="flex flex-1 flex-col justify-end overflow-x-clip"
      >
        <div ref={field} className="wrap relative pt-[5.5rem] sm:pt-24">
          <h1>
            <span className="sr-only" aria-live="polite">
              {person.before} {person.number}
              {person.unit} {person.after}
            </span>
            <span
              aria-hidden
              className="headline relative z-10 mb-[24vw] block sm:mb-[0.3em]"
              style={{ fontSize: "var(--say)" }}
            >
              <Swap id={person.id}>{person.before}</Swap>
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
            <Swap id={person.id}>{person.after}</Swap>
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
                  {short ? p.brief : p.long}
                </p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7 lg:mt-6">
              <Jump to="start" focus="email" className={button("md", "px-6 text-[1.0625rem] sm:px-7 sm:text-lg")}>
                Get Tiyin free
              </Jump>
              <Jump
                to={short ? "assistant" : "day"}
                className="group inline-flex min-h-11 items-center gap-1.5 text-[1.0625rem] font-semibold underline decoration-2 underline-offset-8 sm:text-lg"
              >
                See how it works
                <ArrowDown
                  weight="bold"
                  className="size-5 transition-transform duration-300 ease-pop group-hover:translate-y-1"
                />
              </Jump>
            </div>
          </div>

          <fieldset className="self-end">
            <legend className="mb-3 text-lg font-semibold">Who’s asking?</legend>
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
                  {p.label}
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShort(!short)}
              className="mt-5 min-h-11 text-left font-medium underline decoration-2 underline-offset-8 lg:hidden"
            >
              {short ? "Show me the full version" : "In a hurry? Get the short version"}
            </button>
          </fieldset>
        </div>
      </Zone>
    </div>
  );
}
