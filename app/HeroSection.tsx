import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import { H1 } from "@/components/ui/Typography";
import Link from "next/link";
import { WHATSAPP_LINK } from "./data";

const HeroSection: React.FC = () => {
    const description = "We specialise in design, construction and finishing, alongside the design, fabrication and installation of custom laser-cut features and other architectural elements for interior and exterior spaces."
    const servicesCaption = "DESIGN · CONSTRUCTION · ARCHITECTURAL SOLUTIONS & FINISHING"
    return (
        <Section className="flex flex-col gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <div className="hidden md:flex flex-col gap-10">
                <div className="flex flex-col text-primary">
                    <Reveal className="w-full">
                        <p className="text-base font-normal font-outfit">
                            {servicesCaption}
                        </p>
                    </Reveal>
                    <div className="flex flex-row items-center">
                        <Reveal className="w-1/2" delay={0.6}>
                            <H1>
                                Building with Purpose.
                                <br />
                                <i>Designing with Finesse.</i>
                            </H1>
                        </Reveal>

                        <Reveal className="w-1/2" delay={1.2}>
                            <p className="text-base font-normal font-outfit px-6">
                                {description}
                            </p>
                        </Reveal>
                    </div>
                </div>

                <div className="flex flex-row gap-6">
                    <Link href={"/projects"} className="btn btn-ghost text-primary font-outfit font-normal border border-primary rounded-none">
                        View Our Projects
                    </Link>

                    <Link href={WHATSAPP_LINK} className="btn btn-ghost text-primary font-outfit font-normal border border-primary rounded-none">
                        Start a Project →
                    </Link>
                </div>
            </div>

            <div className="flex border h-fit md:min-h-190 bg-[url('/assets/images/hero-image.png')] bg-center bg-no-repeat bg-cover">
                <div className="flex md:hidden flex-col gap-10 px-4 py-9 justify-center">
                    <div className="flex flex-col text-white md:text-primary text-center md:text-left">
                        <Reveal className="w-full">
                            <p className="text-xs md:text-base text-center md:text-left font-normal font-outfit">
                                {servicesCaption}
                            </p>
                        </Reveal>
                        <div className="flex flex-col gap-4 md:flex-row items-center">
                            <Reveal className="w-full md:w-1/2" delay={0.6}>
                                <H1>
                                    Building with Purpose.
                                    <br />
                                    <i>Designing with Finesse.</i>
                                </H1>
                            </Reveal>

                            <Reveal className="w-full md:w-1/2" delay={1.2}>
                                <p className="text-base/6 font-normal font-outfit px-6">
                                    {description}
                                </p>
                            </Reveal>
                        </div>
                    </div>

                    <div className="flex flex-row gap-6 justify-center">
                        <Link href={"/projects"} className="btn btn-neutral text-primary font-outfit font-normal border border-primary rounded-none">
                            View Our Projects
                        </Link>

                        <Link href={WHATSAPP_LINK} className="btn btn-neutral text-primary font-outfit font-normal border border-primary rounded-none">
                            Start a Project →
                        </Link>
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default HeroSection