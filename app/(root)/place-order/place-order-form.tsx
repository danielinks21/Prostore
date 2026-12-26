'use client';

import { Check, Loader } from 'lucide-react';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { createOrder } from '@/lib/Actions/order.actions';

const PlaceOrderForm = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    startTransition(async () => {
      const res = await createOrder();

      if (!res.success) {
        toast.add({
          type: 'error',
          description: res.message,
        });
        return;
      }

      if (res.redirectTo) router.push(res.redirectTo);
    });
  };

  return (
    <form onSubmit={handleSubmit} className='w-full'>
      <Button type='submit' disabled={isPending} className='w-full'>
        {isPending ? (
          <Loader className='w-4 h-4 animate-spin' />
        ) : (
          <Check className='w-4 h-4' />
        )}{' '}
        Place Order
      </Button>
    </form>
  );
};

export default PlaceOrderForm;
