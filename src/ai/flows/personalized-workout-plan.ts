'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized workout plans.
 *
 * The flow takes user inputs such as fitness level, goals, and available equipment,
 * and uses an AI model to generate a tailored workout plan.
 *
 * @exports {generatePersonalizedWorkoutPlan} - The main function to trigger the workout plan generation.
 * @exports {PersonalizedWorkoutPlanInput} - The input type for the generatePersonalizedWorkoutPlan function.
 * @exports {PersonalizedWorkoutPlanOutput} - The output type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutPlanInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('Your current fitness level.'),
  goals: z
    .string()
    .describe(
      'Your fitness goals (e.g., weight loss, muscle gain, improved endurance).' // Corrected description here
    ),
  equipment: z
    .string()
    .describe(
      'Available equipment (e.g., dumbbells, resistance bands, no equipment).' // Corrected description here
    ),
  age: z.number().describe('Your age.'),
  gender: z.enum(['male', 'female', 'other']).describe('Your gender.'),
  workoutFrequency: z
    .number()
    .describe('How many days per week you want to work out.'),
});
export type PersonalizedWorkoutPlanInput = z.infer<
  typeof PersonalizedWorkoutPlanInputSchema
>;

const PersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('A personalized workout plan tailored to the user.'),
});
export type PersonalizedWorkoutPlanOutput = z.infer<
  typeof PersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: PersonalizedWorkoutPlanInput
): Promise<PersonalizedWorkoutPlanOutput> {
  return personalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutPlanPrompt',
  input: {schema: PersonalizedWorkoutPlanInputSchema},
  output: {schema: PersonalizedWorkoutPlanOutputSchema},
  prompt: `You are a personal trainer AI. A user will provide information about their fitness level, goals, available equipment, age, gender and workout frequency. Generate a workout plan tailored to their specific needs. The user wants a workout plan that helps them achieve their goals with the equipment they have available.

Fitness Level: {{{fitnessLevel}}}
Goals: {{{goals}}}
Equipment: {{{equipment}}}
Age: {{{age}}}
Gender: {{{gender}}}
Workout Frequency: {{{workoutFrequency}}} days per week.

Workout Plan:`, // Corrected prompt here
});

const personalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutPlanFlow',
    inputSchema: PersonalizedWorkoutPlanInputSchema,
    outputSchema: PersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
