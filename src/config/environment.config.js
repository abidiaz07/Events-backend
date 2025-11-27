import dotenv from 'dotenv'

// Carga todas las variables de entorno dentro de process.env
dotenv.config()

// Creamos una constante de facil acceso a mis variables de entorno
const ENVIRONMENT = {
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
    JWT_VERIFICATION_EXPIRE: process.env.JWT_VERIFICATION_EXPIRE || '24h',
    EMAIL_HOST: process.env.EMAIL_HOST,
    EMAIL_PORT: process.env.EMAIL_PORT,
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
    EMAIL_FROM: process.env.EMAIL_FROM,
    FRONTEND_URL: process.env.FRONTEND_URL,
    API_URL: process.env.API_URL
}

export default ENVIRONMENT
