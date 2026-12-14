import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/images/logo.png"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

const Header: React.FC = () => {

    return (
        <>
            <div className="navbar fixed px-4 lg:px-30 z-10 font-open-sans">
                {/* navbar start */}
                <div className="navbar-start w-fit">
                    <Link href="/" className="block relative">
                        <Image
                            alt="wba logo"
                            src={logo}
                            className="w-36 md:w-44.5"
                        />
                    </Link>
                </div>


                {/* navbar end */}
                <div className="navbar-end flex-1">
                    {/* hidden on mobile, show on desktop */}
                    {/* <ul className="hidden md:flex menu menu-horizontal gap-7.5 text-base text-primary">
                        <li>
                            <Link href={"/#updates"}>Universities</Link>
                        </li>
                        <li>
                            <Link href={"/#materials"}>Materials</Link>
                        </li>
                        <li>
                            <Link href={"/about"}>About Us</Link>
                        </li>
                    </ul> */}

                    {/* show on mobile, hidden on desktop */}
                    <SandwichDropdown />
                    {/* <button
                        aria-label="Open menu"
                        className="group flex h-10 w-10 flex-col items-end justify-center gap-[6px] rounded-md p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                    >
                        <span className="block h-0.5 w-6 rounded-full bg-current transition-all duration-200 group-hover:w-4"></span>
                        <span className="block h-0.5 w-4 rounded-full bg-current transition-all duration-200 group-hover:w-6"></span>
                    </button> */}
                </div>
            </div>
        </>
    )
}

const SandwichDropdown: React.FC = () => {

    return (
        <>
            <DropdownMenu >
                <DropdownMenuTrigger render={<Button variant="ghost" aria-label="Open menu"
                    className="group flex w-13 flex-col items-end justify-center gap-[6px] rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-current" />}>
                    <span className="block h-0.5 w-full rounded-full bg-current transition-all duration-200 group-hover:w-2/3"></span>
                    <span className="block h-0.5 w-2/3 rounded-full bg-current transition-all duration-200 group-hover:w-full"></span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={"rounded-none px-0 py-8 space-y-6"}>
                    <DropdownMenuItem className={" rounded-none"}>
                        <Link href={"/"} className="px-8">
                            Home
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className={" rounded-none"}>
                        <Link href={"about"} className="px-8">
                            About
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className={" rounded-none"}>
                        <Link href={"services"} className="px-8">
                            Services
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className={" rounded-none"}>
                        <Link href={"projects"} className="px-8">
                            Projects
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className={" rounded-none"}>
                        <Link href={"contact"} className="px-8">
                            Contact
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}

export default Header;