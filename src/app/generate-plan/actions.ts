"use server";

import {
  generatePersonalizedWorkoutPlan,
  type PersonalizedWorkoutPlanInput,
} from "@/ai/flows/personalized-workout-plan";
import { z } from "zod";

const FormSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "Please select your fitness level.",
  }),
  goals: z
    .string()
    .min(10, "Please describe your goals in at least 10 characters."),
  equipment: z
    .string()
    .min(2, "Please list your available equipment (e.g., 'none')."),
  age: z.coerce
    .number({ invalid_type_error: "Please enter a valid age." })
    .min(16, "You must be at least 16 years old.")
    .max(100, "Please enter a valid age."),
  gender: z.enum(["male", "female", "other"], {
    required_error: "Please select your gender.",
  }),
  workoutFrequency: z.coerce.number().min(1).max(7),
});

export type FormState = {
  message: string;
  workoutPlan?: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function generatePlanAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const data = Object.fromEntries(formData.entries());
  // Coerce workoutFrequency as it comes from a slider
  data.workoutFrequency = Number(data.workoutFrequency);

  const validatedFields = FormSchema.safeParse(data);
  
  if (!validatedFields.success) {
    return {
      message: "Failed to generate plan. Please check your inputs.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generatePersonalizedWorkoutPlan(
      validatedFields.data as PersonalizedWorkoutPlanInput
    );
    if (result.workoutPlan) {
      return {
        message: "Success! Here is your personalized workout plan.",
        workoutPlan: result.workoutPlan,
      };
    } else {
      return {
        message:
          "Failed to generate workout plan. The AI model did not return a plan.",
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
