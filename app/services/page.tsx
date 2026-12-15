import Page from "@/components/layout/Page"
import TitleSection from "./TitleSection";
import ConstructionSection from "./ConstructionSection";
import InteriorSection from "./InteriorSection";
import ExteriorSection from "./ExteriorSection";
import ApproachSection from "./ApproachSection";
import SpaceSection from "./SpaceSection";




export default function Services() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <TitleSection />
      <ConstructionSection />
      <ExteriorSection />
      <InteriorSection />
      <ApproachSection />
      <SpaceSection />
    </Page>
  );
}
