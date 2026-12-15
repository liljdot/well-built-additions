import Section from "@/components/layout/Section"
import Reveal, { RevealImage } from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"
import { cn, getImages } from "@/lib/utils"
import Image from "next/image"
import { ComponentProps, FC } from "react"


const ProjectsSection: React.FC = async () => {
    const images = await getImages("/assets/images/featured");

    return (
        <Section className="flex flex-col gap-8.5 md:gap-15 min-h-[70vh] md:h-screen px-0 pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Padding>
                <Caption className="text-primary">
                    FEATURED PROJECTS
                </Caption>
            </Padding>

            <div className="flex flex-col gap-8.5 md:gap-15 lg:px-30 2xl:px-46">
                <Padding>
                    <Reveal className="w-full">
                        <H2 className="text-primary">
                            A selection of spaces we have designed, built and refined.
                        </H2>
                    </Reveal>
                </Padding>

                <Gallery images={images} />
            </div>

            <Padding>
                <Link href={"/projects"} className="flex md:self-end justify-self-end">
                    View All Projects →
                </Link>
            </Padding>
        </Section>
    )
}

interface GalleryProps {
    images: string[]
}

const Gallery: FC<GalleryProps> = ({ images }) => {

    return (
        <div className="flex h-65 md:h-auto w-full aspect-5/2 md:aspect-2/1 flex-row md:flex-col md:flex-wrap content-start items-start gap-1 md:gap-2 overflow-x-auto scrollbar-none">
            {images.map((src, i) => (
                <GalleryImage key={src} src={src} i={i} />
            ))}
        </div>
    )
}

interface GalleryImageProps {
    src: string
    i: number
}

const GalleryImage: FC<GalleryImageProps> = ({ src, i }) => {
    return (
        <div
            className={cn(`relative shrink-0 overflow-hidden h-full aspect-3/4 md:h-auto md:aspect-square md:basis-[calc((100%-0.5rem)/2)]`,
                (i + 1) % 3 === 0 && "md:basis-full"
            )}
        >
            <RevealImage>
                <Image src={src} alt="" fill sizes="288px" className="object-cover" />
            </RevealImage>
        </div>
    )
}

const Padding: FC<ComponentProps<"div">> = ({ className, ...props }) => {

    return (
        <div className={cn("px-4 md:px-0 2xl:px-0", className)} {...props}>

        </div>
    )
}

export default ProjectsSection