import Section from "@/components/layout/Section";
import { H1 } from "@/components/ui/Typography";

const TitleSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <div className="flex flex-col gap-10">
                <div className="flex flex-col text-primary">
                    <H1 className="font-outfit text-center">
                        ABOUT WELLBUILT ADDITIONS
                    </H1>
                </div>
            </div>

            <div className="flex border h-fit md:h-full bg-[url('/assets/images/mansion-image.png')] bg-center bg-no-repeat bg-cover items-center justify-center">
                <div className="flex flex-col gap-4 px-4 py-9 justify-center lg:px-30 2xl:px-46 text-white text-center">
                    <p className="text-xs/8 md:text-base text-center font-normal font-outfit">
                        CONSTRUCTION · ARCHITECTURAL SOLUTIONS
                    </p>
                    <H1>
                        Thoughtfully Designed.
                        <br />
                        <i> Carefully Built.</i>
                    </H1>

                    <p className="text-base/6 font-normal font-outfit">
                        A design, construction and architectural solutions company committed to quality, functionality and finesse.
                    </p>
                </div>
            </div>
        </Section>
    );
}

export default TitleSection