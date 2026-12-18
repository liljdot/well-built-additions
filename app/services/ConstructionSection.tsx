import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"

const ConstructionSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                Construction & Finishing
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Complete spaces, built well and finished beautifully.
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                        From new builds to renovations, we handle construction and every finishing layer that follows: floors, walls, ceilings and claddings. Each stage is planned and executed with precision so the result is solid, functional and refined.
                        <br /><br />
                        Building Design and Construction · Residential and Commercial Construction · Building Renovation and Remodelling · Interior Design and Space Planning · Interior Finishing · Exterior Finishing · Flooring and Wall Finishes · Ceiling Design and Installation · Wall Cladding and Decorative Finishes · General Building Finishes and Refurbishment
                    </p>
                {/* </Reveal> */}
            </div>

            <Link href={"/projects#construction"} className="flex md:self-end justify-self-end">
                See Construction Projects →
            </Link>
        </Section>
    )
}

export default ConstructionSection