import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/Actions/order.actions';
import { ShippingAddress } from '@/types';
import OrderDetailsTable from './order-details-table';
import { auth } from '@/auth';
import Stripe from 'stripe';

export const metadata = {
  title: 'Order Details',
};

const OrderDetailsPage = async (props: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await props.params;
  const order = await getOrderById(id);
  if (!order) notFound();
  const session = await auth();
  let clientSecret: string | null = null;

  if (
    order.paymentMethod === 'Stripe' &&
    !order.isPaid &&
    process.env.STRIPE_SECRET_KEY
  ) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(Number(order.totalPrice) * 100),
      currency: 'usd',
      metadata: { orderId: order.id },
    });
    clientSecret = paymentIntent.client_secret;
  }

  return (
    <OrderDetailsTable
      order={{
        ...order,
        shippingAddress: order.shippingAddress as ShippingAddress,
      }}
      paypalClientId={process.env.PAYPAL_CLIENT_ID || 'sb'}
      isAdmin={session?.user.role === 'admin'}
      stripeClientSecret={clientSecret}
    />
  );
};

export default OrderDetailsPage;
