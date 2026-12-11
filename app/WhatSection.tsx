import Section from "@/components/layout/Section"
import GlassCard from "@/components/liquid-glass/glass-card"
import Reveal from "@/components/ui/Reveal"
import { Caption, H2, H3 } from "@/components/ui/Typography"
import { cn } from "cn"
import Link from "next/link"
import { FC } from "react"

const WhatSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                WHAT WE DO
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                <Reveal className="w-full">
                    <H2 className="text-primary">
                        Integrated Solutions, from Structure to Finish
                    </H2>
                </Reveal>

                <Reveal className="w-full" delay={0.6}>
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                        One partner for design, construction, fabrication and installation.
                    </p>
                </Reveal>
            </div>

            <ServicesList />

            <Link href={"/services"} className="flex md:self-end justify-self-end">
                Explore Our Services →
            </Link>
        </Section>
    )
}

interface Service {
    bgClassname: string
    title: string
    description: string
}

const ServicesList: FC = () => {
    const services: Service[] = [
        {
            bgClassname: "bg-[url('/assets/images/construction-image.png')]",
            description: "Residential and commercial construction, renovation, interior design and premium finishes.",
            title: "Construction & Finishing"
        },
        {
            bgClassname: "bg-[url('/assets/images/exterior-image.png')]",
            description: "Facades, screens, gates, canopies and pergolas that give exterior spaces character",
            title: "Exterior Additions"
        },
        {
            bgClassname: "bg-[url('/assets/images/interior-image.png')]",
            description: "Bespoke wall panels, dividers, balustrades, metalwork and features that elevate interiors.",
            title: "Interior Additions"
        }
    ]

    return (
        <div className="flex flex-col md:flex-row gap-4 shrink-0 items-start">
            {
                services.map((s, i) => <ServiceCard index={i} key={s.title} service={s} />)
            }
        </div>
    )
}

const ServiceCard: FC<{ service: Service, index: number }> = ({ service, index }) => {

    return (
        <div className={cn("flex flex-col justify-end w-full md:basis-[calc((100%-2.5rem)/3)] aspect-[1.36] md:aspect-[1/1.41] bg-cover p-5",
            service.bgClassname,
            index === 0 ? "md:mt-25" : index === 1 ? "md:mt-50" : ""
        )}>
            <GlassCard live blur={0.6} tint={0.2} className="flex w-full  text-white rounded-none">
                <div className="flex flex-col md:gap-4.5 text-white bg-gray-950/50 p-5 w-full text-center">
                    <H3 className="font-medium">
                        {service.title}
                    </H3>

                    <p className="text-sm lg:text-base font-outfit">
                        {service.description}
                    </p>
                </div>
            </GlassCard>
        </div>
    )
}

export default WhatSection