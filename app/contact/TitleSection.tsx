import Section from "@/components/layout/Section";
import { H1 } from "@/components/ui/Typography";
import Link from "next/link";
import { WHATSAPP_LINK } from "../data";

const TitleSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <div className="flex flex-col gap-10">
                <div className="flex flex-col text-primary">
                    <H1 className="font-outfit text-center">
                        CONTACT US
                    </H1>
                </div>
            </div>

            <div className="flex flex-col gap-10 md:gap-20 border h-fit md:h-full bg-[url('/assets/images/hero-image.png')] bg-no-repeat bg-cover bg-top items-center justify-center">
                <div className="flex flex-col gap-4 px-4 py-9 justify-center lg:px-30 2xl:px-46 text-white text-center">
                    <p className="text-xs/8 md:text-base text-center font-normal font-outfit">
                        CONSTRUCTION · ARCHITECTURAL SOLUTIONS
                    </p>
                    <H1>
                        Let&apos;s Build Something Exceptional
                    </H1>

                    <p className="text-base/6 font-normal font-outfit">
                        Tell us about your space. We&apos;ll respond within one business day to discuss how we can bring it to life.
                    </p>



                </div>

                <div className="flex justify-center pb-9">
                    <Link href={WHATSAPP_LINK} className="btn btn-neutral text-primary font-outfit font-normal border border-primary rounded-none">
                        Start a Project →
                    </Link>
                </div>
            </div>
        </Section>
    );
}

export default TitleSection