import Stripe from 'stripe';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { getOrderById } from '@/lib/Actions/order.actions';

export const metadata: Metadata = {
  title: 'Stripe Payment Success',
};

const SuccessPage = async (props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment_intent?: string }>;
}) => {
  const { id } = await props.params;
  const { payment_intent: paymentIntentId } = await props.searchParams;
  if (!paymentIntentId) return notFound();

  const order = await getOrderById(id);
  if (!order) return notFound();

  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Stripe secret key is not configured');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const paymentIntent =
    await stripe.paymentIntents.retrieve(paymentIntentId);

  if (
    paymentIntent.metadata.orderId !== null &&
    paymentIntent.metadata.orderId !== order.id
  ) {
    return notFound();
  }

  if (paymentIntent.status !== 'succeeded') {
    redirect(`/order/${id}`);
  }

  return (
    <div className='max-w-4xl w-full mx-auto space-y-8'>
      <div className='flex flex-col gap-6 items-center'>
        <h1 className='h1-bold'>Thanks for your purchase</h1>
        <div>We are now processing your order.</div>
        <Button nativeButton={false} render={<Link href={`/order/${id}`} />}>
          View order
        </Button>
      </div>
    </div>
  );
};

export default SuccessPage;
