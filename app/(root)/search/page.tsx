import Link from 'next/link';
import Pagination from '@/components/shared/pagination';
import ProductCard from '@/components/product-card';
import { Button } from '@/components/ui/button';
import {
  getAllCategories,
  getAllProducts,
} from '@/lib/Actions/product.action';
import { Metadata } from 'next';

const prices = [
  { name: '$1 to $50', value: '1-50' },
  { name: '$51 to $100', value: '51-100' },
  { name: '$101 to $200', value: '101-200' },
  { name: '$201 to $500', value: '201-500' },
  { name: '$501 to $1000', value: '501-1000' },
];
const ratings = [4, 3, 2, 1];
const sortOrders = ['newest', 'lowest', 'highest', 'rating'];

export async function generateMetadata(props: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    price?: string;
    rating?: string;
  }>;
}): Promise<Metadata> {
  const {
    q = 'all',
    category = 'all',
    price = 'all',
    rating = 'all',
  } = await props.searchParams;

  const isQuerySet = q && q !== 'all' && q.trim() !== '';
  const isCategorySet =
    category && category !== 'all' && category.trim() !== '';
  const isPriceSet = price && price !== 'all' && price.trim() !== '';
  const isRatingSet = rating && rating !== 'all' && rating.trim() !== '';

  if (isQuerySet || isCategorySet || isPriceSet || isRatingSet) {
    return {
      title: `Search ${isQuerySet ? q : ''}${
        isCategorySet ? `: Category ${category}` : ''
      }${isPriceSet ? `: Price ${price}` : ''}${
        isRatingSet ? `: Rating ${rating}` : ''
      }`,
    };
  }

  return { title: 'Search Products' };
}

const SearchPage = async (props: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    price?: string;
    rating?: string;
    sort?: string;
    page?: string;
  }>;
}) => {
  const {
    q = 'all',
    category = 'all',
    price = 'all',
    rating = 'all',
    sort = 'newest',
    page = '1',
  } = await props.searchParams;

  const categories = await getAllCategories();
  const products = await getAllProducts({
    category,
    query: q,
    price,
    rating,
    page: Number(page),
    sort,
  });

  const getFilterUrl = ({
    c,
    s,
    p,
    r,
    pg,
  }: {
    c?: string;
    s?: string;
    p?: string;
    r?: string;
    pg?: string;
  }) => {
    const params = {
      q,
      category,
      price,
      rating,
      sort,
      page,
    };
    if (c) params.category = c;
    if (p) params.price = p;
    if (r) params.rating = r;
    if (pg) params.page = pg;
    if (s) params.sort = s;
    return `/search?${new URLSearchParams(params).toString()}`;
  };

  const filtersActive =
    (q !== 'all' && q !== '') ||
    (category !== 'all' && category !== '') ||
    rating !== 'all' ||
    price !== 'all';

  return (
    <div className='grid md:grid-cols-5 md:gap-5'>
      <div className='filter-links'>
        <div className='text-xl mt-3 mb-2'>Department</div>
        <ul className='space-y-1'>
          <li>
            <Link
              className={`${
                category === 'all' || category === '' ? 'font-bold' : ''
              }`}
              href={getFilterUrl({ c: 'all' })}
            >
              Any
            </Link>
          </li>
          {categories.map((item) => (
            <li key={item.category}>
              <Link
                className={item.category === category ? 'font-bold' : ''}
                href={getFilterUrl({ c: item.category })}
              >
                {item.category}
              </Link>
            </li>
          ))}
        </ul>

        <div className='text-xl mt-8 mb-2'>Price</div>
        <ul className='space-y-1'>
          <li>
            <Link
              className={price === 'all' ? 'font-bold' : ''}
              href={getFilterUrl({ p: 'all' })}
            >
              Any
            </Link>
          </li>
          {prices.map((item) => (
            <li key={item.value}>
              <Link
                className={item.value === price ? 'font-bold' : ''}
                href={getFilterUrl({ p: item.value })}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className='text-xl mt-8 mb-2'>Customer Review</div>
        <ul className='space-y-1'>
          <li>
            <Link
              className={rating === 'all' ? 'font-bold' : ''}
              href={getFilterUrl({ r: 'all' })}
            >
              Any
            </Link>
          </li>
          {ratings.map((item) => (
            <li key={item}>
              <Link
                className={item.toString() === rating ? 'font-bold' : ''}
                href={getFilterUrl({ r: item.toString() })}
              >
                {item} stars & up
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className='md:col-span-4 space-y-4'>
        <div className='flex-between flex-col md:flex-row my-4'>
          <div className='flex items-center flex-wrap'>
            {q !== 'all' && q !== '' && `Query: ${q} `}
            {category !== 'all' && category !== '' &&
              `Category: ${category} `}
            {price !== 'all' && `Price: ${price} `}
            {rating !== 'all' && `Rating: ${rating} & up `}
            {filtersActive && (
              <Button variant='link' nativeButton={false} render={<Link href='/search' />}>
                Clear
              </Button>
            )}
          </div>
          <div>
            Sort by{' '}
            {sortOrders.map((item) => (
              <Link
                key={item}
                className={`mx-2 ${sort === item ? 'font-bold' : ''}`}
                href={getFilterUrl({ s: item })}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          {products.data.length === 0 && <div>No product found</div>}
          {products.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {products.totalPages > 1 && (
          <Pagination page={page} totalPages={products.totalPages} />
        )}
      </div>
    </div>
  );
};

export default SearchPage;
