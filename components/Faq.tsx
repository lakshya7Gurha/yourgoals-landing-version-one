"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is YourGoals free?",
    answer: "YourGoals offers a free tier for basic goal tracking. However, to access advanced features like AI-powered roadmaps, accountability partners, and stake management, you'll need a subscription. Your stakes (money you put at risk) are separate from the platform fee and are held in secure escrow until you complete or fail your goal."
  },
  {
    question: "What if I fail despite trying?",
    answer: "We understand that genuine effort matters. If you can demonstrate consistent effort and provide valid reasons for missing checkpoints (illness, emergencies, etc.), we have a review process. However, the stakes system is designed to prevent excuses—if you're truly committed, you'll find a way. Partial refunds may be available on a case-by-case basis for documented emergencies."
  },
  {
    question: "Can I get my money back?",
    answer: "Yes! If you complete your goal on time and meet all checkpoints, you get 100% of your stakes back, plus any rewards you've earned. If you fail, your stakes go to your chosen recipient (charity, accountability partner, or rival). The platform subscription fee is separate and non-refundable."
  },
  {
    question: "How do you verify proof?",
    answer: "We use a combination of AI verification and human review. You upload photos, screenshots, code commits, or other evidence for each checkpoint. Our AI checks for authenticity, timestamps, and relevance. For high-stakes goals, a human accountability partner also reviews your submissions. We can detect fake or recycled proof."
  },
  {
    question: "What if my accountability partner ghosts me?",
    answer: "If your chosen partner becomes unresponsive, you can request a replacement. We also offer AI accountability partners that never ghost. For critical checkpoints, our system will automatically escalate to our team for verification if your partner doesn't respond within 48 hours."
  },
  {
    question: "Do you support [specific goal type]?",
    answer: "YourGoals works for any measurable goal—fitness, business, education, creative projects, habits, and more. The key is that your goal must have clear, verifiable checkpoints. If you can prove progress with photos, screenshots, code, documents, or other evidence, we can support it. Some goals may require custom checkpoint definitions."
  },
  {
    question: "Who holds the stakes money?",
    answer: "Stakes are held in a secure, third-party escrow service (we're working with trusted payment partners). YourGoals never directly holds your money—it's held in escrow until your goal is completed or failed. This ensures transparency and security. We'll announce our escrow partner before launch."
  },
  {
    question: "What's the minimum stake amount?",
    answer: "Minimum stakes vary by goal type and duration. For most goals, the minimum is $10-25 USD (or equivalent). Longer or more complex goals may require higher stakes. You can also use social stakes (public commitment) or friend escrow (friend holds the money) if you prefer not to risk money initially."
  },
  {
    question: "Can I change my goal mid-way?",
    answer: "Goal modifications are allowed but require approval and may reset your timeline. Minor adjustments (extending deadline, adjusting checkpoints) are usually approved. Major changes (completely different goal) may require starting a new goal contract. Your stakes remain locked until the modified goal is completed."
  },
  {
    question: "What happens if YourGoals shuts down?",
    answer: "Your stakes are held in independent escrow, separate from our company. Even if YourGoals ceases operations, your money remains secure and will be returned based on your goal status. We're also exploring blockchain-based escrow for additional security and transparency."
  }
];

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            <span className="text-xs sm:text-sm font-bold tracking-widest text-muted-foreground uppercase">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            Everything You Need to Know
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Clear answers to common questions about how YourGoals works, pricing, stakes, and more.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "rounded-xl sm:rounded-2xl border border-border/50 bg-card overflow-hidden",
                "hover:border-border transition-colors",
                openIndex === index && "border-primary/30 shadow-lg shadow-primary/5"
              )}
            >
              {/* Question Button */}
              <button
                onClick={() => toggleQuestion(index)}
                className={cn(
                  "w-full text-left p-4 sm:p-5 md:p-6 flex items-center justify-between gap-4",
                  "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 focus:ring-offset-background rounded-xl sm:rounded-2xl",
                  "transition-colors"
                )}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground pr-4 flex-1">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 pt-0">
                      <div className="pt-4 border-t border-border/50">
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Additional Help CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-sm sm:text-base text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Contact our support team
            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

