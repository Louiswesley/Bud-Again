import { supabase } from './supabaseClient'

export async function createBooking(booking: {
  client_id: string | null
  client_name: string
  client_phone: string
  client_email: string
  service: string
  date: string
  time: string
  duration: number
  price: number
  status?: string
}) {
  const { data, error } = await supabase.from('bookings').insert([
    {
      ...booking,
      status: booking.status || 'pending',
    },
  ])
  return { data, error }
}

export async function getClientBookings(clientId: string) {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('client_id', clientId)
    .order('date', { ascending: false })
  return { data, error }
}

export async function getAllBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('date', { ascending: false })
  return { data, error }
}

export async function updateBookingStatus(bookingId: string, status: string) {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', bookingId)
  return { data, error }
}
