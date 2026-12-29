import type { NextAuthConfig } from 'next-auth';
import { NextResponse } from 'next/server';

// Auth.js reads both variables directly in middleware and in its route handlers.
// Ignore development overrides in production so both infer the deployed origin.
if (process.env.NODE_ENV === 'production') {
  for (const key of ['AUTH_URL', 'NEXTAUTH_URL']) {
    const url = process.env[key]?.trim();
    if (!url || /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?(\/|$)/i.test(url)) {
      delete process.env[key];
    }
  }
}

export const authConfig = {
  trustHost: true,
  pages: { signIn: '/login' },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const { pathname, search } = nextUrl;
      const isAdmin = auth?.user?.role === 'admin';
      const isAuthPage = ['/login', '/register', '/admin/login'].includes(pathname);
      if (isAuthPage) {
        return auth?.user
          ? NextResponse.redirect(new URL(isAdmin ? '/admin/dashboard' : '/dashboard', nextUrl))
          : true;
      }

      // The middleware matcher only includes auth and protected pages.
      const adminPage = pathname === '/admin' || pathname.startsWith('/admin/');
      if (!auth?.user) {
        const login = new URL(adminPage ? '/admin/login' : '/login', nextUrl);
        login.searchParams.set('callbackUrl', pathname + search);
        return NextResponse.redirect(login);
      }
      if (adminPage && !isAdmin) {
        return NextResponse.redirect(new URL('/dashboard', nextUrl));
      }
      if (pathname === '/admin') {
        return NextResponse.redirect(new URL('/admin/dashboard', nextUrl));
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
