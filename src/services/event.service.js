import EventRepository from '../repositories/event.repository.js'
import CategoryRepository from '../repositories/category.repository.js'
import { ServerError } from '../utils/customError.utils.js'

class EventService {
    static async createEvent(eventData, userId) {
        const category = await CategoryRepository.getById(eventData.category)
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada')
        }

        const event = await EventRepository.create({
            ...eventData,
            organizer: userId
        })

        return event
    }

    static async getAllEvents(filters = {}) {
        const events = await EventRepository.getAll(filters)
        return events
    }

    static async getEventById(eventId) {
        const event = await EventRepository.getById(eventId)
        if (!event) {
            throw new ServerError(404, 'Evento no encontrado')
        }
        return event
    }

    static async updateEvent(eventId, updateData, userId) {
        const event = await EventRepository.getById(eventId)
        if (!event) {
            throw new ServerError(404, 'Evento no encontrado')
        }

        if (event.organizer._id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para editar este evento')
        }

        const updated_event = await EventRepository.updateById(eventId, updateData)
        return updated_event
    }

    static async deleteEvent(eventId, userId) {
        const event = await EventRepository.getById(eventId)
        if (!event) {
            throw new ServerError(404, 'Evento no encontrado')
        }

        if (event.organizer._id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para eliminar este evento')
        }

        await EventRepository.deleteById(eventId)
        return true
    }

    static async registerToEvent(eventId, userId) {
        const event = await EventRepository.getById(eventId)
        if (!event) {
            throw new ServerError(404, 'Evento no encontrado')
        }

        const already_registered = event.attendees.some(
            attendee => attendee.user._id.toString() === userId
        )
        if (already_registered) {
            throw new ServerError(400, 'Ya estás registrado en este evento')
        }

        if (event.maxAttendees && event.currentAttendees >= event.maxAttendees) {
            throw new ServerError(400, 'El evento está lleno')
        }

        const updated_event = await EventRepository.addAttendee(eventId, userId)
        return updated_event
    }

    static async unregisterFromEvent(eventId, userId) {
        const event = await EventRepository.getById(eventId)
        if (!event) {
            throw new ServerError(404, 'Evento no encontrado')
        }

        const is_registered = event.attendees.some(
            attendee => attendee.user._id.toString() === userId
        )
        if (!is_registered) {
            throw new ServerError(400, 'No estás registrado en este evento')
        }

        const updated_event = await EventRepository.removeAttendee(eventId, userId)
        return updated_event
    }

    static async getMyEvents(userId) {
        const events = await EventRepository.getByOrganizer(userId)
        return events
    }
}

export default EventService
