import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Crisis } from "@/components/Crisis";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Results } from "@/components/Results";
import { Comparison } from "@/components/Comparison";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { MobileSectionNav } from "@/components/MobileSectionNav";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "YourGoals",
    "applicationCategory": "ProductivityApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "description": "The goal completion engine backed by science, psychology, and AI.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1250",
    },
  };

  return (
    <main className="min-h-screen bg-background overflow-x-hidden selection:bg-wave/30 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero />
      <Crisis />
      <Features />
      <Results />
      <HowItWorks />
      <Comparison />
      <Faq />
      <Cta />
      <MobileSectionNav />
      
      <footer className="relative bg-card border-t border-border/50 mt-12 overflow-hidden">
        {/* Footer Content */}
        <div className="py-12 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 font-bold text-2xl text-primary mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ocean to-wave flex items-center justify-center text-white text-lg">
                Y
              </div>
              YourGoals
            </div>
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-muted-foreground/60">© {new Date().getFullYear()} YourGoals Inc. All rights reserved.</p>
          </div>
        </div>
        
        {/* Text Hover Effect - Integrated into footer */}
        <div className="h-[20rem] w-full relative bg-card overflow-hidden">
          <TextHoverEffect text="YourGoals" />
        </div>
      </footer>
      </main>
  );
}
