import nodemailer from 'nodemailer'
import ENVIRONMENT from './environment.config.js'

const transporter = nodemailer.createTransport({
    host: ENVIRONMENT.EMAIL_HOST,
    port: ENVIRONMENT.EMAIL_PORT,
    secure: false, // true para 465, false para otros puertos
    auth: {
        user: ENVIRONMENT.EMAIL_USER,
        pass: ENVIRONMENT.EMAIL_PASSWORD
    }
})

export default transporter
