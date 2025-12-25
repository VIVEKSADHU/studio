import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  Dumbbell,
  Rocket,
  Sparkles,
  Users,
  ClipboardList,
} from "lucide-react";
import type { Testimonial } from "@/components/landing/testimonials";

export const PAYMENT_URL =
  "https://superprofile.bio/vp/6-months-transformation-plan-guide";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/generate-plan", label: "Workout Generator" },
  { href: "/progress", label: "Track Progress" },
  { href: "/submit-testimonial", label: "Share Your Story" },
];

export const PROBLEMS = [
  "Lack of visible results despite consistent effort.",
  "Feeling lost with generic, one-size-fits-all workout plans.",
  "Struggling to stay motivated and consistent on your own.",
  "Uncertainty about correct form and exercise techniques.",
];

export const FEATURES = [
  {
    icon: Dumbbell,
    title: "Personalized Plans",
    description:
      "Receive AI-generated workout plans tailored to your body, goals, and available equipment.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Visually track your transformation with weight, measurement, and photo uploads.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Join a private community of like-minded women for motivation and support.",
  },
  {
    icon: Sparkles,
    title: "Expert Guidance",
    description:
      "Access a library of resources and get your questions answered by fitness experts.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    imageId: "testimonial-1",
    name: "Sarah L.",
    location: "New York, USA",
    quote:
      "SilentSculpt changed my life. I finally saw the results I'd been dreaming of. The personalized plan was a game-changer, and the community kept me going.",
  },
  {
    imageId: "testimonial-2",
    name: "Jessica M.",
    location: "London, UK",
    quote:
      "I was skeptical at first, but the 6-month journey was incredible. I'm stronger, more confident, and have built habits that will last a lifetime. Highly recommend!",
  },
  {
    imageId: "testimonial-3",
    name: "Emily R.",
    location: "Sydney, Australia",
    quote:
      "As a busy mom, I needed something flexible and effective. SilentSculpt delivered. I've never felt better in my own skin. Thank you!",
  },
];

export const PROCESS_STEPS = [
  {
    icon: CreditCard,
    title: "Purchase & Get Access",
    description:
      "Secure your spot with a one-time payment and get instant access to the program.",
  },
  {
    icon: ClipboardList,
    title: "Personalize Your Plan",
    description:
      "Use our AI tool to generate a workout plan that's 100% tailored to you.",
  },
  {
    icon: Rocket,
    title: "Start Your Transformation",
    description:
      "Begin your 6-month journey with our full support and tracking tools.",
  },
];

export const BONUSES = [
  "Exclusive Access to our Private Community Forum.",
  "The 'Mindful Eating' Digital Recipe Book (value ₹499).",
  "A 30-day Mindset & Motivation Journal (value ₹299).",
  "Lifetime access to all future program updates.",
];

export const FAQ_ITEMS = [
  {
    q: "What happens after I purchase?",
    a: "You'll receive an email with instant access to our member's area, where you can generate your personalized plan and access all program materials.",
  },
  {
    q: "Is this program suitable for complete beginners?",
    a: "Absolutely! Our AI-powered generator creates a plan based on your current fitness level, whether you're a beginner, intermediate, or advanced.",
  },
  {
    q: "What equipment do I need?",
    a: "The program is adaptable. When you generate your plan, you can specify what equipment you have, even if it's 'no equipment'. The plan will be tailored accordingly.",
  },
  {
    q: "Can I get a refund if I'm not satisfied?",
    a: "Yes, we offer a 30-day money-back guarantee. If you're not happy with the program for any reason within the first 30 days, contact us for a full refund.",
  },
  {
    q: "How is this different from other fitness programs?",
    a: "SilentSculpt focuses on a holistic, personalized, and sustainable transformation specifically for women. Our blend of AI-driven personalization and strong community support sets us apart.",
  },
  {
    q: "Is the payment a one-time fee or a subscription?",
    a: "The price you see is a one-time payment. It gives you full 6-month access to the program and lifetime access to select resources and future updates.",
  },
];
