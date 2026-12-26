import type { Copy } from "@/locales/en";
import asleep from "@/assets/asleep.webp";
import everyone from "@/assets/everyone.webp";
import offer from "@/assets/offer.webp";
import parent from "@/assets/parent.webp";
import subs from "@/assets/subs.webp";
import teen from "@/assets/teen.webp";

export { default as coin } from "@/assets/coin.webp";

/** `id` finds the description in the current language. */
export type Squirrel = { id: keyof Copy["alt"]; src: string; width: number; height: number };

/** Tiyin means squirrel. These are the needle-felted cast. */
export const cast = {
  everyone: {
    id: "everyone",
    src: everyone,
    width: 877,
    height: 900,
  },
  teen: {
    id: "teen",
    src: teen,
    width: 854,
    height: 900,
  },
  subs: {
    id: "subs",
    src: subs,
    width: 803,
    height: 900,
  },
  parent: {
    id: "parent",
    src: parent,
    width: 883,
    height: 900,
  },
  asleep: {
    id: "asleep",
    src: asleep,
    width: 1256,
    height: 560,
  },
  offer: {
    id: "offer",
    src: offer,
    width: 962,
    height: 940,
  },
} satisfies Record<string, Squirrel>;
