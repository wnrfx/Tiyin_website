import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Assistant } from "@/components/Assistant";
import { Business } from "@/components/Business";
import { Day } from "@/components/Day";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { How } from "@/components/How";
import { Legal } from "@/components/Legal";
import { Nav } from "@/components/Nav";
import { Parents } from "@/components/Parents";
import { Pricing } from "@/components/Pricing";
import { Questions } from "@/components/Questions";
import { Footer, Start } from "@/components/Start";
import { Subs } from "@/components/Subs";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { PageProvider, usePage } from "@/lib/page";
import { legalPage } from "@/lib/route";
import { openAtHash, startSmoothScroll } from "@/lib/scroll";

export default function App() {
  useEffect(startSmoothScroll, []);
  useEffect(openAtHash, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <PageProvider>
          <Nav />
          {legalPage ? <Legal id={legalPage} /> : <Sections />}
          <Footer />
        </PageProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

function Sections() {
  const { short } = usePage();
  const { lang } = useLanguage();

  return (
    <main>
      <Hero />
      <How />
      {!short && <Day />}
      {/* The chat so far is already written in one language, so a new language starts it over. */}
      <Assistant key={lang} />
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
