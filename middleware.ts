import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  runtime: 'nodejs',
  matcher: [
    '/login', '/register', '/admin/:path*', '/dashboard/:path*',
    '/raise-query/:path*', '/suggest-faq/:path*', '/query-status/:path*',
  ],
};
