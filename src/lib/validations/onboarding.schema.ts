import { z } from "zod";

export const experienceLevelSchema = z.enum(["beginner", "intermediate", "advanced"]);
export const learningStyleSchema = z.enum(["visual", "reading", "hands_on", "mixed"]);

export const onboardingSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().email("Please enter a valid email address."),
  targetRole: z.string().min(2, "Please select or enter a target role."),
  preferredTrack: z.string().min(2, "Please select a learning track."),
  learningGoal: z.string().min(10, "Please describe your learning goal."),
  experienceLevel: experienceLevelSchema,
  learningStyle: learningStyleSchema.default("mixed"),
  weeklyHours: z.coerce.number().min(1).max(60),
  currentSkills: z.array(z.string().min(1)).default([]),
  weakAreas: z.array(z.string().min(1)).default([]),
  consentToPersonalization: z.boolean().refine(Boolean, {
    message: "Consent is required to generate a personalized path.",
  }),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
export type ExperienceLevel = z.infer<typeof experienceLevelSchema>;
export type LearningStyle = z.infer<typeof learningStyleSchema>;
