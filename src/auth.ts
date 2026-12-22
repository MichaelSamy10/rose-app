import { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { LoginResponse } from './lib/types/auth';

if (!process.env.NEXTAUTH_URL && process.env.VERCEL_URL) {
  process.env.NEXTAUTH_URL = `https://${process.env.VERCEL_URL}`;
}

async function signInWithApi(email?: string, password?: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/signin`,
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
  const payload: APIResponse<LoginResponse> = await response.json();
  if ('error' in payload) {
    throw new Error(payload.error);
  }
  if (!payload?.user) {
    const message = (payload as { message?: string })?.message;
    throw new Error(message || 'Login failed, please try again');
  }
  return {
    id: payload.user._id,
    accessToken: payload.token,
    user: payload.user,
  };
}

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/login',
    signOut: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
  },
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 30,
  },
  useSecureCookies: process.env.NODE_ENV === 'production',
  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === 'production'
          ? '__Secure-next-auth.session-token'
          : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  providers: [
    Credentials({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        email: {},
        password: {},
      },
      authorize: credentials =>
        signInWithApi(credentials?.email, credentials?.password),
    }),
    // Demo account for recruiters/visitors. Credentials live only in
    // server-side env vars and are never sent to the browser.
    Credentials({
      id: 'demo',
      name: 'Demo',
      credentials: {},
      authorize: () => {
        const { DEMO_EMAIL, DEMO_PASSWORD } = process.env;
        if (!DEMO_EMAIL || !DEMO_PASSWORD) {
          throw new Error('Demo account is not configured');
        }
        return signInWithApi(DEMO_EMAIL, DEMO_PASSWORD);
      },
    }),
  ],

  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.accessToken = user?.accessToken;
        token.user = user?.user;
      }
      return token;
    },

    session: async ({ session, token }) => {
      session.user = token.user;

      return session;
    },
  },
};
