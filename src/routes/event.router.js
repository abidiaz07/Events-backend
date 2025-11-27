import express from 'express'
import EventController from '../controllers/event.controller.js'
import authMiddleware from '../middleware/auth.middleware.js'

const event_router = express.Router()

event_router.post('/', authMiddleware, EventController.create)
event_router.get('/', EventController.getAll)
event_router.get('/my-events', authMiddleware, EventController.getMyEvents)
event_router.get('/:id', EventController.getById)
event_router.put('/:id', authMiddleware, EventController.update)
event_router.delete('/:id', authMiddleware, EventController.delete)
event_router.post('/:id/register', authMiddleware, EventController.register)
event_router.delete('/:id/register', authMiddleware, EventController.unregister)

export default event_router
