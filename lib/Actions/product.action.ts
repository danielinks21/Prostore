"use server"

import { prisma } from "@/lib/prisma";
import { LASTEST_PRODUCTS_LIMIT } from "../constants";
import { PAGE_SIZE } from "../constants";
import { revalidatePath } from "next/cache";
import { formatError, convertToPlainObject } from "../utils";
import { insertProductSchema, updateProductSchema } from "@/lib/vaildators";
import { z } from "zod";
import type { Prisma } from "@/lib/generated/prisma/client";
//GET LATEST PRODUCTS
export async function getLatestProducts() {
  const data = await prisma.product.findMany({
    take: LASTEST_PRODUCTS_LIMIT,
    orderBy: {
      createdAt: "desc",
    },
  });
  return data.map((product) => ({
    ...product,
    price: product.price.toString(),
    rating: product.rating.toString(),
  }));
}
  
    //get single product by slug  

    export async function getProductBySlug(slug: string) {
      return await prisma.product.findFirst({
        where : {
          slug : slug
        },
    });
    }

export async function getAllProducts({
  query,
  limit = PAGE_SIZE,
  page,
  category,
  price,
  rating,
  sort,
}: {
  query: string;
  limit?: number;
  page: number;
  category?: string;
  price?: string;
  rating?: string;
  sort?: string;
}) {
  const queryFilter: Prisma.productWhereInput =
    query && query !== 'all'
      ? {
          name: {
            contains: query,
            mode: 'insensitive',
          } as Prisma.StringFilter,
        }
      : {};
  const categoryFilter: Prisma.productWhereInput =
    category && category !== 'all' ? { category } : {};
  const priceFilter: Prisma.productWhereInput =
    price && price !== 'all'
      ? {
          price: {
            gte: Number(price.split('-')[0]),
            lte: Number(price.split('-')[1]),
          },
        }
      : {};
  const ratingFilter: Prisma.productWhereInput =
    rating && rating !== 'all'
      ? { rating: { gte: Number(rating) } }
      : {};
  const where: Prisma.productWhereInput = {
    ...queryFilter,
    ...categoryFilter,
    ...priceFilter,
    ...ratingFilter,
  };

  const data = await prisma.product.findMany({
    where,
    skip: (page - 1) * limit,
    take: limit,
    orderBy:
      sort === 'lowest'
        ? { price: 'asc' }
        : sort === 'highest'
          ? { price: 'desc' }
          : sort === 'rating'
            ? { rating: 'desc' }
            : { createdAt: 'desc' },
  });

  const dataCount = await prisma.product.count({ where });

  return {
    data: data.map((product) => ({
      ...product,
      price: product.price.toString(),
      rating: product.rating.toString(),
    })),
    totalPages: Math.ceil(dataCount / limit),
  };
}

export async function deleteProduct(id: string) {
  try {
    const productExists = await prisma.product.findFirst({
      where: { id },
    });

    if (!productExists) throw new Error('Product not found');

    await prisma.product.delete({ where: { id } });
    revalidatePath('/admin/products');

    return { success: true, message: 'Product deleted successfully' };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

export async function createProduct(
  data: z.infer<typeof insertProductSchema>
) {
  try {
    const product = insertProductSchema.parse(data);
    await prisma.product.create({ data: product });
    revalidatePath('/admin/products');
    revalidatePath('/');

    return { success: true, message: 'Product created successfully' };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

export async function updateProduct(
  data: z.infer<typeof updateProductSchema>
) {
  try {
    const product = updateProductSchema.parse(data);
    const productExists = await prisma.product.findFirst({
      where: { id: product.id },
    });

    if (!productExists) throw new Error('Product not found');

    const { id, ...productData } = product;
    await prisma.product.update({
      where: { id },
      data: productData,
    });

    revalidatePath('/admin/products');
    revalidatePath('/');

    return { success: true, message: 'Product updated successfully' };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

export async function getProductById(productId: string) {
  const data = await prisma.product.findFirst({
    where: { id: productId },
  });

  if (!data) return null;

  return convertToPlainObject({
    ...data,
    price: data.price.toString(),
    rating: data.rating.toString(),
  });
}

export async function getAllCategories() {
  return prisma.product.groupBy({
    by: ['category'],
    _count: { _all: true },
  });
}

export async function getFeaturedProducts() {
  const data = await prisma.product.findMany({
    where: { isFeatured: true, banner: { not: null } },
    orderBy: { createdAt: 'desc' },
    take: 4,
  });

  return convertToPlainObject(
    data.map((product) => ({
      ...product,
      price: product.price.toString(),
      rating: product.rating.toString(),
    }))
  );
}
  