import { z } from "zod";

export const waitlistSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  interest: z.enum(["exit-exam", "g12-exam", "courses", "tutor", "podcast", "general"]),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;
