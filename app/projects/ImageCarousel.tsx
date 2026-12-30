import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

interface Props {
    images: string[]
    index: number | null
}

export function ImageCarousel({ images, index }: Props) {
    return (
        <Carousel opts={{ startIndex: index ?? 0 }}>
            <CarouselContent className="aspect-square w-75 sm:w-100 md:w-150">
                {images.map((src) => (
                    <CarouselItem key={src} className="">
                        <div className="relative p-1 size-full flex items-center justify-center overflow-hidden">
                            {/* <Card className="py-0"> */}
                                {/* <CardContent className="relative size-50 flex aspect-square items-center justify-center overflow-hidden p-0"> */}
                                    <Image
                                        src={src}
                                        alt=""
                                        fill
                                        className="object-cover"
                                    />
                                {/* </CardContent> */}
                            {/* </Card> */}
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
}