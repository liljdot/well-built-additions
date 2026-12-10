import Section from "@/components/layout/Section"
import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"

const ProjectsSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                FEATURED PROJECTS
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15 lg:px-46">
                <Reveal className="w-full">
                    <H2 className="text-primary">
                        Great spaces are defined by more than how they look.
                    </H2>
                </Reveal>

                <Reveal className="w-full" delay={0.6}>
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    WellBuilt Additions Ltd is a design, construction and architectural solutions company. We combine creative thinking, technical expertise and quality craftsmanship to create spaces that are functional, refined and built to last. From architectural facades to bespoke interior features and full construction projects, we bring the same precision to every detail.
                </p>
                </Reveal>
            </div>

            <Link href={"/about"} className="flex md:self-end justify-self-end">
                More About Us →
            </Link>
        </Section>
    )
}

export default ProjectsSection