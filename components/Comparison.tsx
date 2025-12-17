"use client";
import { motion } from "framer-motion";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { BackgroundLines } from "@/components/ui/background-lines";

export const Comparison = () => {
  return (
    <section id="comparison" className="w-full bg-background">
      <BackgroundLines className="flex items-center justify-center w-full flex-col px-4 py-24 min-h-[600px] bg-background">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-20 mx-4 my-4 flex flex-col items-center justify-center gap-4 text-center sm:mx-0 sm:mb-0 sm:flex-row"
        >
          <LayoutTextFlip
            text="We Are Not Your Regular "
            words={["Habit Tracking App", "Productivity App", "Todo App", "Motivational App"]}
          />
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative z-20 mt-8 text-center text-lg sm:text-xl md:text-[27px] font-semibold text-foreground max-w-3xl w-full min-w-[100px] leading-8 sm:leading-10 md:leading-[68px] tracking-[0.6px] md:tracking-[1.2px] px-2"
        >
          It's a workspace where you bring the <span className="text-primary underline decoration-primary/50 decoration-2 underline-offset-4">intention</span>,{" "}
          and we build the <span className="text-primary underline decoration-primary/50 decoration-2 underline-offset-4">system</span> & everything else that makes you{" "}
          <span className="relative text-primary">
            <span className="absolute inset-0 bg-primary/10 rounded px-1 -mx-1"></span>
            <span className="relative">finish your goals</span>
          </span>.
        </motion.p>
      </BackgroundLines>
    </section>
  );
};
