import Page from "@/components/layout/Page"

import HeroSection from "./HeroSection";
import WhoSection from "./WhoSection";
import ProjectsSection from "./ProjectsSection";


export default function Home() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <HeroSection />
      <WhoSection />
      <ProjectsSection />
    </Page>
  );
}
