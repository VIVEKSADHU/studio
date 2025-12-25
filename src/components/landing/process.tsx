import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Start Your Transformation in 3 Easy Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Getting started on your journey is simple and straightforward.
          </p>
        </div>
        <div className="relative mt-12">
          <div
            className="absolute left-1/2 top-4 hidden h-full w-px -translate-x-1/2 bg-border md:block"
            aria-hidden="true"
          ></div>
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-background">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="mt-6 font-headline text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
