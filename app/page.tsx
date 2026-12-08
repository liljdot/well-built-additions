import Page from "@/components/layout/Page"

import HeroSection from "./HeroSection";


export default function Home() {
  return (
    <Page className="snap-y snap-mandatory overflow-y-auto scroll-smooth">
      <HeroSection />
    </Page>
  );
}
