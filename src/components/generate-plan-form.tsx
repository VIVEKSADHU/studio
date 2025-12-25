"use client";

import { useFormState } from "react-dom";
import { generatePlanAction } from "@/app/generate-plan/actions";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitButton } from "./submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]),
  goals: z.string(),
  equipment: z.string(),
  age: z.coerce.number(),
  gender: z.enum(["male", "female", "other"]),
  workoutFrequency: z.number().min(1).max(7),
});

export default function GeneratePlanForm() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(generatePlanAction, {
    message: "",
  });

  const form = useForm({
    // Note: The resolver is not strictly needed here since validation is in the server action,
    // but it's good practice for client-side feedback in more complex forms.
    defaultValues: {
      fitnessLevel: "beginner",
      goals: "",
      equipment: "",
      age: 25,
      gender: "female",
      workoutFrequency: 3,
    },
  });

  useEffect(() => {
    if (state.message && state.message !== "Success! Here is your personalized workout plan.") {
      const variant = state.errors ? "destructive" : "default";
      toast({
        title: state.errors ? "Validation Error" : "Server Message",
        description: state.message,
        variant,
      });
    }
  }, [state, toast]);

  return (
    <div className="mt-8">
      <Form {...form}>
        <form action={formAction} className="space-y-8">
          <FormField
            control={form.control}
            name="fitnessLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fitness Level</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name={field.name}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your fitness level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="goals"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fitness Goals</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., lose 10kg, build muscle, run a 5k"
                    {...field}
                  />
                </FormControl>
                <FormMessage>{state.errors?.goals}</FormMessage>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="equipment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Available Equipment</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., dumbbells, yoga mat, none" {...field} />
                </FormControl>
                <FormMessage>{state.errors?.equipment}</FormMessage>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage>{state.errors?.age}</FormMessage>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                 <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name={field.name}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="workoutFrequency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Workouts per week: {field.value}</FormLabel>
                <FormControl>
                  <Slider
                    name={field.name}
                    defaultValue={[field.value]}
                    min={1}
                    max={7}
                    step={1}
                    onValueChange={(value) => field.onChange(value[0])}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <SubmitButton>Generate Plan</SubmitButton>
        </form>
      </Form>

      {state.workoutPlan && (
        <Card className="mt-12 bg-secondary/50">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Your Personalized Workout Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm md:prose-base max-w-none whitespace-pre-wrap font-body text-foreground">
              {state.workoutPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
