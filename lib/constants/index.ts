export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'Prostore';
export const APP_DESCRIPTION = process.env.NEXT_PUBLIC_APP_DESCRIPTION || "Prostore is a simple e-commerce platform built with Next.js and TypeScript. "
export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";
export const SENDER_EMAIL =
  process.env.SENDER_EMAIL || 'onboarding@resend.dev';
export const LASTEST_PRODUCTS_LIMIT = Number(process.env.LASTEST_PRODUCTS_LIMIT) || 4;

export const signInDefaultValves = {
  email: 'admin@example.com',
  password: '123456',
}


export const signUpDefaultValves = {
  email: '',
  password: '',
  confirmPassword: '',
  
}

export const PAYMENT_METHODS = process.env.PAYMENT_METHODS
  ? process.env.PAYMENT_METHODS.split(', ')
  : ['PayPal', 'Stripe', 'CashOnDelivery'];

export const DEFAULT_PAYMENT_METHOD =
  process.env.DEFAULT_PAYMENT_METHOD || 'PayPal';

export const PAGE_SIZE = Number(process.env.PAGE_SIZE) || 10;

export const USER_ROLES = process.env.USER_ROLES
  ? process.env.USER_ROLES.split(', ')
  : ['admin', 'user'];

export const shippingAddressDefaultValues = {
  fullName: '',
  streetAddress: '',
  city: '',
  postalCode: '',
  country: '',
};

export const productDefaultValues = {
  name: '',
  slug: '',
  category: '',
  images: [] as string[],
  brand: '',
  description: '',
  price: '0',
  stock: 0,
  isFeatured: false,
  banner: null as string | null,
};

export const reviewFormDefaultValues = {
  title: '',
  description: '',
  rating: 0,
  productId: '',
  userId: '',
};