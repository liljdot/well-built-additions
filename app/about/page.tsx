import Page from "@/components/layout/Page"
import TitleSection from "./TitleSection";
import WhoSection from "./WhoSection";




export default function About() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
     <TitleSection />   
     <WhoSection />
    </Page>
  );
}
