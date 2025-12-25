import Link from "next/link";
import { Dumbbell, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Instagram, href: "#" },
  ];
  const legalLinks = [
    { href: "/legal/privacy", label: "Privacy Policy" },
    { href: "/legal/terms", label: "Terms of Service" },
    { href: "/legal/refund", label: "Refund Policy" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold mb-4">
              <Dumbbell className="h-7 w-7 text-primary" />
              <span className="font-headline text-xl font-bold">
                SilentSculpt
              </span>
            </Link>
            <p className="max-w-md text-sm text-muted-foreground">
              Your 6-month journey to a stronger, more confident you.
              Personalized plans for powerful, silent transformation.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  asChild
                  className="text-muted-foreground hover:text-primary"
                >
                  <a href={social.href} aria-label={`Follow on ${social.href}`}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
          <div className="text-center text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-2">
              Earnings / Risk Disclaimer
            </p>
            <p>
              While this program is designed for effective transformation,
              results are not guaranteed and will vary based on individual
              effort, commitment, and starting point. Consult with a healthcare
              professional before beginning any new fitness or diet regimen.
            </p>
            <p className="mt-4">
              © {new Date().getFullYear()} SilentSculpt. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
