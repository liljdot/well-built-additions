import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { H2 } from "@/components/ui/Typography"
import Link from "next/link"
import { WHATSAPP_LINK } from "../data"


const SpaceSection: React.FC = async () => {

    return (
        <Section className="flex flex-col gap-8.5 md:gap-15 h-screen justify-center overflow-y-scroll scrollbar-none bg-[url('/assets/images/mansion-image.png')] bg-cover bg-center">

            <div className="flex flex-col gap-8.5 md:gap-15 lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                    <H2 className="text-white">
                      Have a space in mind?
                    </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit text-white">
                        Let&apos;s design and build it, with precision, from concept to final finish.
                    </p>
                {/* </Reveal> */}

                <div className="flex flex-row gap-6 justify-start">
                    <Link href={WHATSAPP_LINK} className="btn btn-neutral text-primary font-outfit font-normal border border-primary rounded-none">
                        Start a Project →
                    </Link>

                </div>
            </div>
        </Section>
    )
}



export default SpaceSection