import { supabase } from './supabaseClient'
import { supabaseAdmin } from './supabaseServer'

export async function isUserAdmin(userId: string) {
  const { data, error } = await supabase
    .from('admin_users')
    .select('is_admin')
    .eq('id', userId)
    .single()

  if (error) return false
  return data?.is_admin || false
}

export async function getAllBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('date', { ascending: true })

  return { data, error }
}

export async function updateBookingStatus(bookingId: string, status: string) {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', bookingId)

  return { data, error }
}

export async function getServices() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('name', { ascending: true })

  return { data, error }
}

export async function addService(service: {
  name: string
  description?: string
  duration: number
  price: number
}) {
  const { data, error } = await supabase.from('services').insert([service])

  return { data, error }
}

export async function updateService(
  serviceId: string,
  updates: Partial<{ name: string; description: string; duration: number; price: number }>,
) {
  const { data, error } = await supabase
    .from('services')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', serviceId)

  return { data, error }
}

export async function getBlockedTimes() {
  const { data, error } = await supabase
    .from('blocked_times')
    .select('*')
    .order('start_date', { ascending: true })

  return { data, error }
}

export async function addBlockedTime(blockedTime: {
  start_date: string
  end_date: string
  start_time?: string
  end_time?: string
  reason?: string
}) {
  const { data, error } = await supabase.from('blocked_times').insert([blockedTime])

  return { data, error }
}

export async function deleteBlockedTime(blockedTimeId: string) {
  const { data, error } = await supabase
    .from('blocked_times')
    .delete()
    .eq('id', blockedTimeId)

  return { data, error }
}

export async function getBusinessSettings() {
  const { data, error } = await supabase.from('business_settings').select('*').single()

  return { data: data || null, error }
}

export async function updateBusinessSettings(settings: Record<string, any>) {
  const { data, error } = await supabase
    .from('business_settings')
    .update({ ...settings, updated_at: new Date().toISOString() })
    .eq('id', settings.id)

  return { data, error }
}

export async function getPayments(bookingId?: string) {
  let query = supabase.from('payments').select('*')

  if (bookingId) {
    query = query.eq('booking_id', bookingId)
  }

  const { data, error } = await query.order('created_at', { ascending: false })

  return { data, error }
}

export async function createPaymentRecord(payment: {
  booking_id: string
  stripe_payment_intent_id?: string
  stripe_checkout_session_id?: string
  amount: number
  currency?: string
  status?: string
}) {
  const { data, error } = await supabase.from('payments').insert([payment])

  return { data, error }
}

export async function updatePaymentStatus(paymentId: string, status: string) {
  const { data, error } = await supabase
    .from('payments')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', paymentId)

  return { data, error }
}
