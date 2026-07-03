import Stripe from 'stripe'

const stripeKey = process.env.STRIPE_SECRET_KEY
const stripe = new Stripe(stripeKey || '', {
  apiVersion: '2023-10-16',
})

export async function createCheckoutSession(params: {
  bookingId: string
  amount: number
  currency: string
  clientEmail: string
  clientName: string
  serviceName: string
  successUrl: string
  cancelUrl: string
}) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: params.currency.toLowerCase(),
            product_data: {
              name: params.serviceName,
              description: `Booking for ${params.clientName}`,
            },
            unit_amount: Math.round(params.amount * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      customer_email: params.clientEmail,
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata: {
        bookingId: params.bookingId,
        clientName: params.clientName,
      },
    })

    return { sessionId: session.id, url: session.url, error: null }
  } catch (error: any) {
    return { sessionId: null, url: null, error: error.message }
  }
}

export async function getCheckoutSession(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    return { session, error: null }
  } catch (error: any) {
    return { session: null, error: error.message }
  }
}

export async function retrievePaymentIntent(intentId: string) {
  try {
    const intent = await stripe.paymentIntents.retrieve(intentId)
    return { intent, error: null }
  } catch (error: any) {
    return { intent: null, error: error.message }
  }
}

export function verifyWebhookSignature(body: string, signature: string, secret: string) {
  try {
    const event = stripe.webhooks.constructEvent(body, signature, secret)
    return { event, error: null }
  } catch (error: any) {
    return { event: null, error: error.message }
  }
}
