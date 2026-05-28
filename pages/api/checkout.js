import stripe from "../../lib/stripe";
import { getStock } from "../../lib/inventory";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { size } = req.body;

  if (!size) {
    return res.status(400).json({ error: "Size is required." });
  }

  const stock = getStock(size);
  if (stock === 0) {
    return res.status(400).json({ error: "Sorry, this size is out of stock." });
  }

  const priceId = process.env.STRIPE_PRICE_ID;
  if (!priceId) {
    return res.status(500).json({
      error:
        "STRIPE_PRICE_ID is not configured. Check your environment variables.",
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU"],
      },
      metadata: { size },
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/`,
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return res
      .status(500)
      .json({ error: "Failed to create checkout session." });
  }
}
