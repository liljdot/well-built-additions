import { cn } from "cn"
import { ComponentProps, FC } from "react"

type H1Props = ComponentProps<"h1">

const H1 = ({
    className,
    children,
    ...props
}: H1Props) => {
    return (
        <h1 className={cn("font-outfit text-2xl/8 lg:text-[54px]/20", className)} {...props}>
            {children}
        </h1>
    )
}

type H2Props = ComponentProps<"h2">

const H2 = ({
    className,
    children,
    ...props
}: H2Props) => {
    return (
        <h2 className={cn("text-lg/6 lg:text-[45px]/17.5 font-outfit", className)} {...props}>
            {children}
        </h2>
    )
}

type H3Props = ComponentProps<"h2">

const H3 = ({
    className,
    children,
    ...props
}: H3Props) => {
    return (
        <h3 className={cn("text-2xl lg:text-3xl font-source-serif text-accent font-semibold", className)} {...props}>
            {children}
        </h3>
    )
}

type H6Props = ComponentProps<"h6">

const H6 = ({
    className,
    children,
    ...props
}: H6Props) => {
    return (
        <h6 className={cn("text-lg lg:text-2xl font-source-serif text-accent font-semibold", className)} {...props}>
            {children}
        </h6>
    )
}

type CaptionProps = ComponentProps<"p">

const Caption: FC<CaptionProps> = ({
    className,
    ...props
}) => {
    return (
        <p
            className={cn("font-outfit text-base text-left w-fit",
                "pb-1 border-b border-primary",
                className)}
            {...props}
        />
    )
}

export { H1, H2, H3, H6, Caption }