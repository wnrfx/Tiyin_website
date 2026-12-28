import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Icon } from "@phosphor-icons/react";
import { Basket } from "@phosphor-icons/react/dist/csr/Basket";
import { Handshake } from "@phosphor-icons/react/dist/csr/Handshake";
import { Headphones } from "@phosphor-icons/react/dist/csr/Headphones";
import { Taxi } from "@phosphor-icons/react/dist/csr/Taxi";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Badge, Panel, Rise, button, ghost } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { useCopy } from "@/lib/i18n";
import { Zone, usePage } from "@/lib/page";
import { cn } from "@/utils/cn";

type Item = {
  id: "bazaar" | "taxi" | "loan" | "goal";
  /** Thousands of so’m. */
  price: number;
  Icon: Icon;
};

const items: Item[] = [
  { id: "bazaar", price: 30, Icon: Basket },
  { id: "taxi", price: 14, Icon: Taxi },
  { id: "loan", price: 20, Icon: Handshake },
  { id: "goal", price: 640, Icon: Headphones },
];

const START = 85;

type Message = { id: number; mine: boolean; text: string; deciding?: Item };

const OPENING = 3;

export function Assistant() {
  const { short } = usePage();
  const { assistant: say, money, sums } = useCopy();
  const opening: Message[] = say.opening.map((text, id) => ({ id, mine: id === 1, text }));
  const [left, setLeft] = useState(START);
  const [log, setLog] = useState<Message[]>(opening);
  const [kept, setKept] = useState<Item[]>([]);
  const [settled, setSettled] = useState<string[]>([]);
  const nextId = useRef(OPENING);

  const chat = (mine: string, reply: string, deciding?: Item) => {
    const id = nextId.current;
    nextId.current += 2;
    setLog((l) =>
      [
        ...l.map((m) => ({ ...m, deciding: undefined })),
        { id, mine: true, text: mine },
        { id: id + 1, mine: false, text: reply, deciding },
      ].slice(-8),
    );
  };

  const settle = (item: Item) => setSettled((s) => [...s, item.id]);

  const tell = (item: Item) => {
    const after = left - item.price;
    if (item.id === "goal") {
      chat(say.goalAsk, say.goalReply, item);
      return;
    }
    settle(item);
    if (item.id === "taxi") {
      chat(say.taxiAsk, say.taxiReply(money(left)));
    } else if (item.id === "bazaar") {
      setLeft(after);
      chat(say.bazaarAsk, say.bazaarReply(money(after)));
    } else {
      setLeft(after);
      setKept((k) => [...k, item]);
      chat(say.loanAsk, say.loanReply(money(after)));
    }
  };

  const save = (item: Item) => {
    settle(item);
    setKept((k) => [...k, item]);
    chat(say.goalYesAsk, say.goalYesReply);
  };

  const skip = () => chat(say.goalNoAsk, say.goalNoReply);

  const clear = (item: Item) => {
    setKept((k) => k.filter((x) => x.id !== item.id));
    if (item.id === "loan") {
      setLeft(left + item.price);
      chat(say.paidAsk, say.paidReply(money(left + item.price)));
    } else {
      setSettled((s) => s.filter((id) => id !== item.id));
      chat(say.goalDropAsk, say.goalDropReply);
    }
  };

  const reset = () => {
    setLeft(START);
    setKept([]);
    setSettled([]);
    setLog(opening);
  };

  return (
    <Zone id="assistant" tone="sun" className="overflow-x-clip py-24 lg:py-32">
      <div className="wrap grid gap-x-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
        <Rise className="lg:order-2">
          <Badge status="early" className="mb-5" />
          <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">
            <span className="block">{say.title[0]}</span>
            <span className="block">{say.title[1]}</span>
          </h2>
          {!short && (
            <div className="mt-7 max-w-[34rem] space-y-4 text-xl lg:text-[1.375rem] lg:leading-normal">
              <p>{say.body[0]}</p>
              <p>{say.body[1]}</p>
            </div>
          )}
        </Rise>

        <div className="relative mt-[17.5rem] sm:mt-[20rem] lg:order-1 lg:mt-[21rem]">
          <Perch
            who={cast.teen}
            still
            className="absolute bottom-full right-[6%] h-[16rem] w-max sm:h-[19rem] lg:left-[9%] lg:right-auto lg:h-[23rem]"
          />

          <Panel className="rounded-[2rem] p-5 sm:p-8">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-stretch gap-5 sm:gap-8">
              <div>
                <p className="font-semibold">{say.today}</p>
                <p className="mt-4 flex text-[6.25rem] wordy:text-[4.75rem] sm:text-[8.5rem] sm:wordy:text-[7rem]">
                  <span className="sr-only">{money(left)} {sums}</span>
                  <Rolling value={left} unit="k" />
                </p>
              </div>
              <Shelf kept={kept} onClear={clear} />
            </div>

            <div
              role="log"
              aria-label={say.chat}
              className="mt-5 flex h-[17.5rem] flex-col justify-end gap-2.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_2.5rem)] sm:h-[16rem]"
            >
              {log.map((m) => (
                <Bubble key={m.id} message={m} onSave={save} onSkip={skip} />
              ))}
            </div>

            <div className="mt-6 flex min-h-11 items-center justify-between gap-4">
              <p className="whitespace-nowrap font-semibold">{say.prompt}</p>
              {settled.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="min-h-11 whitespace-nowrap font-medium underline decoration-2 underline-offset-4"
                >
                  {say.reset}
                </button>
              )}
            </div>
            <ul className="mt-1.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {items.map((item) => {
                const state = settled.includes(item.id) ? say.items[item.id].done : null;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      disabled={state !== null}
                      onClick={() => tell(item)}
                      className={cn(
                        "flex h-full w-full flex-col rounded-2xl border-2 p-3.5 text-left leading-tight transition-[transform,background-color,border-color] duration-200 ease-settle",
                        state
                          ? "border-ink/15 text-ink/70"
                          : "border-ink hover:-translate-y-0.5 hover:bg-sun active:translate-y-0 active:scale-[0.97]",
                      )}
                    >
                      <item.Icon weight="fill" className="size-6" />
                      <span className="mb-1 mt-3 font-semibold">{say.items[item.id].name}</span>
                      <span className="mt-auto">{state ?? money(item.price)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </Zone>
  );
}

function Bubble({
  message,
  onSave,
  onSkip,
}: {
  message: Message;
  onSave: (item: Item) => void;
  onSkip: () => void;
}) {
  const { assistant: say } = useCopy();
  const { mine, text, deciding, id } = message;
  const first = id < OPENING;

  return (
    <motion.div
      layout="position"
      initial={first ? false : { opacity: 0, y: 26, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 27, delay: mine ? 0 : 0.18, layout: { type: "spring", stiffness: 360, damping: 34 } }}
      className={cn(
        "shrink-0 rounded-[1.375rem] px-5 font-medium leading-snug",
        mine
          ? "origin-bottom-right self-end rounded-br-md bg-ink py-3 text-lg text-white"
          : "max-w-[30rem] origin-bottom-left self-start rounded-bl-md bg-mist py-3.5 text-lg sm:text-xl",
      )}
    >
      <p>{text}</p>
      {deciding && (
        <div className="mb-1 mt-3.5 flex flex-wrap gap-2">
          <button type="button" className={button("sm", "h-11")} onClick={() => onSave(deciding)}>
            {say.goalYes}
          </button>
          <button type="button" className={ghost("h-11")} onClick={onSkip}>
            {say.goalNo}
          </button>
        </div>
      )}
    </motion.div>
  );
}

/** Debts and goals stay on show next to today's number. */
function Shelf({ kept, onClear }: { kept: Item[]; onClear: (item: Item) => void }) {
  const { assistant: say } = useCopy();

  if (kept.length === 0) {
    return (
      <p className="grid place-items-center rounded-2xl border-2 border-dashed border-ink/25 p-4 text-center leading-snug text-ink/75">
        {say.empty}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      <AnimatePresence initial={false} mode="popLayout">
        {kept.map((item) => (
          <motion.li
            key={item.id}
            layout
            initial={{ y: 60, scale: 0.85 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="flex flex-1 flex-wrap items-center justify-between gap-x-4 rounded-2xl bg-sun px-4 py-2.5 leading-snug"
          >
            <span>
              <span className="block font-semibold">{item.id === "loan" ? say.aziz : say.items[item.id].name}</span>
              <span className="block text-base sm:text-lg">
                {item.id === "loan" ? say.owes : say.weekly}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onClear(item)}
              className="min-h-10 font-medium underline decoration-2 underline-offset-4"
            >
              {item.id === "loan" ? say.paid : say.drop}
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
