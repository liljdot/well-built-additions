import Section from "@/components/layout/Section"
import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"

const ServeSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                WHO WE SERVE
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                <Reveal className="w-full">
                    <H2 className="text-primary">
                        Trusted by Owners, Developers and Design Professionals
                    </H2>
                </Reveal>

                <Reveal className="w-full" delay={0.6}>
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                        We partner with homeowners, property and real estate developers, architects, interior designers, contractors, corporate organisations, and hospitality and institutional clients.
                    </p>
                </Reveal>
            </div>
        </Section>
    )
}

export default ServeSection