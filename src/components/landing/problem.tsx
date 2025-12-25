import { CheckCircle2 } from "lucide-react";
import { PROBLEMS } from "@/lib/constants";

export default function Problem() {
  return (
    <section id="problem" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Tired of Workouts That Don&apos;t Work?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            You put in the hours, you try to eat right, but the reflection in
            the mirror doesn&apos;t change. The fitness world is noisy, and
            finding a clear path forward feels impossible.
          </p>
        </div>
        <div className="mt-12 max-w-2xl mx-auto">
          <ul className="space-y-4">
            {PROBLEMS.map((problem, index) => (
              <li key={index} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <span className="text-lg text-foreground/80">{problem}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
