import Hero from "@/components/landing/hero";
import Problem from "@/components/landing/problem";
import Solution from "@/components/landing/solution";
import Credibility from "@/components/landing/credibility";
import Partners from "@/components/landing/partners";
import Testimonials from "@/components/landing/testimonials";
import Transformations from "@/components/landing/transformations";
import WhyUs from "@/components/landing/why-us";
import Process from "@/components/landing/process";
import Support from "@/components/landing/support";
import Offer from "@/components/landing/offer";
import Faq from "@/components/landing/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <Credibility />
      <Partners />
      <Testimonials />
      <Transformations />
      <WhyUs />
      <Process />
      <Offer />
      <Support />
      <Faq />
    </>
  );
}
