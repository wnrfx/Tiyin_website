import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Rolling } from "@/components/ui/Rolling";
import { Swap } from "@/components/ui/Swap";
import { Mark, Panel, button, ghost } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { Zone, type Tone } from "@/lib/page";

type Moment = {
  hour: number;
  minute: number;
  when: string;
  tone: Tone;
  says: string;
  alert?: boolean;
};

const moments: Moment[] = [
  {
    hour: 7,
    minute: 2,
    when: "in the morning",
    tone: "dawn",
    says: "You can spend 85k so’m today. Rent and your phone bill are already counted.",
  },
  {
    hour: 12,
    minute: 40,
    when: "at lunch",
    tone: "noon",
    says: "Lunch was 35k. I read it in your bank’s SMS and filed it under cafés. You’re at 50k.",
  },
  {
    hour: 4,
    minute: 15,
    when: "at the market",
    tone: "dusk",
    says: "The terminal charged you 18k twice, two minutes apart. Want the details ready for your bank?",
    alert: true,
  },
  {
    hour: 9,
    minute: 30,
    when: "at night",
    tone: "ink",
    says: "You kept to today’s number. Put 10k towards Samarkand? I’ll open your bank app, and you confirm.",
  },
];

/** The sky darkens and the clock rolls forward as each message reaches the middle of the screen. */
export function Day() {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const now = moments[at];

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
    <Zone id="day" tone={now.tone} label="A day with Tiyin" className="overflow-x-clip">
      <div className="wrap pb-[62vw] sm:pb-[46vw] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-20 lg:pb-0">
        <div className="contents lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-16">
          <h2 className="headline pt-24 text-[clamp(2.75rem,4.9vw,5.25rem)] lg:pt-0">
            <span className="block">Your bank sends the texts.</span>
            <span className="block">Tiyin makes sense of them.</span>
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
              <Swap id={now.when}>{now.when}</Swap>
            </p>
          </div>
        </div>

        <ol ref={list}>
          {moments.map((m) => (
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
                    Tiyin
                    <span className="ml-auto font-normal opacity-70">
                      {m.hour}:{String(m.minute).padStart(2, "0")}
                      <span className="sr-only"> {m.when}</span>
                    </span>
                  </p>
                  <p className="mt-4 text-[1.4375rem] font-medium leading-[1.35] sm:text-[1.6875rem]">
                    {m.says}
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
        alt={cast.asleep.alt}
        draggable={false}
        className="breathe pointer-events-none absolute bottom-0 right-[4vw] h-auto w-[84vw] select-none sm:w-[62vw] lg:w-[min(41vw,40rem)]"
      />
    </Zone>
  );
}

function Alert() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <div aria-live="polite" className="mt-5 flex min-h-12 items-center gap-2.5">
      {answer === null && (
        <>
          <button type="button" className={button("sm", "h-12")} onClick={() => setAnswer("yes")}>
            Yes, please
          </button>
          <button type="button" className={ghost()} onClick={() => setAnswer("no")}>
            It’s fine
          </button>
        </>
      )}
      {answer === "yes" && <p className="font-medium">Ready. The terminal, both times and both amounts are in one message.</p>}
      {answer === "no" && <p className="font-medium">Okay. I’ll count it as two purchases.</p>}
    </div>
  );
}
