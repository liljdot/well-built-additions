import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"

const WhoSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen py-20 md:py-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                WHO WE ARE
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Design, Construction and Craft Under One Roof
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    WellBuilt Additions Ltd creates functional, refined and aesthetically exceptional spaces. Our expertise spans building design and construction, interior and exterior finishing, architectural additions, and custom fabrication and installation. We bring creative thinking, technical expertise and quality craftsmanship to every project. That holds whether it is a striking facade, a bespoke interior feature or a complete construction project. Each one is approached with the same commitment to precision, thoughtful design and exceptional execution.
                    <br />
                    <br />
                    &quot;Great spaces are defined not just by how they look, but by how thoughtfully they are designed, how carefully they are executed and how well they serve their purpose.&quot;
                </p>
                {/* </Reveal> */}
            </div>

            <Caption className="text-primary">
                Our Vision
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    To become a recognised and trusted brand in design, construction and architectural solutions, distinguished by innovation, quality craftsmanship, refined execution and excellence in delivering exceptional spaces.
                </p>
                {/* </Reveal> */}
            </div>

            <Caption className="text-primary">
                Our Mission
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    To provide innovative, functional and aesthetically exceptional design and construction solutions through thoughtful design, technical expertise, precision fabrication and quality execution, transforming spaces and delivering lasting value to our clients.       </p>
                {/* </Reveal> */}
            </div>

            <Caption className="text-primary">
                Our Values
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                <H2 className="text-primary">
                    The Principles Behind Every Project
                </H2>
                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    <ul className="list-disc">
                        <li>
                            <strong>Innovation:</strong> Creative thinking and modern technologies for distinctive outcomes.
                        </li>
                        <li>
                            <strong>Quality:</strong> High standards in materials, workmanship and delivery.
                        </li>

                        <li>
                            <strong>Precision:</strong> Accuracy in design, measurement, fabrication and installation.
                        </li>
                        <li>
                            <strong>Finesse: </strong>Refinement and meticulous attention to detail, from concept to completion.
                        </li>
                        <li>
                            <strong>Creativity: </strong>Customised, visually compelling solutions for every project&apos;s unique needs.
                        </li>
                        <li>
                            <strong>Integrity: </strong>Transparency, professionalism and accountability in every relationship.
                        </li>
                    </ul>
                </p>
                {/* </Reveal> */}

            </div>

            <Caption className="text-primary">
                Our Philosophy
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                <H2 className="text-primary">
                    Every Element Matters
                </H2>
                {/* <Reveal className="w-full" delay={0.6}> */}
                <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                    Exceptional spaces are the result of thoughtful design, attention to detail, quality materials and refined execution. From the first concept to the final finish, we deliver work that reflects functionality, sophistication and lasting quality.
                </p>
                {/* </Reveal> */}
            </div>
        </Section>
    )
}

export default WhoSection