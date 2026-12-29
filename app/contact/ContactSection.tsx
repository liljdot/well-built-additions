import Section from "@/components/layout/Section"
import { Caption, H3 } from "@/components/ui/Typography"
import ContactForm from "./ContactForm"
import { email, phone } from "../data"

const ContactSection: React.FC = () => {
    return (
        <Section className="flex flex-col gap-8.5  md:gap-15 min-h-[70vh] md:h-screen py-20 md:pt-40 overflow-y-scroll scrollbar-none">
            <Caption className="text-primary">
                Visit or Reach Us
            </Caption>

            <div className="w-full flex flex-col md:flex-row gap-9.5 md:py-6 text-white">
                <div className="w-full bg-primary flex flex-col gap-6 px-3.5 py-10 md:px-10">
                    <H3 className="text-lg lg:text-lg text-white">
                        Send An Enquiry
                    </H3>
                    <ContactForm />
                </div>
                <div className="w-full bg-primary  flex flex-col gap-6 px-3.5 py-10 md:px-10">
                    <H3 className="text-lg lg:text-lg text-white">
                        Reach Us Directly
                    </H3>

                    <div className="flex flex-col gap-4">
                        <p className="font-open-sans text-lg">
                            Lagos Office: Update mall, 1 Ogunnusi Road Ogba, Lagos State, Nigeria
                        </p>

                        <p className="font-open-sans text-lg">
                            Abuja Office: 34b Zara Mall, Life Camp, Abuja, Nigeria
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <p className="font-open-sans text-lg">WhatsApp: {phone}</p>
                        <p className="font-open-sans text-lg">Email: {email}</p>
                        {/* <p className="font-open-sans text-lg">Hours: Mon–Sat, 9am–6pm</p> */}
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default ContactSection