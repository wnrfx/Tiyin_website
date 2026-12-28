import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Badge, Panel, Rise } from "@/components/ui/kit";
import { useCopy } from "@/lib/i18n";
import { Zone, type Tone } from "@/lib/page";
import type { Status } from "@/lib/plans";
import type { Copy } from "@/locales/en";

type Feature = Copy["features"]["cards"][number];

/* In the order of features.cards. Change a status here and every language follows. */
const looks: { tone: Tone; status: Status }[] = [
  { tone: "sun", status: "early" }, // categories
  { tone: "ink", status: "early" }, // P2P limits
  { tone: "leaf", status: "early" }, // double charges and anomalies
  { tone: "sky", status: "early" }, // subscriptions
  { tone: "dusk", status: "early" }, // receipts and bill split
  { tone: "dawn", status: "early" }, // cashback and goals
  { tone: "noon", status: "early" }, // cash and debts
];

/** One feature at a time: each card slides over the last like a deck being dealt. */
export function Features() {
  const { features } = useCopy();
  const deck = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start 15%", "end end"] });

  return (
    <Zone id="features" tone="white" className="pb-16 pt-24 lg:pb-24 lg:pt-32">
      <div className="wrap">
        <Rise>
          <h2 className="headline max-w-[14em] text-[clamp(2.75rem,5.4vw,5.75rem)]">
            {features.title}
          </h2>
          <p className="mt-7 max-w-[36rem] text-xl lg:text-[1.375rem] lg:leading-normal">{features.note}</p>
        </Rise>
        <ul ref={deck} className="mt-12 lg:mt-16">
          {features.cards.map((feature, i) => (
            <Card key={i} feature={feature} index={i} total={features.cards.length} progress={scrollYProgress} />
          ))}
        </ul>
      </div>
    </Zone>
  );
}

function Card({
  feature,
  index,
  total,
  progress,
}: {
  feature: Feature;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const behind = total - 1 - index;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - behind * 0.03]);

  return (
    <li className="mb-5 last:mb-0 [@media(min-height:540px)]:sticky" style={{ top: `calc(5.75rem + ${index * 0.85}rem)` }}>
      <motion.div style={{ scale, transformOrigin: "50% 0%" }}>
        <Panel tone={looks[index].tone} className="rounded-[2rem] lg:rounded-[2.5rem]">
          <div className="flex min-h-[21.5rem] flex-col justify-between gap-10 p-7 sm:p-10 lg:min-h-[min(62svh,33rem)] lg:p-14">
            <h3 className="text-balance break-words text-[clamp(2.125rem,5.7vw,6rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              {feature.title}
            </h3>
            <div className="flex flex-col gap-x-16 gap-y-4 text-lg lg:flex-row lg:items-end lg:justify-between lg:text-xl">
              <p className="max-w-[38rem]">{feature.body}</p>
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 lg:max-w-[18rem] lg:flex-col lg:items-end lg:text-right">
                <Badge status={looks[index].status} />
                <p className="font-bold">{feature.plans}</p>
              </div>
            </div>
          </div>
        </Panel>
      </motion.div>
    </li>
  );
}
