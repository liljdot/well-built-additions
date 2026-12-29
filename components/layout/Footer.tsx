import { FC } from "react";
import { H1, H3 } from "../ui/Typography";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IconType } from "react-icons";
import { RiTwitterXFill } from "react-icons/ri";
import { email, FACEBOOK_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, phone, TWITTER_LINK, WHATSAPP_LINK, YT_LINK } from "@/app/data";
import { IoLogoYoutube } from "react-icons/io";
import FooterEnd from "./FooterEnd";

const Footer: FC = () => {

    return (
        <footer className="flex flex-col px-4 md:px-20 2xl:px-30 snap-start bg-primary">
            <FooterStart />
            <Separator className={"bg-white"} />
            <FooterCenter />
            <Separator className={"bg-white"} />
            <FooterEnd />
        </footer>
    )
}

const FooterStart: FC = () => {

    return (
        <div className="flex flex-col py-20">
            <div className="flex flex-col gap-4.5 text-white">
                <p className="text-base font-normal font-outfit">
                    HAVE A SPACE IN MIND?
                </p>
                <div className="flex flex-col gap-10 md:flex-row md:justify-between md:items-end">
                    <H1>
                        Building with Purpose.
                        <br />
                        <i>Designing with Finesse.</i>
                    </H1>

                    <div className="flex">
                        <Link href={WHATSAPP_LINK} className="btn btn-ghost text-white font-outfit font-normal border border-white rounded-none">
                            START A PROJECT →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

const FooterCenter: FC = () => {
    const socialLinks: {
        Icon: IconType
        url: string
    }[] = [
            {
                Icon: FaInstagram,
                url: INSTAGRAM_LINK
            },
            {
                Icon: RiTwitterXFill,
                url: TWITTER_LINK
            },
            {
                Icon: FaFacebookF,
                url: FACEBOOK_LINK
            },
            {
                Icon: FaLinkedinIn,
                url: LINKEDIN_LINK
            },
            {
                Icon: IoLogoYoutube,
                url: YT_LINK
            }
        ]

    return (
        <div className="footer sm:footer-horizontal justify-between py-20 text-white">
            <aside className="gap-6">
                <H3 className="text-[32px] lg:text-[32px]">
                    WELLBUILT
                </H3>
                <p>
                    Design, construction and architectural solutions, crafted with precision and finesse.
                </p>
                <div className="flex flex-row gap-2">
                    {
                        socialLinks.map((l, i) => (<SocialLink Icon={l.Icon} url={l.url} key={l.url + i} />))
                    }
                </div>
            </aside>
            <nav>
                <h6 className="footer-title text-accent opacity-100">EXPLORE</h6>
                <Link href={"/"} className="link link-hover">Home</Link>
                <Link href={"/about"} className="link link-hover">About</Link>
                <Link href={"/services"} className="link link-hover">Services</Link>
                <Link href={"/projects"} className="link link-hover">Projects</Link>
                <Link href={"/contact"} className="link link-hover">Contact</Link>
            </nav>
            <nav>
                <h6 className="footer-title text-accent opacity-100">SERVICES</h6>
                <Link href={"/services#construction"} className="link link-hover">Construction & Finishing</Link>
                <Link href={"/services#additions"} className="link link-hover">Exterior Additions</Link>
                <Link href={"/services#additions"} className="link link-hover">Interior Additions</Link>
            </nav>
            <nav>
                <h6 className="footer-title text-accent opacity-100">GET IN TOUCH</h6>
                <p>
                    Lagos Office: Update mall, 1 Ogunnusi Road Ogba, Lagos State, Nigeria
                </p>
                <p>
                    Abuja Office: 34b Zara Mall, Life Camp, Abuja, Nigeria
                </p>
                <p>
                    Phone: {phone}
                </p>
                <Link href={WHATSAPP_LINK} className="link link-hover">
                    Chat with us on whatsapp
                </Link>
                <p>
                    Email: {email}
                </p>
            </nav>
        </div>
    )
}

interface SocialLinkProps {
    Icon: IconType
    url: string
}

const SocialLink: FC<SocialLinkProps> = ({ Icon, url }) => {

    return (
        <Link href={url} className="border-2 p-2 rounded-full">
            <Icon className="size-4.5" />
        </Link>
    )
}

export default Footer