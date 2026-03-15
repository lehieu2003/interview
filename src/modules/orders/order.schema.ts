import { z } from "zod";

export const checkoutSchema = z.object({
  body: z.object({
    userId: z.number().int().positive(),
    items: z
      .array(
        z.object({
          productId: z.number().int().positive(),
          quantity: z.number().int().positive()
        })
      )
      .min(1)
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({})
});

export const orderIdParamSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({
    id: z.coerce.number().int().positive()
  }),
  query: z.object({}).default({})
});

export type CheckoutInput = z.infer<typeof checkoutSchema>["body"];
