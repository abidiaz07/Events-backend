import ENVIRONMENT from './config/environment.config.js'
import connectMongoDB from './config/mongoDB.config.js'
import express from 'express'
import cors from 'cors'
import auth_router from './routes/auth.router.js'
import category_router from './routes/category.router.js'
import event_router from './routes/event.router.js'

// Conectar a MongoDB
connectMongoDB()

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Health check
app.get('/api/status', (request, response) => {
    response.send({
        ok: true,
        message: 'Events Management API funcionando correctamente'
    })
})

app.get('/api/ping', (request, response) => {
    response.send({
        ok: true,
        message: 'pong'
    })
})

// Rutas
app.use('/api/auth', auth_router)
app.use('/api/categories', category_router)
app.use('/api/events', event_router)

// Iniciar servidor
app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`🚀 Server running on port ${ENVIRONMENT.PORT}`)
        console.log(`📝 Environment: ${ENVIRONMENT.NODE_ENV}`)
        console.log(`🌐 API URL: ${ENVIRONMENT.API_URL}`)
    }
)
