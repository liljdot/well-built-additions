import Page from "@/components/layout/Page"
import TitleSection from "./TitleSection";
import WhoSection from "./ConstructionSection";
import ServeSection from "./ServeSection";
import DeserveSection from "./DeserveSection";




export default function Services() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
     <TitleSection />   
     <WhoSection />
     {/* <DeserveSection />
     <ServeSection /> */}
    </Page>
  );
}
