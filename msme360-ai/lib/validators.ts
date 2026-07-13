// TODO: Define all Zod validation schemas for the application
// Use these schemas for:
//   - API request body validation (in route handlers)
//   - React Hook Form integration (resolver: zodResolver(schema))
//   - Runtime type guards

import { z } from "zod";

// ─── Auth Schemas ────────────────────────────────────────────────────────────

/**
 * TODO: Email + password login form schema
 */
export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

// ─── Business Profile Schema ─────────────────────────────────────────────────

/**
 * TODO: Business profile settings form schema
 */
export const businessProfileSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  gstNumber: z
    .string()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      "Enter a valid 15-digit GSTIN"
    ),
  industry: z.string().min(1, "Select an industry"),
  state: z.string().min(1, "Select a state"),
  annualTurnoverBracket: z.enum([
    "BELOW_10L",
    "10L_TO_50L",
    "50L_TO_1CR",
    "1CR_TO_5CR",
    "ABOVE_5CR",
  ]),
});

export type BusinessProfileFormValues = z.infer<typeof businessProfileSchema>;

// ─── Upload Schema ────────────────────────────────────────────────────────────

/**
 * TODO: Document upload request validation schema
 */
export const uploadRequestSchema = z.object({
  documentType: z.enum(["gst", "bank", "epfo", "upi"]),
  userId: z.string().min(1),
});

export type UploadRequestValues = z.infer<typeof uploadRequestSchema>;

// ─── Chat Schema ──────────────────────────────────────────────────────────────

/**
 * TODO: Chat message validation schema
 */
export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1, "Message cannot be empty"),
  timestamp: z.string().datetime().optional(),
});

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1),
  userId: z.string().min(1),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
