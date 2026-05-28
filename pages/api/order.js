import stripe from '../../lib/stripe'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { session_id } = req.query

  if (!session_id) {
    return res.status(400).json({ error: 'session_id is required' })
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ['shipping_details'],
    })

    const shipping = session.shipping_details?.address
      ? [
          session.shipping_details.address.line1,
          session.shipping_details.address.line2,
          session.shipping_details.address.city,
          session.shipping_details.address.state,
          session.shipping_details.address.postal_code,
          session.shipping_details.address.country,
        ]
          .filter(Boolean)
          .join(', ')
      : null

    return res.status(200).json({
      email: session.customer_details?.email || null,
      size: session.metadata?.size || null,
      shipping,
    })
  } catch (err) {
    console.error('Order fetch error:', err)
    return res.status(500).json({ error: 'Could not retrieve order.' })
  }
}
