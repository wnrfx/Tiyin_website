import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Panel, Rise } from "@/components/ui/kit";
import { useCopy } from "@/lib/i18n";
import { Zone, type Tone } from "@/lib/page";
import type { Copy } from "@/locales/en";

type Feature = Copy["features"]["cards"][number];

const toneOf: Tone[] = ["sun", "ink", "leaf", "sky", "dusk", "dawn"];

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
        <Panel tone={toneOf[index]} className="rounded-[2rem] lg:rounded-[2.5rem]">
          <div className="flex min-h-[21.5rem] flex-col justify-between gap-10 p-7 sm:p-10 lg:min-h-[min(62svh,33rem)] lg:p-14">
            <h3 className="text-balance break-words text-[clamp(2.125rem,5.7vw,6rem)] font-bold leading-[1.04] tracking-[-0.04em]">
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
