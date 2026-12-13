export type User = {
  id: string
  email: string
  name: string
  role: 'USER' | 'ADMIN'
}

export type EventItem = {
  id: string
  eventCode: string
  name: string
  venue: string
  category: string
  date: string
  price: string | number
  totalSeats: number
  availableSeats: number
}

export type Booking = {
  id: string
  tickets: number
  totalPrice: string | number
  status: 'CONFIRMED' | 'CANCELLED'
  createdAt: string
  event: EventItem
}

export type EventFormData = {
  eventCode: string
  name: string
  venue: string
  category: string
  date: string
  price: string
  totalSeats: string
}

export type Filters = {
  name: string
  venue: string
  category: string
  startDate: string
  endDate: string
  minPrice: string
  maxPrice: string
}

export type AuthValues = {
  email: string
  password: string
  name?: string
}
