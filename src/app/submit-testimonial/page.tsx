import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function SubmitTestimonialPage() {
  return (
    <div className="container py-12 md:py-16">
      <Card className="mx-auto max-w-2xl text-center">
        <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Heart className="h-8 w-8 text-primary"/>
            </div>
          <CardTitle className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Share Your Success Story
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-muted-foreground">
            Have you had an amazing transformation with SilentSculpt? We would
            love to hear about it! Your story can inspire other women to start
            their own journey.
          </p>
          <p className="font-semibold">
            The testimonial submission form is coming soon for all our members.
            Your success is our greatest motivation, and we can&apos;t wait to
            celebrate it with you.
          </p>
          <Button asChild size="lg">
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
