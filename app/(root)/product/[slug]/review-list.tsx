'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, User } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import { formatDateTime } from '@/lib/utils';
import { getReviews } from '@/lib/Actions/review.actions';
import { Review } from '@/types';
import Rating from '@/components/shared/product/rating';
import ReviewForm from './review-form';

const ReviewList = ({
  userId,
  productId,
  productSlug,
}: {
  userId: string;
  productId: string;
  productSlug: string;
}) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  const reload = async () => {
    try {
      const res = await getReviews({ productId });
      setReviews(
        res.data.map((review) => ({
          ...review,
          createdAt: new Date(review.createdAt),
        })) as Review[]
      );
    } catch (error) {
      toast.add({
        type: 'error',
        description:
          error instanceof Error
            ? error.message
            : 'Error in fetching reviews',
      });
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadReviews = async () => {
      try {
        const res = await getReviews({ productId });
        if (!cancelled) {
          setReviews(
            res.data.map((review) => ({
              ...review,
              createdAt: new Date(review.createdAt),
            })) as Review[]
          );
        }
      } catch (error) {
        if (!cancelled) {
          toast.add({
            type: 'error',
            description:
              error instanceof Error
                ? error.message
                : 'Error in fetching reviews',
          });
        }
      }
    };

    void loadReviews();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  return (
    <div className='space-y-4'>
      {reviews.length === 0 && <div>No reviews yet</div>}
      {userId ? (
        <ReviewForm
          userId={userId}
          productId={productId}
          onReviewSubmitted={reload}
        />
      ) : (
        <div>
          Please{' '}
          <Link
            className='text-primary px-2'
            href={`/api/auth/signin?callbackUrl=/product/${productSlug}`}
          >
            sign in
          </Link>{' '}
          to write a review
        </div>
      )}
      <div className='flex flex-col gap-3'>
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <CardTitle>{review.title}</CardTitle>
              <CardDescription>{review.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Rating value={review.rating} />
              <div className='mt-2 flex space-x-4 text-sm text-muted-foreground'>
                <div className='flex items-center'>
                  <User className='mr-1 h-3 w-3' />
                  {review.user?.name || 'Deleted User'}
                </div>
                <div className='flex items-center'>
                  <Calendar className='mr-1 h-3 w-3' />
                  {formatDateTime(review.createdAt).dateTime}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReviewList;
