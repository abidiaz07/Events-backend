import transporter from '../config/mailer.config.js'
import UserRepository from '../repositories/user.repository.js'
import { ServerError } from '../utils/customError.utils.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import ENVIRONMENT from '../config/environment.config.js'

class AuthService {
    static async register(username, password, email) {
        // Verificar que el usuario no este repetido
        const user_found = await UserRepository.getByEmail(email)
        if (user_found) {
            throw new ServerError(400, 'Email ya en uso')
        }

        // Encriptar la contraseña
        const password_hashed = await bcrypt.hash(password, 12)

        // Guardarlo en la DB
        const user_created = await UserRepository.createUser(username, email, password_hashed)
        
        const verification_token = jwt.sign(
            {
                email: email,
                user_id: user_created._id
            },
            ENVIRONMENT.JWT_SECRET
        )

        // Enviar un mail de verificacion
        await transporter.sendMail({
            from: ENVIRONMENT.EMAIL_FROM,
            to: email,
            subject: 'Verificacion de correo electronico',
            html: `
            <h1>Bienvenido a Events Management</h1>
            <p>Gracias por registrarte. Por favor verifica tu correo electrónico.</p>
            <a href='${ENVIRONMENT.API_URL}/api/auth/verify-email/${verification_token}'>Verificar email</a>
            `
        })
    }

    static async verifyEmail(verification_token) {
        try {
            const payload = jwt.verify(verification_token, ENVIRONMENT.JWT_SECRET)

            await UserRepository.updateById(
                payload.user_id,
                {
                    verified_email: true
                }
            )

            return
        }
        catch (error) {
            if (error instanceof jwt.JsonWebTokenError) {
                throw new ServerError(400, 'Token invalido')
            }
            throw error
        }
    }

    static async login(email, password) {
        const user = await UserRepository.getByEmail(email)
        if (!user) {
            throw new ServerError(404, 'Email no registrado')
        }

        if (user.verified_email === false) {
            throw new ServerError(401, 'Email no verificado')
        }

        const is_same_password = await bcrypt.compare(password, user.password)
        if (!is_same_password) {
            throw new ServerError(401, 'Contraseña incorrecta')
        }

        const authorization_token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                created_at: user.created_at,
                role: 'user'
            },
            ENVIRONMENT.JWT_SECRET,
            {
                expiresIn: ENVIRONMENT.JWT_EXPIRE
            }
        )

        return {
            authorization_token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        }
    }
}

export default AuthService
