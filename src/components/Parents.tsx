import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Mark, Panel, Rise, button, ghost } from "@/components/ui/kit";
import { cast, coin } from "@/lib/cast";
import { Zone, usePage } from "@/lib/page";

type Answer = "yes" | "later" | "talk";

/* Thousands of so’m. */
const PRICE = 60;
const SAVED = 95;

const outcomes: Record<Answer, { you: string; kid: string }> = {
  yes: {
    you: `Done. Jasur knows, and he has ${SAVED - PRICE}k left.`,
    kid: "Dad said yes. Go get them.",
  },
  later: {
    you: "Okay. I told him his limit stays as it is this week.",
    kid: "Not this week. I’ll remind you when your new limit starts.",
  },
  talk: {
    you: "Okay. I’ll remind you both after dinner.",
    kid: "Dad wants to talk first. I’ll bring it up after dinner.",
  },
};

const family = [
  { name: "Madina, 9", note: "40k left this week" },
  { name: "Jasur, 13", note: "Limit: 20k a day" },
];

export function Parents() {
  const { short } = usePage();
  const [answer, setAnswer] = useState<Answer | null>(null);
  const said = answer && outcomes[answer];

  return (
    <Zone id="families" tone="leaf" className="overflow-x-clip py-24 lg:py-32">
      <div className="wrap grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-center xl:gap-x-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Rise>
          <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">
            <span className="block">You set the limits.</span>
            <span className="block">They ask in the chat.</span>
          </h2>
          {!short && (
            <div className="mt-7 max-w-[33rem] space-y-4 text-xl lg:text-[1.375rem] lg:leading-normal">
              <p>
                Give each child a daily or weekly limit and see what the money goes on. When they need
                more, they ask in the family chat, and you can send it from there.
              </p>
              <p>One plan covers up to five people, with shared goals you save for together.</p>
            </div>
          )}
        </Rise>

        <div className="relative mt-[17.5rem] sm:mt-[21rem] lg:mt-[21rem]">
          <Perch
            who={cast.parent}
            still
            className="absolute bottom-full left-[4%] h-[16rem] w-max sm:left-[6%] sm:h-[20rem] lg:h-[23rem]"
          />

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:items-start">
            <Panel className="rounded-[2rem] p-6 xl:p-8">
              <p className="flex items-center gap-2.5 font-semibold">
                <Mark className="size-7" />
                Your phone
              </p>
              <p className="mt-5 text-[1.4375rem] font-medium leading-[1.3] sm:text-[1.6875rem] lg:text-[1.4375rem] xl:text-[1.6875rem]">
                Jasur wants skate wheels for {PRICE}k so’m. That’s over his daily limit.
              </p>

              <div aria-live="polite" className="mt-6 min-h-[8.5rem]">
                {said ? (
                  <motion.div
                    key={answer}
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    <p className="rounded-[1.375rem] rounded-bl-md bg-mist px-5 py-4 text-lg font-medium leading-snug">
                      {said.you}
                    </p>
                    <button
                      type="button"
                      onClick={() => setAnswer(null)}
                      className="mt-2 min-h-11 font-medium underline decoration-2 underline-offset-4"
                    >
                      Change your mind
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex flex-wrap gap-2.5">
                    <button type="button" onClick={() => setAnswer("yes")} className={button("sm", "h-14 px-6 text-lg")}>
                      <motion.img layoutId="wheels-coin" src={coin} alt="" className="-ml-2 size-8" />
                      Yes, he can
                    </button>
                    <button type="button" onClick={() => setAnswer("later")} className={ghost("h-14 px-4 text-base")}>
                      Not this week
                    </button>
                    <button type="button" onClick={() => setAnswer("talk")} className={ghost("h-14 px-4 text-base")}>
                      Let’s talk first
                    </button>
                  </div>
                )}
              </div>

              <ul className="mt-4 divide-y-2 divide-ink/10 border-t-2 border-ink/10">
                {family.map((kid) => (
                  <li key={kid.name} className="flex justify-between gap-4 py-3 last:pb-0">
                    <span className="font-semibold">{kid.name}</span>
                    <span className="text-right">{kid.note}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel tone="ink" className="relative z-10 rounded-[2rem] p-6 sm:mt-24 xl:p-7">
              <p className="flex items-center gap-2.5 font-semibold">
                <Mark className="size-7" />
                Jasur’s phone
              </p>
              <p className="mt-6 flex items-end gap-4 text-[6.5rem]">
                <span className="sr-only">{answer === "yes" ? SAVED - PRICE : SAVED}k so’m</span>
                <Rolling value={answer === "yes" ? SAVED - PRICE : SAVED} unit="k" />
                {answer === "yes" && (
                  <motion.img
                    layoutId="wheels-coin"
                    src={coin}
                    alt=""
                    className="mb-1 size-14"
                    animate={{ rotate: 360 }}
                    transition={{ type: "spring", stiffness: 90, damping: 15 }}
                  />
                )}
              </p>
              <p className="mt-4 font-medium">so’m, saved for skating</p>
              <div className="mt-6 grid min-h-[7.5rem] items-end">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={answer ?? "waiting"}
                    initial={{ y: 24, scale: 0.92 }}
                    animate={{
                      y: 0,
                      scale: 1,
                      transition: { type: "spring", stiffness: 300, damping: 22, delay: 0.25 },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    className="origin-bottom-left rounded-[1.375rem] rounded-bl-md bg-slate px-5 py-4 text-lg font-medium leading-snug"
                  >
                    {said ? said.kid : "I asked Dad about the wheels. Hang on."}
                  </motion.p>
                </AnimatePresence>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </Zone>
  );
}
