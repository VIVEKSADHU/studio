import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURES } from "@/lib/constants";

export default function Solution() {
  return (
    <section id="solution" className="w-full py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            The Solution: The SilentSculpt Plan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We cut through the noise with a science-backed, personalized
            approach designed specifically for women. This isn&apos;t just a
            workout plan; it&apos;s a complete transformation system.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-col items-center text-center bg-transparent border-none shadow-none"
            >
              <CardHeader className="p-0">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent className="mt-4 p-0">
                <CardTitle className="font-headline text-xl">
                  {feature.title}
                </CardTitle>
                <p className="mt-2 text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
