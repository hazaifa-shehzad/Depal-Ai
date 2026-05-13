import { z } from "zod";

export const assistantRoleSchema = z.enum(["student", "instructor", "admin"]);

export const assistantMessageSchema = z.object({
  id: z.string().optional(),
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(4000),
  createdAt: z.string().optional(),
});

export const assistantRequestSchema = z.object({
  message: z.string().min(2, "Message is too short.").max(4000),
  role: assistantRoleSchema.default("student"),
  learnerId: z.string().optional(),
  courseId: z.string().optional(),
  context: z.string().max(6000).optional(),
  history: z.array(assistantMessageSchema).max(12).default([]),
});

export type AssistantRole = z.infer<typeof assistantRoleSchema>;
export type AssistantMessageInput = z.infer<typeof assistantMessageSchema>;
export type AssistantRequestInput = z.infer<typeof assistantRequestSchema>;
