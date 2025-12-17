"use client";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Target, Users, Camera, Trophy, DollarSign } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";

const steps = [
  {
    step: "01",
    title: "Tell Us Your Goal",
    desc: "Big or small. Personal or professional. YourGoals turns intentions into a plan.",
    icon: Target
  },
  {
    step: "02",
    title: "AI Turns It Into a Roadmap",
    desc: "Instantly get clear checkpoints, daily actions, deadlines, and risk factors.",
    icon: Bot
  },
  {
    step: "03",
    title: "Choose Your Risks & rewards",
    desc: "Money Stakes, Friend Escrow, or Social Stakes. When quitting is expensive, you don't quit.",
    icon: DollarSign
  },
  {
    step: "04",
    title: "Add Accountability Partner",
    desc: "Choose a friend or use our AI Partner. They verify your proof and keep you reliable.",
    icon: Users
  },
  {
    step: "05",
    title: "Prove Every Checkpoint",
    desc: "Upload photos, screenshots, or code. AI checks authenticity. No self-reporting.",
    icon: Camera
  },
  {
    step: "06",
    title: "Complete & Get Stakes Back",
    desc: "Finish on time = Get 100% money back + Rewards. Fail = Money goes to charity/rival.",
    icon: Trophy
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">The Process</h2>
          <h3 className="text-3xl sm:text-4xl font-bold leading-tight">How YourGoals Makes You Finish</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {steps.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <CardSpotlight className="relative p-6 sm:p-7 md:p-8 h-full hover:scale-[1.02] transition-transform duration-300">
                {/* Step number background */}
                <div className="absolute top-6 right-6 text-5xl sm:text-6xl font-bold opacity-5 group-hover/spotlight:opacity-10 transition-opacity">
                  {item.step}
                </div>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 border border-border/50 flex items-center justify-center mb-8 relative z-10">
                  <item.icon className="w-7 h-7 text-foreground/70" />
                </div>
                
                {/* Content */}
                <h4 className="text-lg sm:text-xl font-bold mb-3 relative z-10 leading-snug">{item.title}</h4>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed relative z-10">{item.desc}</p>
                
                {/* Arrow connector */}
                {i < steps.length - 1 && (i + 1) % 3 !== 0 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-muted-foreground/20 z-20">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
              </CardSpotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

