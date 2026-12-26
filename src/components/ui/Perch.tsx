import { useRef } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCopy } from "@/lib/i18n";
import type { Squirrel } from "@/lib/cast";
import { cn } from "@/utils/cn";

/** Characters rest a little below the ledge so a springy pop-up never shows where they are cut off. */
const REST = "8%";

type PerchProps = {
  who: Squirrel;
  className?: string;
  /** Override the default scroll behaviour (rise as the ledge comes into view). */
  y?: MotionValue<string>;
  /** Skip the pop-up on first render. */
  still?: boolean;
};

/**
 * A squirrel standing behind a ledge. The bottom edge of this box is the ledge:
 * nothing shows below it, so characters can duck out of sight and swap places.
 */
export function Perch({ who, className, y, still = false }: PerchProps) {
  const { alt } = useCopy();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 60%"] });
  const eased = useSpring(scrollYProgress, { stiffness: 130, damping: 22, mass: 0.5 });
  const rise = useTransform(eased, [0, 1], [reduce ? "0%" : "46%", "0%"]);

  return (
    <div
      ref={ref}
      className={cn("pointer-events-none select-none", className)}
      style={{ clipPath: "inset(-100vh -100vw 0 -100vw)" }}
    >
      <motion.div className="h-full w-full" style={{ y: y ?? rise }}>
        <AnimatePresence mode="wait" initial={!still}>
          <motion.img
            key={who.src}
            src={who.src}
            width={who.width}
            height={who.height}
            alt={alt[who.id]}
            draggable={false}
            className="h-full w-auto max-w-none"
            style={{ transformOrigin: "50% 100%" }}
            initial={{ y: "104%", rotate: -5 }}
            animate={{
              y: REST,
              rotate: 0,
              transition: { type: "spring", stiffness: 190, damping: 17, mass: 0.9 },
            }}
            exit={{ y: "104%", rotate: 4, transition: { duration: 0.24, ease: [0.6, 0, 0.9, 0.4] } }}
          />
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
