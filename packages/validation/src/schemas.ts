import { z } from "zod";

export const createLeadSchema = z.object({
  contactName: z.string().min(2).max(120),
  contactEmail: z.string().email(),
  companyName: z.string().min(2).max(160).optional(),
  projectType: z.string().min(2).max(80),
  industry: z.string().min(2).max(80),
  description: z.string().min(20).max(5000),
  estimatedBudget: z.number().nonnegative().optional(),
  timeline: z.string().max(80).optional(),
});

export const createInvoiceSchema = z.object({
  clientId: z.string().cuid(),
  projectId: z.string().cuid().optional(),
  currency: z.enum(["USD", "EUR", "UAH"]).default("USD"),
  dueDate: z.string().datetime(),
  taxRatePercent: z.number().min(0).max(50).default(0),
  discountAmount: z.number().min(0).default(0),
  items: z.array(
    z.object({
      description: z.string().min(2).max(300),
      quantity: z.number().positive(),
      unitPrice: z.number().nonnegative(),
    })
  ).min(1),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
