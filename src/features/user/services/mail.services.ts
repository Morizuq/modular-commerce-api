import nodemailer from 'nodemailer';
import { env } from '../../../config/env-config';

export interface MailService {
    sendResetMail(to: string, token: string): Promise<void>;
    sendContactMail(name: string, email: string, message: string): Promise<void>;
}


export class NodemailerService implements MailService {
    private transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: env.SMTP_HOST,
            port: Number(env.SMTP_PORT),
            secure: env.SMTP_SECURE === 'true',
            auth: {
                user: env.SMTP_USER,
                pass: env.SMTP_PASS,
            },
        });
    }

    async sendResetMail(to: string, token: string) {
        const resetUrl = `${env.FRONTEND_URL}/reset-password?token=${token}`;

        await this.transporter.sendMail({
            from: env.SMTP_FROM,
            to,
            subject: 'Reset Your Password',
            html: `
        <p>You requested a password reset. Click the link below to set a new password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>This link will expire in 15 minutes.</p>
      `,
        });
    }

    async sendContactMail(name: string, email: string, message: string) {
        await this.transporter.sendMail({
            from: env.SMTP_FROM,
            to: env.CONTACT_US_EMAIL,
            subject: `New Contact Us Message from ${name}`,
            html: `
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                <p><b>Message:</b></p>
                <p>${message}</p>
            `,
        });
    }
}