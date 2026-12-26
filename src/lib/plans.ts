import type { PlanId, Tone } from "@/lib/page";

export type Plan = {
  id: PlanId;
  name: string;
  /** The situation someone recognizes themselves in. */
  fits: string;
  tone: Tone;
  cost: string;
  /** What stands on the ledge: a number, or an icon where there is no limit to show. */
  stands: number | "unlimited" | "shop";
  caption: string;
  gets: string[];
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    fits: "Getting into the habit",
    tone: "sky",
    cost: "Costs nothing",
    stands: 3,
    caption: "cards",
    gets: [
      "Spending sorted from SMS and push",
      "P2P handoff to your bank app",
      "One savings goal",
      "Basic payment reminders",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    fits: "Full control of your money",
    tone: "ink",
    cost: "Price announced at launch",
    stands: "unlimited",
    caption: "cards, in so’m and dollars",
    gets: [
      "Voice and AI advice",
      "Best card and P2P limits",
      "Bill splitting",
      "Double charge alerts",
      "Subscription killer",
      "Cashback money box",
    ],
  },
  {
    id: "family",
    name: "Family",
    fits: "A whole household",
    tone: "leaf",
    cost: "Price announced at launch",
    stands: 5,
    caption: "people",
    gets: [
      "Everything in Pro",
      "See what children spend",
      "Daily and weekly limits",
      "Transfers and messages in the AI chat",
      "Shared goals",
    ],
  },
  {
    id: "business",
    name: "Business",
    fits: "A café, shop or sole trader",
    tone: "sun",
    cost: "Price announced at launch",
    stands: "shop",
    caption: "profit, costs and tax",
    gets: [
      "Profit and loss",
      "Rent and purchases under control",
      "Tax money box and calendar",
      "AI reports for the owner",
      "Export for your accountant",
    ],
  },
];
