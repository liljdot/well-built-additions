"use client"

import { FC } from "react"

const FooterEnd: FC = () => {

    return (
        <div className="py-20 md:pt-0 text-white">
            <div className="flex flex-col gap-5 md:flex-row justify-between">
                <p>2026 WellBuilt Additions Ltd. All rights reserved.</p>
                <p>Privacy Policy  ·  Terms of Use</p>
                <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="link link-hover">Back to top ↑</p>
            </div>
        </div>
    )
}

export default FooterEnd