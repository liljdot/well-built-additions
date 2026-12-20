import Section from "@/components/layout/Section"
import Reveal from "@/components/ui/Reveal"
import { Caption, H2 } from "@/components/ui/Typography"
import { FC } from "react"

const HowSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen pt-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                HOW WE WORK
            </Caption>

            <div className="flex flex-col gap-8.5 md:gap-15  lg:px-30 2xl:px-46">
                <Reveal className="w-full">
                    <H2 className="text-primary">
                        A Considered Process, Every Step of the Way
                    </H2>
                </Reveal>

                <Reveal className="w-full" delay={0.6}>
                    <p className="text-sm/7 md:text-base/8 font-normal font-outfit">
                        From the initial consultation to final delivery, we follow a structured process that ensures every project is properly assessed, planned and executed.
                    </p>
                </Reveal>

                <ProcessList delay={1.2} />
            </div>
        </Section>
    )
}

const ProcessList: FC<{ delay: number }> = ({ delay }) => {
    const steps: string[] = [
        "CONSULT",
        "INSPECT",
        "DESIGN",
        "SPECIFY & APPROVE",
        "PROCURE & PREPARE",
        "FABRICATE & BUILD",
        "INSTALL & FINISH",
        "DELIVER"
    ]

    return (
        <div className="flex flex-row flex-wrap space-x-6 space-y-9 w-full items-start">
            {
                steps.map((s, i) => (<ProcessStepTile key={s} index={i + 1} step={s} delay={delay + (i * 0.6)} />))
            }
        </div>
    )
}

interface StepTileProps {
    step: string
    index: number
    delay: number
}

const ProcessStepTile: FC<StepTileProps> = ({ index, step, delay }) => {

    return (
        <Reveal className="w-fit" delay={delay}>
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                <h4 className="text-base md:text-[32px] font-outfit text-primary/40">
                    {`${index < 10 && "0"}` + index}
                </h4>
                <p className="text-xs md:text-base text-primary font-outfit">
                    {step}
                </p>
            </div>
        </Reveal>
    )
}

export default HowSection