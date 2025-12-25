export default function Partners() {
  const partners = [
    "FitLife Magazine",
    "Women's Health",
    "Shape",
    "Wellness Today",
    "Body+Soul",
  ];
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            As Featured In
          </h3>
          <div className="mt-6 grid grid-cols-2 items-center justify-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((partner) => (
              <p
                key={partner}
                className="text-lg font-semibold text-foreground/50 font-headline"
              >
                {partner}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
