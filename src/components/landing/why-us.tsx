import { Target, HeartPulse, Leaf } from "lucide-react";

export default function WhyUs() {
  const advantages = [
    {
      icon: Target,
      title: "Holistic Approach",
      description:
        "We believe in transforming more than just your body. Our program integrates mindset coaching to foster a positive relationship with fitness and yourself.",
    },
    {
      icon: HeartPulse,
      title: "Designed for Women",
      description:
        "Our plans account for female physiology and common goals, ensuring you're working with your body, not against it, for optimal and sustainable results.",
    },
    {
      icon: Leaf,
      title: "Sustainable Habits",
      description:
        "This isn't a quick fix. We focus on building lasting, healthy habits that will serve you long after the 6 months are over. This is a lifestyle transformation.",
    },
  ];

  return (
    <section id="why-us" className="w-full py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Why Choose SilentSculpt?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            In a world of generic fitness advice, we offer a tailored experience
            that truly understands you.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {advantages.map((advantage) => (
            <div key={advantage.title}>
              <div className="flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                  <advantage.icon className="h-5 w-5" />
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {advantage.title}
                </h3>
              </div>
              <p className="mt-4 text-muted-foreground">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
