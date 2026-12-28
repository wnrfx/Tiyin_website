import type { PlanId, Tone } from "@/lib/page";
import type { Copy } from "@/locales/en";

export type Status = keyof Copy["status"];

/* What each plan says is in the locales, under pricing.plans. */
export type Plan = {
  id: PlanId;
  name: string;
  tone: Tone;
  /** What stands on the ledge: a number, or an icon where there is no limit to show. */
  stands: number | "unlimited" | "student" | "shop";
  /** Whether it is in the early-access app or still on the roadmap. */
  status: Status;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    tone: "sky",
    stands: 3,
    status: "early",
  },
  {
    id: "pro",
    name: "Pro",
    tone: "ink",
    stands: "unlimited",
    status: "early",
  },
  {
    id: "student",
    name: "Student",
    tone: "dusk",
    stands: "student",
    status: "soon",
  },
  {
    id: "family",
    name: "Family",
    tone: "leaf",
    stands: 5,
    status: "soon",
  },
  {
    id: "business",
    name: "Business",
    tone: "sun",
    stands: "shop",
    status: "soon",
  },
];
