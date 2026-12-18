import Page from "@/components/layout/Page"
import TitleSection from "./TitleSection";
import ContactSection from "./ContactSection";




export default function Contact() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
        <TitleSection />
        <ContactSection />
    </Page>
  );
}
