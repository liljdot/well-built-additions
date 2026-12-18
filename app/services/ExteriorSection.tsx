import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"

const ExteriorSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                Exterior Additions
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Architectural elements that give a building its character.
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    We design, fabricate and install exterior elements that improve how a property works and how it looks. That ranges from striking facades and screens to gates, canopies and outdoor structures, and it includes concealing the functional details that usually spoil a facade.
                    <br /><br />
                    Architectural Facades and Cladding · Balcony Railings and Balustrades · Gates and Fencing Systems · Exterior Decorative Screens · AC Grilles and Equipment Enclosures · Duct Covers and Screening Systems · Carports and Canopies · Entrance Canopies · Pergolas and Outdoor Structures · Exterior Wall Features and Cladding · Architectural Planters and Decorative Elements · Outdoor Privacy Screens · Custom Outdoor Architectural Structures
                </p>
                {/* </Reveal> */}
            </div>

            <Link href={"/projects#additions"} className="flex md:self-end justify-self-end">
                See Exterior Projects →
            </Link>
        </Section>
    )
}

export default ExteriorSection