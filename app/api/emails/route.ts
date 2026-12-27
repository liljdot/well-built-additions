import { NextResponse } from 'next/server';
// import { EmailTemplate } from '../../../components/email-template';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {

    const { data, error } = await resend.emails.send({
        from: 'hello@wellbuiltadditions.com',
        to: "jehuoki@gmail.com",
        subject: 'Hello world',
        react: (() => (<p>hello</p>))(),
    });

    if (error) {
        return NextResponse.json(error);
    }

    return NextResponse.json({ data });
}