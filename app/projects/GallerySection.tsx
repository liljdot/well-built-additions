import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import getImages from "@/lib/getImages"
import ProjectGallery from "./ProjectGallery"

const GallerySection: React.FC = async () => {
    const construtionImages = await getImages("/assets/images/projects/construction")
    const additionImages = await getImages("/assets/images/projects/additions")

    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen py-20 md:py-40 overflow-y-scroll scrollbar-none">
            <ProjectGallery additiionImage={additionImages} constructionImages={construtionImages} />
        </Section>
    )
}



export default GallerySection