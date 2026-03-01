// app/api/webhook/route.js
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET)

export async function POST(req) {
  const body = await req.text()

  const event = stripe.webhooks.constructEvent(
    body,
    req.headers.get("stripe-signature"),
    process.env.STRIPE_WEBHOOK_SECRET
  )

  if (event.type === "checkout.session.completed") {
    const session = event.data.object

    await prisma.organization.update({
      where: { id: session.metadata.orgId },
      data: { plan: "pro" }
    })
  }

  return Response.json({ received: true })
}