import { Body, Container, Head, Html, Img, Link, Preview, Section, Tailwind, Text } from "react-email"

interface Props {
    name: string
    phone: number
    message: string
}

const Inquiry = ({ phone, message, name }: Props) => {

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const emailTheme = `@theme {
  --color-base-100: #ededed;
  --color-base-200: #f8f8f8;
  --color-base-300: #d4d4d4;
  --color-base-content: #ffffff;
  --color-primary: #333333;
  --color-primary-content: #ffffff;
  --color-secondary: #1dcd9f;
  --color-secondary-content: #ffffff;
  --color-accent: #A46E23;
  --color-accent-content: oklch(98% 0.01 160);
  --color-neutral: #fdfdfd;
  --color-neutral-content: #000000;
  --color-info: #4b4b4b;
  --color-info-content: oklch(98% 0.01 220);
  --color-success: oklch(65% 0.25 140);
  --color-success-content: oklch(98% 0.01 140);
  --color-warning: #ef0e0e;
  --color-warning-content: oklch(20% 0.05 80);
  --color-error: oklch(65% 0.3 30);
  --color-error-content: oklch(98% 0.01 30);
}`

    return (
        <Html>
            <Head />
            <Tailwind theme={emailTheme}>
                <Body className="bg-white text-[#24292e] font-github">
                    <Preview>
                        A message from {name}
                    </Preview>
                    <Container className="max-w-120 mx-auto my-0 pt-5 pb-12 px-0">
                        <Img
                            src={`${baseUrl}/assets/images/footer-logo.png`}
                            alt="Wellbuilt"
                            className="mx-auto"
                        />

                        <Text className="text-2xl leading-tight">
                            A message from <strong>@{name}</strong> (<Link href={`tel:${phone}`}>{phone}</Link> ) was sent on Wellbuilt web
                        </Text>

                        <Section className="p-6 border border-solid border-[#dedede] rounded-[5px] text-center">
                            <Text className="mb-2.5 mt-0 text-left">
                                {message}
                            </Text>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    )
}

export default Inquiry