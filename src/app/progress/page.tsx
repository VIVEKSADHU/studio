import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProgressPage() {
  const chartImage = PlaceHolderImages.find(
    (img) => img.id === 'progress-chart-placeholder'
  );

  return (
    <div className="container py-12 md:py-16">
      <Card className="mx-auto max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Track Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-muted-foreground">
            This is where you&apos;ll be able to track your transformation! Log your weight, measurements, and upload progress photos to see visual charts of your improvement over the 6-month period.
          </p>
          <p className="font-semibold">
            This feature is exclusively for members of the SilentSculpt program.
          </p>
          <div className="relative aspect-video w-full max-w-xl mx-auto overflow-hidden rounded-lg border shadow-sm">
            {chartImage && (
              <Image
                src={chartImage.imageUrl}
                alt={chartImage.description}
                fill
                className="object-cover"
                data-ai-hint={chartImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                <p className="font-headline text-2xl text-foreground font-bold">[Your Progress Chart Here]</p>
            </div>
          </div>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/">
              Learn More About The Program
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
