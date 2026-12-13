import apiClient from '../../api/client'
import type { EventFormData, EventItem, Filters } from '../../types'

export async function fetchEvents(filters: Filters) {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  const endpoint = params.size ? `/events/search?${params.toString()}` : '/events'
  const { data } = await apiClient.get<EventItem[]>(endpoint)
  return data
}

export async function saveEvent(form: EventFormData, editingId: string | null) {
  const payload = {
    eventCode: form.eventCode.trim(),
    name: form.name.trim(),
    venue: form.venue.trim(),
    category: form.category,
    date: new Date(form.date).toISOString(),
    price: Number(form.price),
    ...(!editingId ? { totalSeats: Number(form.totalSeats) } : {}),
  }

  if (editingId) {
    await apiClient.put(`/events/${editingId}`, payload)
    return 'Event details updated.'
  }

  await apiClient.post('/events', payload)
  return 'Event added to the lineup.'
}

export async function deleteEvent(eventId: string) {
  await apiClient.delete(`/events/${eventId}`)
}

export async function addEventSeats(eventId: string, seats: number) {
  await apiClient.post(`/events/${eventId}/add-seats`, { seats })
}
