import Page from "@/components/layout/Page"

import HeroSection from "./HeroSection";
import WhoSection from "./WhoSection";
import ProjectsSection from "./ProjectsSection";
import Footer from "@/components/layout/Footer";
import WhatSection from "./WhatSection";
import ElementSection from "./ElementSection";
import HowSection from "./HowSection";
import ServeSection from "./ServeSection";


export default function Home() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <HeroSection />
      <WhoSection />
      <ProjectsSection />
      <WhatSection />
      <ElementSection />
      <HowSection />
      <ServeSection />
      {/* <Footer /> */}
    </Page>
  );
}
