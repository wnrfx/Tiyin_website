import type { PlanId, Tone } from "@/lib/page";

/* What each plan says is in the locales, under pricing.plans. */
export type Plan = {
  id: PlanId;
  name: string;
  tone: Tone;
  /** What stands on the ledge: a number, or an icon where there is no limit to show. */
  stands: number | "unlimited" | "shop";
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    tone: "sky",
    stands: 3,
  },
  {
    id: "pro",
    name: "Pro",
    tone: "ink",
    stands: "unlimited",
  },
  {
    id: "family",
    name: "Family",
    tone: "leaf",
    stands: 5,
  },
  {
    id: "business",
    name: "Business",
    tone: "sun",
    stands: "shop",
  },
];
