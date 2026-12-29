import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"
import { WHATSAPP_LINK } from "../data"

const ProfessionalsSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                For Professionals
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Your Fabrication and Finishing Partner
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    Architects, interior designers and contractors rely on us to turn their drawings into precisely fabricated and installed features. Send us your designs, and we will detail, fabricate and deliver them to specification.
                </p>
                {/* </Reveal> */}
            </div>

            <Link href={WHATSAPP_LINK} className="flex md:self-end justify-self-end">
                Discuss a Collaboration →
            </Link>
        </Section>
    )
}

export default ProfessionalsSection