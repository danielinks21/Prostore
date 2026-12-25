import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductForm from '@/components/shared/admin/product-form';
import { getProductById } from '@/lib/Actions/product.action';
import { requireAdmin } from '@/lib/auth-guard';
import { Product } from '@/types';

export const metadata: Metadata = {
  title: 'Update product',
};

const UpdateProductPage = async (props: {
  params: Promise<{ id: string }>;
}) => {
  await requireAdmin();
  const { id } = await props.params;
  const product = await getProductById(id);

  if (!product) return notFound();

  return (
    <div className='space-y-8 max-w-5xl mx-auto'>
      <h1 className='h2-bold'>Update Product</h1>
      <ProductForm
        type='Update'
        product={product as Product}
        productId={product.id}
      />
    </div>
  );
};

export default UpdateProductPage;
