import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Assistant } from "@/components/Assistant";
import { Business } from "@/components/Business";
import { Day } from "@/components/Day";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Parents } from "@/components/Parents";
import { Pricing } from "@/components/Pricing";
import { Questions } from "@/components/Questions";
import { Footer, Start } from "@/components/Start";
import { Subs } from "@/components/Subs";
import { PageProvider, usePage } from "@/lib/page";
import { startSmoothScroll } from "@/lib/scroll";

export default function App() {
  useEffect(startSmoothScroll, []);

  return (
    <MotionConfig reducedMotion="user">
      <PageProvider>
        <Nav />
        <Sections />
        <Footer />
      </PageProvider>
    </MotionConfig>
  );
}

function Sections() {
  const { short } = usePage();

  return (
    <main>
      <Hero />
      {!short && <Day />}
      <Assistant />
      <Subs />
      <Parents />
      <Business />
      {!short && <Features />}
      <Pricing />
      {!short && <Questions />}
      <Start />
    </main>
  );
}
