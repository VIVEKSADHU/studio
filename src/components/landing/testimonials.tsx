import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { TESTIMONIALS } from "@/lib/constants";

export interface Testimonial {
  imageId: string;
  name: string;
  location: string;
  quote: string;
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            What Our Community Says
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from women who have transformed their lives with
            SilentSculpt.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ imageId, name, location, quote }: Testimonial) {
  const image = PlaceHolderImages.find((img) => img.id === imageId);

  return (
    <Card className="p-6">
      <CardContent className="p-0">
        <blockquote className="text-lg text-foreground/80">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center gap-4">
          <Avatar>
            {image && (
              <AvatarImage
                src={image.imageUrl}
                alt={name}
                data-ai-hint={image.imageHint}
              />
            )}
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">{location}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
