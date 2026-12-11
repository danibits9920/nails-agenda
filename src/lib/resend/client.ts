import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder_build')

export const FROM = process.env.RESEND_FROM_EMAIL ?? 'Nails Yurany <no-reply@nailsyurany.com>'
