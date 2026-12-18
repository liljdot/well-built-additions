import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"

const InteriorSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                Interior Additions
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Bespoke features that turn rooms into statements.
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    Our interior additions are custom-made architectural features, from parametric wall panels and fluted cladding to sculptural dividers, staircase balustrades and lighting. Each one is designed for its space and crafted to fit it precisely.
                    <br /><br />
                    Decorative Room Dividers and Screens · Architectural Wall Art and Installations · Decorative and Parametric Wall Panels · Decorative Ceiling Panels and Features · Architectural Lighting Fixtures · Staircase Balustrades and Handrails · Interior Wall Cladding and Fluted Panels · Custom Decorative Metalwork · Bespoke Interior Architectural Features
                </p>
                {/* </Reveal> */}
            </div>

            <Link href={"/projects#additions"} className="flex md:self-end justify-self-end">
                See Interior Projects →
            </Link>
        </Section>
    )
}

export default InteriorSection