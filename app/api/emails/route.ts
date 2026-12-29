import { email } from '@/app/data';
import Inquiry from '@/app/emails/inquiry';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
    const { phone, message, name } = await req.json()

    const { data, error } = await resend.emails.send({
        from: 'hello@wellbuiltadditions.com',
        to: email,
        subject: `Message from ${name}`,
        react: Inquiry({ phone, message, name }),
    });

    if (error) {
        return NextResponse.json(error);
    }

    return NextResponse.json({ data });
}