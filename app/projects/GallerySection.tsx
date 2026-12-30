import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import getImages from "@/lib/getImages"
import ProjectGallery from "./ProjectsGalleryNew"

export interface ProjectsAlbum {
    interior: {
        [key: string]: string[]
    }
    exterior: {
        [key: string]: string[]
    }
}

const GallerySection: React.FC = async () => {

    const album: ProjectsAlbum = {
        interior: {
            ["Wall Art"]: await getImages("/assets/images/projects/interior/wall-art"),
            ["Room Dividers and Screens"]: await getImages("/assets/images/projects/interior/room-dividers"),
            ["Balcony Railings and Stair Balustrades"]: await getImages("/assets/images/projects/interior/balcony-railings"),
            ["Interior wall cladding and fluted panels"]: await getImages("/assets/images/projects/interior/wall-cladding"),
            ["Decorative ceiling panels and fixtures"]: await getImages("/assets/images/projects/interior/ceiling-panels"),
            ["Decorative and Parametric Wall Panels"]: await getImages("/assets/images/projects/interior/parametric-wall-panels"),
            ["Bespoke Interior and Architectural Features"]: await getImages("/assets/images/projects/interior/architectural-features")
        },
        exterior: {
            ["AC Grilles and Equipment Enclosures"]: await getImages("/assets/images/projects/exterior/ac-grilles"),
            ["Architectural Facade and Cladding"]: await getImages("/assets/images/projects/exterior/architectural-facade"),
            ["Carports and Canopies"]: await getImages("/assets/images/projects/exterior/carports"),
            ["Gates and Fencing systems"]: await getImages("/assets/images/projects/exterior/fencing-systems"),
            ["Pergolas and Outdoor Structures"]: await getImages("/assets/images/projects/exterior/outdoor-structures")
        }
    }

    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen py-20 md:py-40 overflow-y-scroll scrollbar-none">
            <ProjectGallery album={album} />

        </Section>
    )
}



export default GallerySection