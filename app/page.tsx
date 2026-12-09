import Page from "@/components/layout/Page"

import HeroSection from "./HeroSection";
import WhoSection from "./WhoSection";
import Section from "@/components/layout/Section";


export default function Home() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <HeroSection />
      <WhoSection />
      <Section className="snap-start h-full">
pewpw
      </Section>
    </Page>
  );
}
