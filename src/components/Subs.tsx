import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Icon } from "@phosphor-icons/react";
import { Barbell } from "@phosphor-icons/react/dist/csr/Barbell";
import { Camera } from "@phosphor-icons/react/dist/csr/Camera";
import { Cloud } from "@phosphor-icons/react/dist/csr/Cloud";
import { CookingPot } from "@phosphor-icons/react/dist/csr/CookingPot";
import { FilmSlate } from "@phosphor-icons/react/dist/csr/FilmSlate";
import { FlowerLotus } from "@phosphor-icons/react/dist/csr/FlowerLotus";
import { GameController } from "@phosphor-icons/react/dist/csr/GameController";
import { MusicNotes } from "@phosphor-icons/react/dist/csr/MusicNotes";
import { ShieldCheck } from "@phosphor-icons/react/dist/csr/ShieldCheck";
import { ShoppingBag } from "@phosphor-icons/react/dist/csr/ShoppingBag";
import { Television } from "@phosphor-icons/react/dist/csr/Television";
import { Translate } from "@phosphor-icons/react/dist/csr/Translate";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Rise, button, ghost } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { Zone, usePage } from "@/lib/page";
import { som } from "@/lib/som";
import { cn } from "@/utils/cn";

type App = {
  name: string;
  price: number;
  status: string;
  /** Something looks wrong with this one. */
  flagged?: boolean;
  Icon: Icon;
  tile: string;
  glyph: string;
};

const cream = "#f4ead9";
const marigold = "#f4b52c";
const coral = "#f0694e";
const pink = "#f2a9b2";
const moss = "#7d9c49";
const sky = "#7fd3e6";
const ink = "#0d2b34";

/* Example prices, in thousands of so’m. Flagged ones add up to 96k, the number in the hero. */
const apps: App[] = [
  { name: "Spotify", price: 30, status: "due on the 3rd", Icon: MusicNotes, tile: marigold, glyph: ink },
  { name: "Extra TV", price: 22, status: "price went up", flagged: true, Icon: Television, tile: cream, glyph: ink },
  { name: "Storage", price: 12, status: "due on the 9th", Icon: Cloud, tile: pink, glyph: ink },
  { name: "Workouts", price: 19, status: "trial ended", flagged: true, Icon: Barbell, tile: moss, glyph: ink },
  { name: "Languages", price: 28, status: "due on the 14th", Icon: Translate, tile: sky, glyph: ink },
  { name: "Filters", price: 14, status: "trial ended", flagged: true, Icon: Camera, tile: coral, glyph: ink },
  { name: "Calm sounds", price: 11, status: "charged twice", flagged: true, Icon: FlowerLotus, tile: pink, glyph: ink },
  { name: "Yandex Plus", price: 35, status: "due on the 18th", Icon: FilmSlate, tile: coral, glyph: ink },
  { name: "VPN", price: 13, status: "price went up", flagged: true, Icon: ShieldCheck, tile: sky, glyph: ink },
  { name: "PS Plus", price: 90, status: "due on the 21st", Icon: GameController, tile: cream, glyph: ink },
  { name: "Meal plans", price: 17, status: "trial ended", flagged: true, Icon: CookingPot, tile: marigold, glyph: ink },
  { name: "Uzum", price: 25, status: "due on the 27th", Icon: ShoppingBag, tile: moss, glyph: ink },
];

const everything = apps.reduce((sum, a) => sum + a.price, 0);
const words = ["none", "one", "two", "three", "four", "five", "six"];

export function Subs() {
  const { short, setSwept } = usePage();
  const [gone, setGone] = useState<string[]>([]);
  const timers = useRef<number[]>([]);

  const live = apps.filter((a) => !gone.includes(a.name));
  const flagged = live.filter((a) => a.flagged);
  const total = live.reduce((sum, a) => sum + a.price, 0);
  const saved = everything - total;

  useEffect(() => setSwept(saved), [saved, setSwept]);

  const stopTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => stopTimers, []);

  const cancel = (name: string) => setGone((g) => (g.includes(name) ? g : [...g, name]));
  const sweep = () => {
    stopTimers();
    timers.current = flagged.map((a, i) => window.setTimeout(() => cancel(a.name), i * 140));
  };
  const restore = () => {
    stopTimers();
    setGone([]);
  };

  return (
    <Zone id="subscriptions" tone="ink" className="overflow-x-clip pb-24 pt-24 lg:pb-32 lg:pt-32">
      <div className="wrap">
        <div className="relative">
          <Rise className="max-w-[52rem] lg:pb-24 lg:pr-24">
            <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">
              You’re paying for apps you forgot about.
            </h2>
            {!short && (
              <p className="mt-7 max-w-[36rem] text-xl lg:max-w-[30rem] lg:text-[1.375rem] lg:leading-normal xl:max-w-[36rem]">
                Tiyin finds subscriptions in your bank messages, reminds you before each monthly or
                yearly charge, and flags the odd ones. Tap one to cancel it, or sweep them all.
              </p>
            )}
          </Rise>
          <Perch
            who={flagged.length === 0 ? cast.everyone : cast.subs}
            still
            className="ml-auto mr-[4%] mt-8 h-[17rem] w-max sm:h-[20rem] lg:absolute lg:bottom-0 lg:right-[3%] lg:m-0 lg:h-[22rem] xl:h-[27rem]"
          />
        </div>

        <div className="grid gap-x-14 gap-y-10 overflow-hidden rounded-[2rem] bg-slate p-5 min-[360px]:p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_19.5rem] lg:rounded-[2.5rem] lg:p-12">
          <div className="lg:order-2 lg:self-center">
            <p className="font-semibold">Every month, in this example</p>
            <p className="mt-5 flex text-[7.5rem] lg:text-[9.5rem]">
              <span className="sr-only">{som(total)} so’m</span>
              <Rolling value={total} places={3} unit="k" />
            </p>
            <p aria-live="polite" className="mt-6 min-h-[3.4rem] max-w-[22rem] leading-snug">
              {saved === 0
                ? "Half of these have a surprise in them."
                : `You’d keep ${som(saved)} so’m a month. That’s ${som(saved * 12)} a year.`}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {flagged.length > 0 && (
                <button type="button" onClick={sweep} className={button("md", "h-auto min-h-14 max-w-full shrink bg-sun px-6 py-3 leading-tight text-ink")}>
                  Sweep the {words[flagged.length]} it flagged
                </button>
              )}
              {saved > 0 && (
                <button type="button" onClick={restore} className={ghost("h-14 px-6")}>
                  Put them back
                </button>
              )}
            </div>
          </div>

          <ul className="grid grid-cols-3 content-start gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-9 xl:grid-cols-6 lg:order-1">
            <AnimatePresence mode="popLayout" initial={false}>
              {live.map((a, i) => (
                <motion.li
                  key={a.name}
                  layout
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  exit={{
                    y: 420,
                    rotate: i % 2 ? 34 : -28,
                    opacity: 0,
                    transition: { duration: 0.6, ease: [0.5, 0, 0.85, 0.5] },
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                >
                  <Tile app={a} onCancel={() => cancel(a.name)} />
                </motion.li>
              ))}
              {gone.map((name, i) => (
                <motion.li
                  key={`space-${i}`}
                  layout
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.35 } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  data-was={name}
                >
                  <span className="mx-auto block aspect-square w-full max-w-[6.25rem] rounded-[27%] border-2 border-dashed border-white/20" />
                  <span className="invisible mt-3 block text-base leading-tight">
                    <span className="block font-semibold">Gone</span>
                    <span className="mt-1 block text-[0.9375rem]">now</span>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </Zone>
  );
}

function Tile({ app, onCancel }: { app: App; onCancel: () => void }) {
  return (
    <button
      type="button"
      onClick={onCancel}
      aria-label={`Cancel ${app.name}, ${som(app.price)} so’m a month, ${app.status}`}
      className="app-tile group block w-full rounded-2xl text-center leading-tight active:scale-95"
    >
      <span className="app-face relative mx-auto block aspect-square w-full max-w-[6.25rem]">
        <span
          className={cn(
            "grid h-full w-full place-items-center rounded-[27%] transition-opacity duration-300 group-hover:opacity-100",
            app.flagged && "opacity-45",
          )}
          style={{ backgroundColor: app.tile, color: app.glyph }}
        >
          <app.Icon weight="fill" className="h-1/2 w-1/2" />
        </span>
        <span className="absolute -right-2.5 -top-2.5 rounded-full border-4 border-slate bg-white px-2 py-0.5 text-[0.9375rem] font-bold text-ink">
          {som(app.price)}
        </span>
      </span>
      <span className="mt-3 block text-base font-semibold">{app.name}</span>
      <span className="mt-1 grid text-[0.9375rem] text-white/75">
        <span className="transition-opacity [grid-area:1/1] group-hover:opacity-0 group-focus-visible:opacity-0">
          {app.status}
        </span>
        <span className="opacity-0 transition-opacity [grid-area:1/1] group-hover:opacity-100 group-focus-visible:opacity-100">
          Cancel
        </span>
      </span>
    </button>
  );
}
