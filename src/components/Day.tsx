import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Rolling } from "@/components/ui/Rolling";
import { Swap } from "@/components/ui/Swap";
import { Mark, Panel, button, ghost } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { useCopy } from "@/lib/i18n";
import { Zone, type Tone } from "@/lib/page";

type Moment = {
  hour: number;
  minute: number;
  tone: Tone;
  alert?: boolean;
};

const moments: Moment[] = [
  {
    hour: 7,
    minute: 2,
    tone: "dawn",
  },
  {
    hour: 12,
    minute: 40,
    tone: "noon",
  },
  {
    hour: 4,
    minute: 15,
    tone: "dusk",
    alert: true,
  },
  {
    hour: 9,
    minute: 30,
    tone: "ink",
  },
];

/** The sky darkens and the clock rolls forward as each message reaches the middle of the screen. */
export function Day() {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const now = moments[at];
  const { day, alt } = useCopy();

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const middle = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAt(items.indexOf(e.target));
      },
      { rootMargin: "-60% 0px -39% 0px" },
    );
    items.forEach((item) => middle.observe(item));
    return () => middle.disconnect();
  }, []);

  return (
    <Zone id="day" tone={now.tone} label={day.label} className="overflow-x-clip">
      <div className="wrap pb-[62vw] sm:pb-[46vw] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-20 lg:pb-0">
        <div className="contents lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-16">
          <h2 className="headline pt-24 text-[clamp(2.75rem,4.9vw,5.25rem)] lg:pt-0">
            <span className="block">{day.title[0]}</span>
            <span className="block">{day.title[1]}</span>
          </h2>
          <div
            aria-hidden
            className="top-16 z-10 -mx-5 [@media(min-height:540px)]:sticky mt-6 bg-bg px-5 pb-4 pt-6 transition-colors duration-500 lg:static! lg:mx-0 lg:mt-[7svh] lg:bg-transparent lg:p-0"
          >
            <div className="flex items-end text-[27vw] sm:text-[8.5rem] lg:text-[min(15.5vw,32svh)]">
              <Rolling value={now.hour} />
              <span className="roll">
                <span className="roll-colon">
                  <span>:</span>
                </span>
              </span>
              <Rolling value={now.minute} pad />
            </div>
            <p className="mt-2 text-xl font-semibold lg:mt-5 lg:text-[1.75rem]">
              <Swap id={String(at)}>{day.moments[at].when}</Swap>
            </p>
          </div>
        </div>

        <ol ref={list}>
          {moments.map((m, i) => (
            <li
              key={m.hour}
              className="flex items-center py-[8svh] first:pt-6 last:pb-[10svh] lg:min-h-[56svh] lg:py-0 lg:first:min-h-svh lg:first:pt-16 lg:last:min-h-[96svh] lg:last:pb-[12svh]"
            >
              <motion.div
                className="w-full max-w-[36rem]"
                initial={{ y: 72, scale: 0.95 }}
                whileInView={{ y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -14% 0px" }}
                transition={{ type: "spring", stiffness: 130, damping: 16 }}
              >
                <Panel className="rounded-[1.75rem] p-6 sm:p-8">
                  <p className="flex items-center gap-2.5 font-semibold">
                    <Mark className="size-7" />
                    Tiyin AI
                    <span className="ml-auto font-normal opacity-70">
                      {m.hour}:{String(m.minute).padStart(2, "0")}
                      <span className="sr-only"> {day.moments[i].when}</span>
                    </span>
                  </p>
                  <p className="mt-4 text-[1.4375rem] font-medium leading-[1.35] sm:text-[1.6875rem]">
                    {day.moments[i].says}
                  </p>
                  {m.alert && <Alert />}
                </Panel>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>

      <img
        src={cast.asleep.src}
        width={cast.asleep.width}
        height={cast.asleep.height}
        alt={alt.asleep}
        draggable={false}
        className="breathe pointer-events-none absolute bottom-0 right-[4vw] h-auto w-[84vw] select-none sm:w-[62vw] lg:w-[min(41vw,40rem)]"
      />
    </Zone>
  );
}

function Alert() {
  const { day } = useCopy();
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <div aria-live="polite" className="mt-5 flex min-h-12 flex-wrap items-center gap-2.5">
      {answer === null && (
        <>
          <button type="button" className={button("sm", "h-12")} onClick={() => setAnswer("yes")}>
            {day.yes}
          </button>
          <button type="button" className={ghost()} onClick={() => setAnswer("no")}>
            {day.no}
          </button>
        </>
      )}
      {answer === "yes" && <p className="font-medium">{day.saidYes}</p>}
      {answer === "no" && <p className="font-medium">{day.saidNo}</p>}
    </div>
  );
}
