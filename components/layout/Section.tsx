import { cn } from "cn";


// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props extends React.ComponentProps<"section"> {

}

const Section: React.FC<Props> = ({
    className,
    children,
    ...props
}) => {


    return (
        <section
            // className={cn("flex flex-col px-4.5 md:px-30",
            className={cn("flex flex-col px-4 md:px-20 2xl:px-30 snap-start",
                className
            )}
            {...props}
        >
            {children}
        </section>
    )
}

export default Section;