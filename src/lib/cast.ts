import asleep from "@/assets/asleep.webp";
import everyone from "@/assets/everyone.webp";
import offer from "@/assets/offer.webp";
import parent from "@/assets/parent.webp";
import subs from "@/assets/subs.webp";
import teen from "@/assets/teen.webp";

export { default as coin } from "@/assets/coin.webp";

export type Squirrel = { src: string; width: number; height: number; alt: string };

/** Tiyin means squirrel. These are the needle-felted cast. */
export const cast = {
  everyone: {
    src: everyone,
    width: 877,
    height: 900,
    alt: "A felted red squirrel holding up a single brass coin",
  },
  teen: {
    src: teen,
    width: 854,
    height: 900,
    alt: "A felted teenage squirrel in headphones and a green hoodie, holding a bubble tea and looking at something else",
  },
  subs: {
    src: subs,
    width: 803,
    height: 900,
    alt: "A worried felted squirrel hugging a wobbling tower of app icons",
  },
  parent: {
    src: parent,
    width: 883,
    height: 900,
    alt: "A felted parent squirrel in round glasses holding a coin out of reach of two small squirrels",
  },
  asleep: {
    src: asleep,
    width: 1256,
    height: 560,
    alt: "A felted squirrel fast asleep on its tail with three coins tucked under one paw",
  },
  offer: {
    src: offer,
    width: 962,
    height: 940,
    alt: "A felted red squirrel leaning in and offering you one brass coin",
  },
} satisfies Record<string, Squirrel>;
