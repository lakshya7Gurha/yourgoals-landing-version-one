import { Navbar } from "@/components/Navbar";
import { Mail, Phone } from "lucide-react";

export default function Contact() {

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about YourGoals? We're here to help. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-foreground text-center">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">Email</h3>
                    <a 
                      href="mailto:yourgoals2026@gmail.com?subject=Inquiry from YourGoals Website&body=Hello, I would like to get in touch regarding YourGoals."
                      className="text-muted-foreground hover:text-primary transition-colors break-all"
                    >
                      yourgoals2026@gmail.com
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">Click to send us an email</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">WhatsApp</h3>
                    <a 
                      href="https://wa.me/9630231236"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +963 023 1236
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">Click to chat on WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="font-semibold mb-4 text-foreground text-center">Common Questions</h3>
              <div className="space-y-3 text-center">
                <a href="/privacy" className="inline-block text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy →
                </a>
                <span className="mx-4 text-muted-foreground">|</span>
                <a href="/terms" className="inline-block text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
