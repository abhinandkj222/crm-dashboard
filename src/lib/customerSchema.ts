import { z } from "zod";

export const customerSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long")
    .regex(/^[0-9+\-\s()]+$/, "Invalid phone number"),

  company: z
    .string()
    .min(1, "Please select a company"),

  status: z
    .string()
    .min(1),

  lastContact: z
    .string()
    .min(1, "Last contact date is required"),

  notes: z
    .string()
    .optional(),
});

export type CustomerFormData = z.infer<typeof customerSchema>