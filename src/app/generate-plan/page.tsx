import GeneratePlanForm from "@/components/generate-plan-form";

export default function GeneratePlanPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Personalized Workout Plan Generator
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Fill out the form below to get a workout plan tailored specifically
            to you by our AI personal trainer.
          </p>
        </div>
        <GeneratePlanForm />
      </div>
    </div>
  );
}
