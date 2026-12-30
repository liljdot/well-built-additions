"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Caption } from "@/components/ui/Typography"
import { cn } from "cn"
import Image from "next/image"
import { Dispatch, FC, SetStateAction, useEffect, useState, useSyncExternalStore } from "react"
import { ProjectsAlbum } from "./GallerySection"
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { WHATSAPP_LINK } from "../data"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ImageCarousel } from "./ImageCarousel"

const subscribeToHash = (callback: () => void) => {
    window.addEventListener("hashchange", callback)
    return () => window.removeEventListener("hashchange", callback)
}

const getHashSnapshot = () => window.location.hash.slice(1)

const getHashServerSnapshot = () => ""

interface Props {
    album: ProjectsAlbum
}

const ProjectGallery: FC<Props> = ({ album }) => {
    const hash = useSyncExternalStore(
        subscribeToHash,
        getHashSnapshot,
        getHashServerSnapshot
    )

    const [tabsValue, setTabsValue] = useState<string>(hash || "interior")

    useEffect(() => {
        //eslint-disable-next-line
        hash && document.getElementById("tabs")?.scrollIntoView({ behavior: "smooth" })
        //eslint-disable-next-line     
        hash && document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" })

        //eslint-disable-next-line react-hooks/set-state-in-effect
        setTabsValue(hash || "interior")
    }, [hash])

    const interiorCategories = Object.keys(album.interior)
    const exteriorCategories = Object.keys(album.exterior)
    const [selectedInteriorCategory, setSelectedInteriorCategory] = useState<string>(interiorCategories[0])
    const [selectedExteriorCategory, setSelectedExteriorCategory] = useState<string>(exteriorCategories[0])





    return (
        <>
            <Tabs id="tabs" value={tabsValue} onValueChange={setTabsValue} className={"gap-8.5  md:gap-15 hidden md:flex"}>
                <TabsList variant={"line"} className={"gap-8"}>
                    <TabsTrigger className={"font-outfit p-0"} value="interior">Interior Additions</TabsTrigger>
                    <TabsTrigger className={"font-outfit p-0"} value="exterior">Exterior Additions</TabsTrigger>
                </TabsList>
                <TabsContent value="interior">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-start justify-between">
                            <CategoryDropdown
                                categories={interiorCategories}
                                selectedCatgory={selectedInteriorCategory}
                                setSelectedCategory={setSelectedInteriorCategory}
                            />
                            <Link href={WHATSAPP_LINK} className="btn btn-primary text-white font-outfit font-normal border border-primary rounded-none" >
                                Make An Inquiry →
                            </Link>
                        </div>
                        <Gallery images={album.interior[selectedInteriorCategory]} />
                    </div>
                </TabsContent>
                <TabsContent value="exterior">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-start justify-between">
                            <CategoryDropdown
                                categories={exteriorCategories}
                                selectedCatgory={selectedExteriorCategory}
                                setSelectedCategory={setSelectedExteriorCategory}
                            />
                            <Link href={WHATSAPP_LINK} className="btn btn-primary text-white font-outfit font-normal border border-primary rounded-none" >
                                Make An Inquiry →
                            </Link>
                        </div>
                        <Gallery images={album.exterior[selectedExteriorCategory]} />
                    </div>
                </TabsContent>
            </Tabs >

            <div className="flex flex-col md:hidden gap-25">
                <div id="construction" className="flex flex-col gap-5">
                    <Caption>
                        Interior Additions
                    </Caption>

                    {/* <Gallery images={constructionImages} /> */}
                    <div className="flex flex-col gap-6">
                        <CategoryDropdown
                            categories={interiorCategories}
                            selectedCatgory={selectedInteriorCategory}
                            setSelectedCategory={setSelectedInteriorCategory}
                        />
                        <Gallery images={album.interior[selectedInteriorCategory]} />
                        <Link href={WHATSAPP_LINK} className="md:hidden w-fit self-center btn btn-primary text-white font-outfit font-normal border border-primary rounded-none" >
                            Make An Inquiry →
                        </Link>
                    </div>
                </div>

                <div id="additions" className="flex flex-col gap-5">
                    <Caption>
                        Interior and Exterior Additions
                    </Caption>

                    {/* <Gallery images={additiionImage} /> */}
                    <div className="flex flex-col gap-6">
                        <CategoryDropdown
                            categories={exteriorCategories}
                            selectedCatgory={selectedExteriorCategory}
                            setSelectedCategory={setSelectedExteriorCategory}
                        />
                        <Gallery images={album.exterior[selectedExteriorCategory]} />
                        <Link href={WHATSAPP_LINK} className="md:hidden w-fit self-center btn btn-primary text-white font-outfit font-normal border border-primary rounded-none" >
                            Make An Inquiry →
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

interface CategoryDropdownProps {
    categories: string[]
    selectedCatgory: string
    setSelectedCategory: Dispatch<SetStateAction<string>>
}

const CategoryDropdown: FC<CategoryDropdownProps> = ({ categories, selectedCatgory, setSelectedCategory }) => {

    return (
        <DropdownMenu >
            <DropdownMenuTrigger render={<button className="btn btn-ghost w-fit text-primary font-outfit font-normal border border-primary rounded-none">
                {selectedCatgory}
                <ChevronDown />
            </button>} />

            <DropdownMenuContent className={"rounded-none border border-primary w-fit"}>
                <DropdownMenuRadioGroup value={selectedCatgory} onValueChange={setSelectedCategory}>
                    {
                        categories.map(c => (<DropdownMenuRadioItem className={"justify-between btn btn-ghost w-full h-fit text-primary font-outfit font-normal rounded-none"} key={c} value={c}>
                            {c}
                        </DropdownMenuRadioItem>
                        ))
                    }
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

interface GalleryProps {
    images: string[]
}

const Gallery: FC<GalleryProps> = ({ images }) => {
    const [carouselIndex, setCarouselIndex] = useState<number | null>(null)

    return (
        <Dialog
            open={carouselIndex !== null}
            onOpenChange={(open) => {
                if (!open) setCarouselIndex(null)
            }}
        >

            <div
                className="flex w-full flex-row flex-wrap content-start items-start gap-1 lg:gap-2"
            >
                {images.map((src, i) => (
                    <GalleryImage key={src} src={src} onSelect={() => setCarouselIndex(i)} />
                ))}
            </div>

            {/* <div
                className="flex md:hidden h-65 md:h-auto w-full aspect-5/2 md:aspect-2/1 flex-row md:flex-col md:flex-wrap content-start items-start gap-1 md:gap-2 overflow-x-auto scrollbar-none"
            >
                {images.map((src, i) => (
                    <GalleryImage key={src} src={src} i={i} />
                ))}
            </div> */}
            <DialogContent className={"w-fit"}>
                <ImageCarousel index={carouselIndex} images={images} />
            </DialogContent>
        </Dialog>
    )
}

interface GalleryImageProps {
    src: string
    onSelect: () => void
}

const GalleryImage: FC<GalleryImageProps> = ({ src, onSelect }) => {

    return (
        <div
            className={cn(
                "relative shrink-0 overflow-hidden aspect-square basis-[calc((100%-0.25rem)/2)] sm:basis-[calc((100%-0.5rem)/3)] lg:basis-[calc((100%-1.5rem)/4)]",
            )}
        >
            {/* <RevealImage> */}
            <DialogTrigger
                type="button"
                onClick={onSelect}
                className="relative block size-full cursor-pointer"
            >
                <Image src={src} alt="" fill sizes="288px" className="object-cover" />
            </DialogTrigger>
            {/* </RevealImage> */}
        </div>
    )
}

export default ProjectGallery