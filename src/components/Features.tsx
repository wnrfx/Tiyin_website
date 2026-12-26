import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Panel, Rise } from "@/components/ui/kit";
import { Zone, type Tone } from "@/lib/page";

type Feature = { tone: Tone; title: string; body: string; plans: string };

const features: Feature[] = [
  {
    tone: "sun",
    title: "Scan the receipt. Split the table.",
    body: "Scan the Soliq QR code or photograph a paper bill. Tiyin divides the dishes and the service charge, and shows what each person owes.",
    plans: "Pro and Family",
  },
  {
    tone: "ink",
    title: "Charged twice? You’ll hear about it.",
    body: "Get a push when a terminal takes the same amount twice, a subscription gets more expensive, or a category jumps past your usual.",
    plans: "Pro, Family and Business",
  },
  {
    tone: "leaf",
    title: "Send from the card that’s still free.",
    body: "Tiyin counts your monthly fee-free P2P limits across Uzum, TBC, AVO, Humo and Uzcard. It also tells you which card earns more cashback.",
    plans: "Pro and Family",
  },
  {
    tone: "sky",
    title: "All your cashback in one money box.",
    body: "Cashback from every bank card is added up in one place and counted towards your goal, with no upper limit.",
    plans: "Pro and Family",
  },
  {
    tone: "dusk",
    title: "Round up the change. Reach the goal.",
    body: "Pick a goal and Tiyin works out the weekly amount, shows your progress and reminds you to move the money in your bank app.",
    plans: "Free, Pro and Family",
  },
  {
    tone: "dawn",
    title: "Know what you bought at the shop.",
    body: "Scan the QR code on a receipt from Korzinka, Havas and other shops to see your spending product by product.",
    plans: "Pro and Family",
  },
];

/** One feature at a time: each card slides over the last like a deck being dealt. */
export function Features() {
  const deck = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start 15%", "end end"] });

  return (
    <Zone id="features" tone="white" className="pb-16 pt-24 lg:pb-24 lg:pt-32">
      <div className="wrap">
        <Rise>
          <h2 className="headline max-w-[14em] text-[clamp(2.75rem,5.4vw,5.75rem)]">
            Small jobs you can stop doing
          </h2>
        </Rise>
        <ul ref={deck} className="mt-12 lg:mt-16">
          {features.map((feature, i) => (
            <Card key={feature.title} feature={feature} index={i} progress={scrollYProgress} />
          ))}
        </ul>
      </div>
    </Zone>
  );
}

function Card({
  feature,
  index,
  progress,
}: {
  feature: Feature;
  index: number;
  progress: MotionValue<number>;
}) {
  const behind = features.length - 1 - index;
  const scale = useTransform(progress, [index / features.length, 1], [1, 1 - behind * 0.03]);

  return (
    <li className="mb-5 last:mb-0 [@media(min-height:540px)]:sticky" style={{ top: `calc(5.75rem + ${index * 0.85}rem)` }}>
      <motion.div style={{ scale, transformOrigin: "50% 0%" }}>
        <Panel tone={feature.tone} className="rounded-[2rem] lg:rounded-[2.5rem]">
          <div className="flex min-h-[21.5rem] flex-col justify-between gap-10 p-7 sm:p-10 lg:min-h-[min(62svh,33rem)] lg:p-14">
            <h3 className="text-balance text-[clamp(2.125rem,5.7vw,6rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              {feature.title}
            </h3>
            <div className="flex flex-col gap-x-16 gap-y-4 text-lg lg:flex-row lg:items-end lg:justify-between lg:text-xl">
              <p className="max-w-[38rem]">{feature.body}</p>
              <p className="shrink-0 font-bold">{feature.plans}</p>
            </div>
          </div>
        </Panel>
      </motion.div>
    </li>
  );
}
