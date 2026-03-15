import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    email: z.string().email(),
    fullName: z.string().min(2).max(120)
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export type CreateUserInput = z.infer<typeof createUserSchema>["body"];
