import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/utils/cn";

/** One line of text. Old words leave upwards, new ones arrive from below. */
export function Swap({
  id,
  children,
  className,
}: {
  id: string;
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("relative -mb-[0.2em] block overflow-hidden pb-[0.2em]", className)}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={id}
          className="block whitespace-nowrap"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
