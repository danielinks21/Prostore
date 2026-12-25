import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { updateOrderToPaid } from '@/lib/Actions/order.actions';

export async function POST(req: NextRequest) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return NextResponse.json(
      { message: 'Stripe webhook is not configured' },
      { status: 500 }
    );
  }

  const signature = req.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json(
      { message: 'Missing Stripe signature' },
      { status: 400 }
    );
  }

  const stripe = new Stripe(secretKey);

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await req.text(),
      signature,
      webhookSecret
    );
  } catch {
    return NextResponse.json(
      { message: 'Invalid Stripe signature' },
      { status: 400 }
    );
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const orderId = paymentIntent.metadata.orderId;

    if (orderId) {
      try {
        await updateOrderToPaid({
          orderId,
          paymentResult: {
            id: paymentIntent.id,
            status: 'COMPLETED',
            email_address:
              paymentIntent.receipt_email || '',
            pricePaid: (paymentIntent.amount_received / 100).toFixed(2),
          },
        });
      } catch (error) {
        if (
          !(error instanceof Error) ||
          error.message !== 'Order is already paid'
        ) {
          throw error;
        }
      }
    }

    return NextResponse.json({
      message: 'Payment intent processed successfully',
    });
  }

  if (event.type === 'charge.succeeded') {
    const charge = event.data.object;
    const orderId = charge.metadata.orderId;

    if (orderId) {
      try {
        await updateOrderToPaid({
          orderId,
          paymentResult: {
            id: charge.id,
            status: 'COMPLETED',
            email_address: charge.billing_details?.email || '',
            pricePaid: (charge.amount / 100).toFixed(2),
          },
        });
      } catch (error) {
        if (
          !(error instanceof Error) ||
          error.message !== 'Order is already paid'
        ) {
          throw error;
        }
      }
    }
  }

  return NextResponse.json({ message: 'Webhook received' });
}
