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
                    We design, fabricate and install architectural elements for exterior spaces, including custom laser-cut features, facades, screens and outdoor structures. Our work enhances the appearance, functionality and character of buildings.
                    <br /><br />
                    OUR EXTERIOR SOLUTIONS:
                    <br /><br />
                    * Architectural Facades and Cladding
                    <br />
                    * Balcony Railings and Balustrades
                    <br />
                    * Gates and Fencing Systems
                    <br />
                    * Exterior Decorative Screens
                    <br />
                    * AC Grilles and Equipment Enclosures
                    <br />
                    * Duct Covers and Screening Systems
                    <br />
                    * Carports and Canopies
                    <br />
                    * Entrance Canopies
                    <br />
                    * Pergolas and Outdoor Structures
                    <br />
                    * Exterior Wall Features and Cladding
                    <br />
                    * Architectural Planters and Decorative Elements
                    <br />
                    * Outdoor Privacy Screens
                    <br />
                    * Custom Outdoor Architectural Structure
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