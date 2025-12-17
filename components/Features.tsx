"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Banknote, Users, CheckSquare, RefreshCw, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    label: "Clarity & Roadmap",
    headline: "Apple didn't win with the best tech — they won with a clear, long-term roadmap.",
    context: "Jobs executed one vision for 15+ years:",
    steps: "focus → simplify → integrate → perfect.",
    supporting: "That clarity beat every competitor's chaos.",
    highlight: "YourGoals gives your goals the same clarity: one vision, broken into exact next steps.",
    icon: Compass,
    image: "/features/clarity-roadmap.png",
    glowColor: "rgba(255, 255, 255, 0.08)", // Apple - clean white glow
  },
  {
    label: "Stakes & Consequences",
    headline: "Netflix didn't beat Blockbuster with ideas — they beat them with consequences.",
    context: "Netflix bet the entire company on streaming.",
    steps: "",
    supporting: "Blockbuster hesitated because nothing was truly at risk. Pressure made Netflix move fast; comfort made Blockbuster slow.",
    highlight: "YourGoals adds stakes so your brain treats your goals with the same urgency.",
    icon: Banknote,
    image: "/features/stakes-consequences.png",
    glowColor: "rgba(229, 9, 20, 0.25)", // Netflix red glow
  },
  {
    label: "Accountability Partner",
    headline: "Ronaldo didn't become unstoppable alone — Ferguson made sure he never slacked.",
    context: "Ronaldo had talent, but Ferguson demanded discipline, proof, and daily accountability.",
    steps: "",
    supporting: "That structure turned a promising kid into a legend.",
    highlight: "YourGoals gives every goal a 'Ferguson' — someone who watches, verifies, and keeps you sharp.",
    icon: Users,
    image: "/features/accountability-partner.png",
    glowColor: "rgba(59, 130, 246, 0.25)", // Blue glow to match image
  },
  {
    label: "Proof & Micro-Checkpoints",
    headline: "SpaceX didn't land rockets with a big dream — they did it through micro-proof.",
    context: "They tested tiny parts, validated data, iterated weekly.",
    steps: "",
    supporting: "Thousands of small checkpoints led to one historic landing.",
    highlight: "YourGoals requires proof at every step so progress becomes inevitable, not imaginary.",
    icon: CheckSquare,
    image: "/features/proof-checkpoints.png",
    glowColor: "rgba(251, 191, 36, 0.25)", // Sunny golden/amber glow
  },
  {
    label: "Restart System",
    headline: "MrBeast didn't go viral after 1 video - he uploaded 100+ videos with almost no views.",
    context: "Every failed upload became data.",
    steps: "fail → reflect → improve → upload again",
    supporting: "It took over 5 years and hundreds of iterations before one video broke through.",
    highlight: "YourGoals uses the same loop - without shame.",
    icon: RefreshCw,
    image: "/features/restart-system.png",
    glowColor: "rgba(255, 193, 7, 0.2)", // Warm yellow glow
    imageStyle: "rounded", // Special styling for this image
  },
  {
    label: "Consistency Engine",
    headline: "Warren Buffett didn't build billions overnight — he compounded small daily actions.",
    context: "His entire career runs on the same routine:",
    steps: "read → think → decide.",
    supporting: "Day after day for 60 years.",
    highlight: "YourGoals creates daily structures that compound your effort into unstoppable momentum.",
    icon: TrendingUp,
    image: "/features/consistency-engine.png",
    glowColor: "rgba(0, 100, 0, 0.2)", // Berkshire green glow
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-muted-foreground uppercase mb-3 sm:mb-4">How we reshaped this</h2>
          <h3 className="text-2xl sm:text-4xl font-bold leading-tight">Engineered for Completion</h3>
        </div>
        
        <div className="flex flex-col gap-14 md:gap-24">
          {features.map((feature, i) => (
            <FeatureRow key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureRow = ({ feature, index }: { feature: typeof features[0], index: number }) => {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className={cn(
        "flex flex-col md:flex-row items-center gap-10 md:gap-16",
        !isEven && "md:flex-row-reverse"
      )}
    >
      {/* Content Side */}
      <div className="flex-1 space-y-4">
        {/* Label with icon */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-border/50 flex items-center justify-center">
            <feature.icon className="w-5 h-5 text-foreground/60" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {feature.label}
          </span>
        </div>
        
        {/* Main Headline */}
        <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground leading-snug">
          {feature.headline}
        </h4>
        
        {/* Context & Steps */}
        <div className="space-y-2">
          <p className="text-sm sm:text-base text-muted-foreground">
            {feature.context}
          </p>
          {feature.steps && (
            <p className="text-sm sm:text-base font-medium text-foreground/70">
              {feature.steps}
            </p>
          )}
          <p className="text-sm sm:text-base text-muted-foreground">
            {feature.supporting}
          </p>
        </div>
        
        {/* Highlighted YourGoals value */}
        <div className="relative pt-2">
          <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-foreground/20 rounded-full" />
          <p className="text-sm sm:text-base md:text-lg font-medium text-foreground pl-4">
            {feature.highlight}
          </p>
        </div>
      </div>
      
      {/* Visual Side - 3D Pop-out Effect */}
      <div className="flex-1 w-full relative" style={{ perspective: "1000px" }}>
        {/* Background Glow - Custom color per feature */}
        <div 
          className={cn(
            "absolute top-1/2 -translate-y-1/2 w-[150%] h-[130%] blur-[100px] rounded-full opacity-80",
            isEven ? "-left-[30%]" : "-right-[30%]"
          )}
          style={{ backgroundColor: feature.glowColor }}
        />
        
        {/* 3D Image Container */}
        <motion.div 
          className="relative group"
          whileHover={{ 
            rotateY: isEven ? -5 : 5,
            rotateX: 5,
            scale: 1.02,
            z: 50
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{ 
            transformStyle: "preserve-3d",
          }}
        >
          {/* Shadow Layer - Creates depth */}
          <div 
            className="absolute inset-0 bg-foreground/10 blur-2xl rounded-3xl transform translate-y-8 scale-95 opacity-60 group-hover:opacity-80 group-hover:translate-y-12 transition-all duration-500"
            style={{ transform: "translateZ(-50px) translateY(30px) scale(0.9)" }}
          />
          
          {/* Feature Image - Pop out effect */}
          <motion.img 
            src={feature.image} 
            alt={feature.label}
            className={cn(
              "relative w-full h-auto object-contain drop-shadow-2xl",
              feature.imageStyle === "rounded" 
                ? "max-h-[260px] sm:max-h-[320px] md:max-h-[380px] rounded-2xl" 
                : "max-h-[280px] sm:max-h-[360px] md:max-h-[500px]"
            )}
            style={{ 
              transformStyle: "preserve-3d",
              filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.3))",
              ...(feature.imageStyle === "rounded" && {
                boxShadow: "0 20px 60px -15px rgba(0,0,0,0.5)"
              })
            }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.classList.remove('hidden');
            }}
          />
          
          {/* Fallback Placeholder */}
          <div className="hidden aspect-video rounded-3xl bg-gradient-to-br from-card to-background border border-border/50 p-6 flex items-center justify-center">
            <div className="text-center opacity-50">
              <feature.icon className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
              <p className="text-sm font-mono text-muted-foreground">Add image: {feature.image}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
