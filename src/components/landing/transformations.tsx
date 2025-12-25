import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function Transformations() {
  const transformationImages = [
    PlaceHolderImages.find((img) => img.id === "transformation-1"),
    PlaceHolderImages.find((img) => img.id === "transformation-2"),
    PlaceHolderImages.find((img) => img.id === "transformation-3"),
    PlaceHolderImages.find((img) => img.id === "transformation-4"),
  ].filter(Boolean);

  return (
    <section id="transformations" className="w-full py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Real Superwomen Transformations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See the incredible results from women who committed to the plan.
            Your transformation is next.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {transformationImages.map((image) =>
            image ? (
              <Card key={image.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                </CardContent>
              </Card>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
}
