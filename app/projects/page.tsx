import Page from "@/components/layout/Page"
import TitleSection from "./TitleSection";
import GallerySection from "./GallerySection";




export default function Projects() {
  return (
    <Page className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
        <TitleSection />
        <GallerySection />
    </Page>
  );
}
