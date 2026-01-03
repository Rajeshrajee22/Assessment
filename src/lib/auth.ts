import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        try {
          const res = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: credentials.username,
              password: credentials.password,
            }),
          })

          const data = await res.json()

          if (!res.ok || data.message) {
            console.error('Auth API error:', {
              status: res.status,
              statusText: res.statusText,
              message: data.message,
              data: data
            })
            return null
          }

          const token = data.accessToken || data.token
          
          if (data && token) {
            return {
              id: data.id?.toString() || String(data.id || ''),
              name: `${data.firstName || ''} ${data.lastName || ''}`.trim() || data.username || 'User',
              email: data.email || '',
              token: token,
            }
          }
          
          console.error('No token in response:', data)
          return null
        } catch (error) {
          console.error('Auth fetch error:', error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).token
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).token = token.accessToken as string
        (session.user as any).id = token.id as string
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-change-in-production',
}

