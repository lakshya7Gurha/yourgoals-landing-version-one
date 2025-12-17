"use client";
import { motion } from "framer-motion";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { Scale, FileText, Gavel } from "lucide-react";

export const Cta = () => {
  return (
    <section id="cta" className="py-16 md:py-24 relative overflow-hidden bg-background border-t border-b border-border/50">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Legal Document Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-12"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <Scale className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600/80" strokeWidth={1.5} />
              <div className="h-px w-12 sm:w-16 bg-amber-600/30"></div>
              <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600/60" strokeWidth={1.5} />
              <div className="h-px w-12 sm:w-16 bg-amber-600/30"></div>
              <Gavel className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600/80" strokeWidth={1.5} />
            </div>
            
            <div className="text-xs uppercase tracking-[0.3em] text-amber-600/70 font-semibold mb-4 letter-spacing-wider">
              LEGAL BINDING AGREEMENT
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-2 tracking-tight leading-tight">
              THE COMMITMENT CONTRACT
            </h2>
            
            <div className="text-xs text-muted-foreground mt-3 tracking-wider">
              WHEREAS, the undersigned party seeks to establish a formal commitment...
            </div>
          </motion.div>

          {/* Legal Document Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border-2 border-border p-6 sm:p-8 md:p-12 text-left max-w-3xl mx-auto mb-10 md:mb-12 relative"
          >
            {/* Document Border Lines */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-600/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-600/20 to-transparent"></div>
            
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <div className="text-sm uppercase tracking-wider text-amber-600/80 font-semibold mb-4">
                ARTICLE I: DECLARATION OF INTENT
              </div>
              
              <p className="text-sm sm:text-base md:text-lg leading-[1.8] text-foreground/90 font-light">
                Upon joining YourGoals, the User hereby acknowledges and agrees that they are not merely setting a goal, but rather <span className="text-amber-500 font-medium">executing a binding contract with themselves</span>, subject to the terms and conditions set forth herein.
              </p>
              
              <div className="border-l-2 border-amber-600/30 pl-6 my-6">
                <p className="text-sm sm:text-base md:text-lg leading-[1.8] text-foreground/80 italic">
                  "This agreement grants YourGoals the authority to guide, motivate, remind, and hold the User accountable—ethically, respectfully, and within clearly defined boundaries—until the stated objective is fully completed."
                </p>
              </div>
              
              <div className="text-sm uppercase tracking-wider text-amber-600/80 font-semibold mt-8 mb-4">
                ARTICLE II: MUTUAL OBLIGATIONS
              </div>
              
              <p className="text-sm sm:text-base md:text-lg leading-[1.8] text-foreground/90 font-light">
                <span className="text-foreground font-semibold">The User provides the intention.</span>{" "}
                <span className="text-amber-500 font-medium">YourGoals provides the system.</span>
              </p>
            </div>
            
            {/* Seal/Stamp Effect */}
            <div className="mt-10 pt-8 border-t border-border flex items-center justify-between">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                Effective Date: Upon Execution
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-amber-600/30 flex items-center justify-center bg-amber-600/5">
                <Scale className="w-8 h-8 text-amber-600/50" strokeWidth={1} />
              </div>
            </div>
          </motion.div>
          
          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-6"
          >
            <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">
              EXECUTE YOUR COMMITMENT
            </div>
            
            <h3 className="text-2xl md:text-3xl font-light text-foreground tracking-tight">
              Begin with a single, defined objective.
            </h3>
            
            <div className="flex flex-col items-center justify-center gap-4 pt-4">
              <WaitlistButton 
                variant="amber"
                size="lg"
                showCounter={true}
                className="w-full sm:w-auto"
              />
            </div>
            
            <p className="text-xs text-muted-foreground tracking-wider pt-2">
              Join 112+ people waiting to transform their goals into reality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
