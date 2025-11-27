import EventService from '../services/event.service.js'
import { ServerError } from '../utils/customError.utils.js'

class EventController {
    static async create(request, response) {
        try {
            const eventData = request.body
            const userId = request.user.id

            // Validaciones
            if (!eventData.title || eventData.title.trim().length < 3) {
                throw new ServerError(400, 'El título debe tener al menos 3 caracteres')
            }
            if (!eventData.description || eventData.description.trim().length < 10) {
                throw new ServerError(400, 'La descripción debe tener al menos 10 caracteres')
            }
            if (!eventData.category) {
                throw new ServerError(400, 'La categoría es obligatoria')
            }
            if (!eventData.startDate) {
                throw new ServerError(400, 'La fecha de inicio es obligatoria')
            }
            if (!eventData.endDate) {
                throw new ServerError(400, 'La fecha de fin es obligatoria')
            }

            const event = await EventService.createEvent(eventData, userId)

            return response.status(201).json({
                ok: true,
                status: 201,
                message: 'Evento creado exitosamente',
                data: { event }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async getAll(request, response) {
        try {
            const events = await EventService.getAllEvents()

            return response.json({
                ok: true,
                status: 200,
                data: { events }
            })
        }
        catch (error) {
            console.log(error)
            return response.status(500).json({
                ok: false,
                status: 500,
                message: 'Error interno del servidor'
            })
        }
    }

    static async getById(request, response) {
        try {
            const { id } = request.params

            const event = await EventService.getEventById(id)

            return response.json({
                ok: true,
                status: 200,
                data: { event }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async update(request, response) {
        try {
            const { id } = request.params
            const updateData = request.body
            const userId = request.user.id

            const event = await EventService.updateEvent(id, updateData, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Evento actualizado exitosamente',
                data: { event }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async delete(request, response) {
        try {
            const { id } = request.params
            const userId = request.user.id

            await EventService.deleteEvent(id, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Evento eliminado exitosamente'
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async register(request, response) {
        try {
            const { id } = request.params
            const userId = request.user.id

            const event = await EventService.registerToEvent(id, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Registrado exitosamente en el evento',
                data: { event }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async unregister(request, response) {
        try {
            const { id } = request.params
            const userId = request.user.id

            const event = await EventService.unregisterFromEvent(id, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Cancelado registro del evento exitosamente',
                data: { event }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async getMyEvents(request, response) {
        try {
            const userId = request.user.id

            const events = await EventService.getMyEvents(userId)

            return response.json({
                ok: true,
                status: 200,
                data: { events }
            })
        }
        catch (error) {
            console.log(error)
            return response.status(500).json({
                ok: false,
                status: 500,
                message: 'Error interno del servidor'
            })
        }
    }
}

export default EventController
