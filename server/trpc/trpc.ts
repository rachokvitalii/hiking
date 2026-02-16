import { initTRPC, TRPCError } from '@trpc/server'
import { type Context } from './context'

export const t = initTRPC.context<Context>().create()

export const publicProcedure = t.procedure

export const protectedProcedure = publicProcedure.use(({ ctx, next }) => {
  const userId = ctx.session?.user?.id

  if (!userId) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS" })
  }

  return next({
    ctx: {
      ...ctx,
      userId
    }
  })
})

export const router = t.router
