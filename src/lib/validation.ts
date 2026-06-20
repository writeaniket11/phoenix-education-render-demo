import { z } from "zod";

const phoneSchema = z.string().min(8, "Enter a valid phone number").max(20);
const optionalNumber = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z.coerce.number().nullable().optional(),
);

export const leadSchema = z.object({
  studentName: z.string().min(2).max(100),
  parentName: z.string().optional().default(""),
  mobile: phoneSchema,
  whatsapp: z.string().optional().default(""),
  email: z.string().email().optional().or(z.literal("")).default(""),
  city: z.string().optional().default(""),
  state: z.string().optional().default(""),
  neetScore: optionalNumber,
  neetRank: optionalNumber,
  category: z.string().optional().default(""),
  twelfthPercentage: optionalNumber,
  preferredCourse: z.string().optional().default("MBBS"),
  preferredCountry: z.string().optional().default("India"),
  budgetRange: z.string().optional().default(""),
  message: z.string().optional().default(""),
  source: z.string().optional().default("Website inquiry"),
});

export const bookingSchema = z.object({
  studentName: z.string().min(2).max(100),
  parentName: z.string().optional().default(""),
  mobile: phoneSchema,
  whatsapp: z.string().optional().default(""),
  email: z.string().email().optional().or(z.literal("")).default(""),
  sessionType: z.string().min(2),
  appointmentDate: z.string().min(4),
  appointmentTime: z.string().min(2),
  notes: z.string().optional().default(""),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  mobile: phoneSchema,
  email: z.string().email().optional().or(z.literal("")).default(""),
  message: z.string().min(5).max(1200),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["admin", "student"]),
});

export const leadUpdateSchema = z.object({
  status: z.string().min(2).optional(),
  paymentStatus: z.string().min(2).optional(),
  counselorNotes: z.string().max(2000).optional(),
});

export const contentSchema = z.object({
  type: z.enum(["service", "blog", "testimonial", "college"]),
  title: z.string().min(2).max(180),
  description: z.string().min(5).max(1200),
  meta: z.string().optional().default(""),
});
