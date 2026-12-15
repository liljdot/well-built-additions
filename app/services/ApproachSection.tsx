import Section from "@/components/layout/Section"
// import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import Link from "next/link"

const ApproachSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                Our Approach
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                {/* <Reveal className="w-full"> */}
                <H2 className="text-primary">
                    Thoughtful planning, design excellence and quality execution, at every stage.
                </H2>
                {/* </Reveal> */}

                {/* <Reveal className="w-full" delay={0.6}> */}
                <ol className="text-sm/7 md:text-base/8 font-normal font-outfit list-decimal italic">
                    <li className="list-inside">
                        <strong> Consultation and Project Briefing: </strong>We listen first, to understand your space, goals, budget and timeline.
                    </li>
                    <li className="list-inside">
                        <strong>Design Development and Planning: </strong>Ideas become clear drawings, visuals and a practical plan.
                    </li>
                    <li className="list-inside">
                        <strong>Material Selection and Specification: </strong>We specify the right materials for performance, durability and finish.
                    </li>
                    <li className="list-inside">
                        <strong>Technical Detailing and Fabrication: </strong>Every element is detailed precisely and fabricated to exact measurements.

                    </li>
                    <li className="list-inside">
                        <strong>Construction and Project Execution: </strong>Skilled teams build to plan, on schedule and to standard.
                    </li>
                    <li className="list-inside">
                        <strong>Installation and Finishing: </strong>Careful installation and refined finishes complete the work.
                    </li>
                    <li className="list-inside">
                        <strong>Quality Control and Final Delivery: </strong>Every detail is inspected before we hand over your space.
                    </li>
                </ol>
                {/* </Reveal> */}
            </div>
        </Section>
    )
}

export default ApproachSection