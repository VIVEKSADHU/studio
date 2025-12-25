import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function Support() {
  return (
    <section id="support" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Need Help? We&apos;re Here for You
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions about the program or not sure if it&apos;s the right
            fit? Our team is ready to help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <a href="mailto:thewhitelabelworks@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Email Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
