import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import db from "./db/drizzle"
import { users } from "./db/usersSchema"
import { eq } from "drizzle-orm"
import { compare } from "bcryptjs"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }

      return token
    },
    session({ session, token }) {
      session.user.id = token.id as string

      return session
    },
  },
  providers: [Credentials({
    credentials: {
      email: {},
      password: {},
    },
    async authorize(credentials) {
      try {
        const [user] = await db.select().from(users).where(eq(users.email, credentials.email as string))
  
        if (!user || !user.password) {
          return null
        }
        
        const isPasswordCorrect = await compare(credentials.password as string, user.password!)
  
        if (!isPasswordCorrect) {
          return null
        }
  
        return {
          id: user.id.toString(),
          email: user.email
        }
      } catch(e) {
        throw new Error("Auth failed")
      }
    }
  })],
})