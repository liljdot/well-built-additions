import { cn } from "cn"
import { ComponentProps } from "react"

interface Props extends ComponentProps<"main"> { }

const Page: React.FC<Props> = ({
    className,
    ...props
}) => {
    return (
        <main
            className={cn(
                "flex flex-col w-full mt-16 md:mt-23",
                className
            )}
            {...props}
        />
    )
}

export default Page