import Section from "@/components/layout/Section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Caption } from "@/components/ui/Typography"
// import Reveal from "@/components/ui/Reveal"
import getImages from "@/lib/getImages"
import { cn } from "cn"
import Image from "next/image"
import { FC } from "react"

const GallerySection: React.FC = async () => {
    const construtionImages = await getImages("/assets/images/projects/construction")
    const additionImages = await getImages("/assets/images/projects/additions")

    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen py-20 md:py-40 overflow-y-scroll scrollbar-none">
            <Tabs className={"gap-8.5  md:gap-15 hidden md:flex"}>
                <TabsList variant={"line"} className={"gap-8"}>
                    <TabsTrigger className={"font-outfit p-0"} value="all">All</TabsTrigger>
                    <TabsTrigger className={"font-outfit p-0"} value="construction">Construction & Finishing</TabsTrigger>
                    <TabsTrigger className={"font-outfit p-0"} value="additions">Interior and Exterior Additions</TabsTrigger>
                </TabsList>
                <TabsContent value="all">
                    <Gallery images={[...construtionImages, ...additionImages]} />
                </TabsContent>
                <TabsContent value="construction">
                    <Gallery images={construtionImages} />
                </TabsContent>
                <TabsContent value="additions">
                    <Gallery images={additionImages} />
                </TabsContent>
            </Tabs>

            <div className="flex flex-col md:hidden gap-25">
                <div className="flex flex-col gap-5">
                    <Caption>
                        Construction & Finishing
                    </Caption>

                    <Gallery images={construtionImages} />
                </div>

                <div className="flex flex-col gap-5">
                    <Caption>
                        Interior and Exterior Additions
                    </Caption>

                    <Gallery images={additionImages} />
                </div>
            </div>
        </Section>
    )
}

interface GalleryProps {
    images: string[]
}

const Gallery: FC<GalleryProps> = ({ images }) => {
    const groups = Array.from(
        { length: Math.ceil(images.length / 5) },
        (_, i) => images.slice(i * 5, i * 5 + 5)
    )

    return (
        <>
            <div className="hidden md:flex flex-col gap-1 md:gap-2">
                {groups.map((group, groupIndex) => (
                    <div
                        key={groupIndex}
                        className="flex h-65 md:h-auto w-full aspect-5/2 md:aspect-2/1 flex-row md:flex-col md:flex-wrap content-start items-start gap-1 md:gap-2 overflow-x-auto scrollbar-none"
                    >
                        {group.map((src, i) => (
                            <GalleryImage key={src} src={src} i={i} groupIndex={groupIndex} />
                        ))}
                    </div>
                ))}
            </div>

            <div
                className="flex md:hidden h-65 md:h-auto w-full aspect-5/2 md:aspect-2/1 flex-row md:flex-col md:flex-wrap content-start items-start gap-1 md:gap-2 overflow-x-auto scrollbar-none"
            >
                {images.map((src, i) => (
                    <GalleryImage key={src} src={src} i={i} groupIndex={1} />
                ))}
            </div>
        </>
    )
}

interface GalleryImageProps {
    src: string
    i: number
    groupIndex: number
}

const FULL_BASIS_INDICES = [2, 4, 0] as const

const GalleryImage: FC<GalleryImageProps> = ({ src, i, groupIndex }) => {
    const isFull = i === FULL_BASIS_INDICES[groupIndex % FULL_BASIS_INDICES.length]

    return (
        <div
            className={cn(
                "relative shrink-0 overflow-hidden h-full aspect-3/4 md:h-auto md:aspect-square md:basis-[calc((100%-0.5rem)/2)]",
                isFull && "md:basis-full"
            )}
        >
            {/* <RevealImage> */}
            <Image src={src} alt="" fill sizes="288px" className="object-cover" />
            {/* </RevealImage> */}
        </div>
    )
}

export default GallerySection