import { z } from "zod";

export const projectTypes = [
  "Residential",
  "Commercial",
  "Structural",
  "Renovation",
  "Infrastructure",
] as const;

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email is too long."),
  projectType: z.enum(projectTypes, {
    error: "Please select a project type.",
  }),
  budget: z
    .string()
    .trim()
    .max(80, "Budget note is too long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your project (at least 20 characters).")
    .max(2000, "Message is too long."),
  /** Honeypot — bots fill this; humans leave empty. */
  website: z.string().max(200),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
