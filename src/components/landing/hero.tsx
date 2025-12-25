import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PAYMENT_URL } from "@/lib/constants";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-woman-exercising"
  );

  return (
    <section className="relative w-full overflow-hidden py-20 md:py-32">
      <div className="container z-10">
        <div className="flex flex-col items-center text-center">
          <div className="w-full max-w-4xl">
            {heroImage && (
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-4 border-secondary shadow-2xl">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              </div>
            )}
          </div>
          <h1 className="mt-12 font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            Unlock Your Superwoman Body
          </h1>
          <p className="mt-4 text-lg font-medium md:text-xl">
            This is the 6-Month Transformation You've Been Searching For.
          </p>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Stop wasting time on generic plans that don&apos;t work. Specifically
            designed for women aged 25-45, this is your final stop. A proven
            system to sculpt the body of your dreams. Are you ready?
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-xl font-bold py-8 px-10"
            >
              <a href={PAYMENT_URL} target="_blank" rel="noopener noreferrer">
                Start My Transformation NOW!
              </a>
            </Button>
            <p className="mt-4 text-lg font-semibold">
              <span className="line-through text-muted-foreground text-xl">
                Rs 599
              </span>
              <span className="text-primary ml-2 text-3xl font-bold">
                Rs 299 One-Time Payment
              </span>
            </p>
            <p className="mt-2 text-base font-bold text-accent animate-pulse">
              50% OFF! Last 7 Spots at This Price!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
