import { cn } from "cn"
import { ComponentProps } from "react"

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props extends ComponentProps<"main"> { }

const Page: React.FC<Props> = ({
    className,
    ...props
}) => {
    return (
        <main
            className={cn(
                "flex flex-col w-full pt-16 md:pt-40",
                className
            )}
            {...props}
        />
    )
}

export default Page