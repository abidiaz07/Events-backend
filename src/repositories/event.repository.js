import Events from '../models/Event.model.js'

class EventRepository {
    static async create(eventData) {
        const event = await Events.create(eventData)
        return event
    }

    static async getAll(filters = {}) {
        const events = await Events.find(filters)
            .populate('category', 'name color')
            .populate('organizer', 'name email')
        return events
    }

    static async getById(event_id) {
        const event = await Events.findById(event_id)
            .populate('category', 'name color icon')
            .populate('organizer', 'name email')
            .populate('attendees.user', 'name email')
        return event
    }

    static async updateById(event_id, new_values) {
        const event_updated = await Events.findByIdAndUpdate(
            event_id,
            { ...new_values, modified_at: Date.now() },
            { new: true }
        )
        return event_updated
    }

    static async deleteById(event_id) {
        await Events.findByIdAndDelete(event_id)
        return true
    }

    static async getByOrganizer(organizer_id) {
        const events = await Events.find({ organizer: organizer_id })
            .populate('category', 'name color')
        return events
    }

    static async addAttendee(event_id, user_id) {
        const event = await Events.findByIdAndUpdate(
            event_id,
            {
                $push: {
                    attendees: {
                        user: user_id,
                        registeredAt: Date.now(),
                        status: 'registered'
                    }
                },
                $inc: { currentAttendees: 1 }
            },
            { new: true }
        )
        return event
    }

    static async removeAttendee(event_id, user_id) {
        const event = await Events.findByIdAndUpdate(
            event_id,
            {
                $pull: { attendees: { user: user_id } },
                $inc: { currentAttendees: -1 }
            },
            { new: true }
        )
        return event
    }
}

export default EventRepository
