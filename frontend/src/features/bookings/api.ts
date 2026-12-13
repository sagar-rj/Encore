import apiClient from '../../api/client'
import type { Booking } from '../../types'

export async function fetchMyBookings() {
  const { data } = await apiClient.get<Booking[]>('/bookings/me')
  return data
}

export async function bookEvent(eventId: string, tickets: number) {
  const { data } = await apiClient.post<Booking>(`/events/${eventId}/book`, { tickets })
  return data
}

export async function cancelBooking(bookingId: string) {
  await apiClient.post(`/bookings/${bookingId}/cancel`)
}
