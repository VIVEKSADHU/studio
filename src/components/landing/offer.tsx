import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { BONUSES, PAYMENT_URL } from "@/lib/constants";

export default function Offer() {
  return (
    <section id="offer" className="w-full py-16 md:py-24">
      <div className="container">
        <Card className="max-w-4xl mx-auto bg-secondary/50 shadow-xl">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
                Grab Your Access Now
              </h2>
              <p className="mt-4 text-muted-foreground">
                Everything you need for a life-changing transformation is right
                here. Commit to yourself today.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-primary font-headline">
                  Rs 299
                </span>
                <span className="text-3xl font-medium text-muted-foreground line-through">
                  Rs 599
                </span>
              </div>
              <p className="mt-2 font-semibold">What's included:</p>
              <ul className="mt-4 space-y-2">
                {BONUSES.map((bonus, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                    <span>{bonus}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center p-8 bg-secondary md:p-12">
              <h3 className="font-headline text-xl font-bold">
                Ready to Sculpt Your Future?
              </h3>
              <p className="mt-2 text-muted-foreground">
                This is more than a plan; it's an investment in your health,
                confidence, and future.
              </p>
              <Button size="lg" asChild className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold py-6">
                <a href={PAYMENT_URL} target="_blank" rel="noopener noreferrer">
                  Get Instant Access Now
                </a>
              </Button>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Secure checkout. 30-day money-back guarantee.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
