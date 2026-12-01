export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'Prostore';
export const APP_DESCRIPTION = process.env.NEXT_PUBLIC_APP_DESCRIPTION || "Prostore is a simple e-commerce platform built with Next.js and TypeScript. "
export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";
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