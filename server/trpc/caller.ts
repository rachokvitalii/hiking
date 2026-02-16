import { createContext } from "./context"
import { appRouter } from "./router"

export const createCaller = async () => {
  const ctx = await createContext()

  return appRouter.createCaller(ctx)
}