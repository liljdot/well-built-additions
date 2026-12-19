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
                    Our interior additions include custom-made features designed to enhance the appearance and functionality of interior spaces. These range from parametric wall panels and fluted cladding to decorative room dividers, staircase balustrades and lighting features. Each element is carefully designed and finished to complement its surroundings.
                    <br /><br />
                    OUR INTERIOR SOLUTIONS:
                    <br /><br />
                    * Decorative Room Dividers and Screens
                    <br />
                    * Architectural Wall Art and Installations
                    <br />
                    * Decorative and Parametric Wall Panels
                    <br />
                    * Decorative Ceiling Panels and Features
                    <br />
                    * Architectural Lighting Fixtures
                    <br />
                    * Staircase Balustrades and Handrails 4
                    <br />
                    * Interior Wall Cladding and Fluted Panels
                    <br />
                    * Custom Decorative Metalwork
                    <br />
                    * Custom Interior Features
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