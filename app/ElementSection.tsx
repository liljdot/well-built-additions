import Section from "@/components/layout/Section"
import Reveal from "@/components/ui/Reveal"
import { H2 } from "@/components/ui/Typography"
import Link from "next/link"
import { WHATSAPP_LINK } from "./data"


const ElementSection: React.FC = async () => {

    return (
        <Section className="flex flex-col gap-8.5 md:gap-15 h-screen justify-center overflow-y-scroll scrollbar-none bg-[url('/assets/images/mansion-image.png')] bg-cover bg-center">

            <div className="flex flex-col gap-8.5 md:gap-15 lg:px-30 2xl:px-46">
                <Reveal className="w-full">
                    <H2 className="text-white">
                        Every element matters.
                        <br />
                        From the initial concept to the final finish.
                    </H2>
                </Reveal>

                <Reveal className="w-full" delay={0.6}>
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit text-white">
                        Thoughtful design. Precision craftsmanship. Exceptional finishes.
                    </p>
                </Reveal>

                <div className="flex flex-row md:hidden gap-6 justify-start">
                    <Link href={WHATSAPP_LINK} className="btn btn-neutral text-primary font-outfit font-normal border border-primary rounded-none">
                        Make an Inquiry →
                    </Link>

                </div>
            </div>
        </Section>
    )
}



export default ElementSection