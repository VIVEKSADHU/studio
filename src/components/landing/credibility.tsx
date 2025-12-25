import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

export default function Credibility() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-us-image");
  const metrics = [
    { value: "5+", label: "Years Experience" },
    { value: "1,000+", label: "Women Transformed" },
    { value: "4.9/5", label: "Star Rating" },
  ];

  return (
    <section id="about" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
              Who Are We?
            </h2>
            <p className="text-lg text-muted-foreground">
              Superwomen was born from a simple belief: every woman deserves a
              fitness journey that understands her unique body and goals. We are a
              team of passionate fitness experts and technologists dedicated to
              making effective, personalized fitness accessible to all women,
              with a special focus on those aged 25-45. Our mission is to
              empower you to build strength and confidence from the inside out.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {metrics.map((metric) => (
                <Card key={metric.label} className="text-center p-4">
                  <p className="text-3xl font-bold text-primary">
                    {metric.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {metric.label}
                  </p>
                </Card>
              ))}
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-md mx-auto">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="rounded-2xl object-cover shadow-lg"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
