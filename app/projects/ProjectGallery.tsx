"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Caption } from "@/components/ui/Typography"
import { cn } from "cn"
import Image from "next/image"
import { FC, useEffect, useState, useSyncExternalStore } from "react"

const subscribeToHash = (callback: () => void) => {
    window.addEventListener("hashchange", callback)
    return () => window.removeEventListener("hashchange", callback)
}

const getHashSnapshot = () => window.location.hash.slice(1)

const getHashServerSnapshot = () => ""

interface Props {
    constructionImages: string[]
    additiionImage: string[]
}

const ProjectGallery: FC<Props> = ({ additiionImage, constructionImages }) => {
    const hash = useSyncExternalStore(
        subscribeToHash,
        getHashSnapshot,
        getHashServerSnapshot
    )

    const [tabsValue, setTabsValue] = useState<string>(hash || "all")

    useEffect(() => {
        //eslint-disable-next-line
        hash && document.getElementById("tabs")?.scrollIntoView({ behavior: "smooth" })
        //eslint-disable-next-line     
        hash && document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" })

        //eslint-disable-next-line react-hooks/set-state-in-effect
        setTabsValue(hash || "all")
    }, [hash])

    return (
        <>
            <Tabs id="tabs" value={tabsValue} onValueChange={setTabsValue} className={"gap-8.5  md:gap-15 hidden md:flex"}>
                <TabsList variant={"line"} className={"gap-8"}>
                    <TabsTrigger className={"font-outfit p-0"} value="all">All</TabsTrigger>
                    <TabsTrigger className={"font-outfit p-0"} value="construction">Construction & Finishing</TabsTrigger>
                    <TabsTrigger className={"font-outfit p-0"} value="additions">Interior and Exterior Additions</TabsTrigger>
                </TabsList>
                <TabsContent value="all">
                    <Gallery images={[...constructionImages, ...additiionImage]} />
                </TabsContent>
                <TabsContent value="construction">
                    <Gallery images={constructionImages} />
                </TabsContent>
                <TabsContent value="additions">
                    <Gallery images={additiionImage} />
                </TabsContent>
            </Tabs>

            <div className="flex flex-col md:hidden gap-25">
                <div id="construction" className="flex flex-col gap-5">
                    <Caption>
                        Construction & Finishing
                    </Caption>

                    <Gallery images={constructionImages} />
                </div>

                <div id="additions" className="flex flex-col gap-5">
                    <Caption>
                        Interior and Exterior Additions
                    </Caption>

                    <Gallery images={additiionImage} />
                </div>
            </div>
        </>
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

export default ProjectGallery