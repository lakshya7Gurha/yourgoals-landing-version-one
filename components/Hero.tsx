"use client";
import { motion, AnimatePresence } from "framer-motion";
import { WaitlistButton } from "@/components/ui/waitlist-button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { CheckCircle, Shield, TrendingUp, Target, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

const GOAL_EXAMPLES = [
  {
    title: "Launch SaaS MVP in 30 Days",
    status: "On Track",
    chartData: [40, 65, 55, 80, 70, 90, 100, 85, 95, 90, 60, 95],
    chartLabel: "Deep Work Hours",
    stats: {
        completion: "78%",
        velocity: "+12%",
        stake: "$150.00",
        partner: "Alex (Co-founder)",
        checkpoint: "Database Schema"
    },
    notifications: {
        icon: CheckCircle,
        title: "Checkpoint Verified",
        subtitle: "Alex approved 'Auth Flow'",
        color: "text-foreground"
    }
  },
  {
    title: "Run Half Marathon (Sub 2hr)",
    status: "Crushing It",
    chartData: [5, 8, 0, 10, 12, 15, 0, 8, 10, 14, 18, 21],
    chartLabel: "Kilometers Run",
    stats: {
        completion: "92%",
        velocity: "+5%",
        stake: "$50.00",
        partner: "Running Club Group",
        checkpoint: "15km Long Run"
    },
    notifications: {
        icon: TrendingUp,
        title: "Pace Target Hit",
        subtitle: "Strava Sync • 1h ago",
        color: "text-blue-500"
    }
  },
  {
    title: "Finish 'Advanced React' Course",
    status: "Consistent",
    chartData: [20, 35, 0, 40, 45, 50, 0, 55, 60, 65, 70, 75],
    chartLabel: "Daily XP Earned",
    stats: {
        completion: "64%",
        velocity: "Daily",
        stake: "Donate to Charity",
        partner: "Sarah (Study Buddy)",
        checkpoint: "Module 4: Hooks"
    },
    notifications: {
        icon: MessageCircle,
        title: "Daily Log Uploaded",
        subtitle: "Screenshot Verified",
        color: "text-green-500"
    }
  }
];

export const Hero = () => {
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setActiveGoalIndex((prev) => (prev + 1) % GOAL_EXAMPLES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeGoal = GOAL_EXAMPLES[activeGoalIndex];

  return (
    <AuroraBackground id="hero" className="min-h-[90vh] pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center relative max-w-5xl mt-10 md:mt-0">
        
        {/* Glass Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/50 text-secondary-foreground/80 text-[11px] sm:text-xs font-semibold border border-border mb-5 md:mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          #1 Scientifically Backed AI App to Stop Procrastination
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[1.7rem] sm:text-[2.3rem] md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.12] sm:leading-[1.18] md:leading-tight max-w-3xl sm:max-w-4xl md:max-w-6xl mb-7 md:mb-12 drop-shadow-sm text-balance break-words"
        >
          Commit your <span className="text-transparent bg-clip-text bg-gradient-to-b from-foreground via-foreground to-foreground/50">goal.</span>{" "}
          <span>Our system ensures you <span className="underline decoration-foreground/20 decoration-4 underline-offset-8">finish it.</span></span>
        </motion.h1>
        
        {/* Features Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs sm:text-sm md:text-base font-medium text-muted-foreground mb-9 md:mb-16"
        >
           {[
             "Deep AI Planning & Breakdown",
             "Real Rewards & Consequences",
             "100% Accountability partners"
           ].map((item, i) => (
             <div key={i} className="flex items-center gap-2 group cursor-default">
               <div className="p-0.5 rounded-full bg-muted text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                 <CheckCircle className="w-4 h-4" />
               </div>
               <span className="group-hover:text-foreground transition-colors">{item}</span>
             </div>
           ))}
        </motion.div>

        {/* High-Impact Monochrome CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center mb-9 md:mb-12 w-full max-w-xl"
        >
          <WaitlistButton 
            variant="primary" 
            size="md" 
            showCounter={true} 
            className="w-full max-w-sm sm:w-auto h-12 sm:h-auto"
          />
        </motion.div>

        {/* Trust ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="w-full flex justify-center px-2 mb-8 md:mb-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-x-3 sm:gap-y-1 px-4 py-3 sm:px-6 sm:py-3 rounded-2xl border border-border/70 bg-secondary/40 text-[11px] sm:text-sm text-muted-foreground backdrop-blur text-center leading-tight">
            <span className="font-semibold text-foreground">Backed by</span>
            <span>2 years of research</span>
            <span className="hidden sm:inline">•</span>
            <span>7,400+ participants</span>
            <span className="hidden sm:inline">•</span>
            <span>120+ scientific papers</span>
            <span className="hidden sm:inline">•</span>
            <span>1,000 interviews</span>
          </div>
        </motion.div>

        {/* Dashboard Mockup - Adaptive Carousel */}
        <motion.div
           initial={{ opacity: 0, y: 40, scale: 0.95 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
           className="relative w-full max-w-5xl mt-8 sm:mt-10 md:mt-12"
        >
           {/* Glow Effect Behind Image */}
           <div className="absolute inset-0 bg-foreground/[0.05] blur-[100px] rounded-full -z-10 hidden sm:block" />
           
           {/* Main Glassmorphism Container */}
           <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-border bg-card/90 backdrop-blur-2xl group mx-auto ring-1 ring-border">
              {/* Window Controls */}
              <div className="absolute top-0 left-0 right-0 h-10 sm:h-12 bg-secondary/50 border-b border-border hidden sm:flex items-center px-4 sm:px-6 gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                  
                  {/* Fake URL Bar */}
                  <div className="ml-4 flex-1 max-w-sm mx-auto h-7 rounded-lg bg-background/50 flex items-center justify-center px-3 text-xs text-muted-foreground font-mono border border-border shadow-sm">
                    yourgoals.app/dashboard
                  </div>
              </div>

              {/* Dynamic Dashboard Content */}
              <div className="mt-0 sm:mt-12 p-3 sm:p-8 md:p-12 min-h-[200px] sm:min-h-[400px] md:min-h-[500px] relative text-left">
                  {/* Mobile minimal card */}
                  <div className="flex sm:hidden flex-col gap-2 bg-secondary/40 border border-border rounded-xl p-3 mb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Objective</div>
                      <span className="px-2 py-0.5 rounded-full bg-secondary text-foreground text-[10px] font-bold border border-border inline-block shadow-sm">
                        {activeGoal.status}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-foreground leading-snug">{activeGoal.title}</div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-foreground">
                      <div className="flex flex-col gap-1 bg-background/40 border border-border/80 rounded-lg p-2">
                        <span className="text-muted-foreground text-[10px] uppercase tracking-wide">Stake</span>
                        <span className="font-semibold truncate">{activeGoal.stats.stake}</span>
                      </div>
                      <div className="flex flex-col gap-1 bg-background/40 border border-border/80 rounded-lg p-2">
                        <span className="text-muted-foreground text-[10px] uppercase tracking-wide">Partner</span>
                        <span className="font-semibold truncate" title={activeGoal.stats.partner}>{activeGoal.stats.partner}</span>
                      </div>
                    </div>
                    <div className="text-[11px] text-foreground bg-background/40 border border-border/80 rounded-lg p-2">
                      <span className="text-muted-foreground text-[10px] uppercase tracking-wide block">Checkpoint</span>
                      <span className="font-semibold truncate" title={activeGoal.stats.checkpoint}>{activeGoal.stats.checkpoint}</span>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                        key={activeGoal.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="h-full flex flex-col justify-between gap-6 md:gap-0"
                    >
                        <div className="hidden sm:flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-8 gap-4 md:gap-6">
                            <div>
                                <div className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-2">Current Objective</div>
                                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight">{activeGoal.title}</div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                <div className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Status</div>
                                <div className="px-3 py-1.5 rounded-full bg-secondary text-foreground text-xs font-bold border border-border inline-block shadow-sm">
                                    {activeGoal.status}
                                </div>
                                </div>
                            </div>
                        </div>

                        {/* Consistency Chart */}
                        <div className="hidden sm:flex h-48 sm:h-56 md:h-64 w-full bg-gradient-to-b from-foreground/[0.02] to-transparent rounded-2xl border border-border relative overflow-hidden mb-6 md:mb-8 p-5 sm:p-6 flex-col justify-end">
                            <div className="absolute top-5 left-5 text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                                {activeGoal.chartLabel} (Last 12 Days)
                            </div>
                            
                            <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-32 sm:h-40 w-full mt-8">
                                {activeGoal.chartData.map((value, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2 flex-1 h-full justify-end group">
                                        <motion.div 
                                            initial={{ height: 0 }}
                                            animate={{ height: `${value}%` }}
                                            transition={{ delay: 0.1 * i, duration: 0.5, ease: "easeOut" }}
                                            className={`w-full rounded-t-sm transition-all duration-300 ${value === 0 ? "h-[2px] bg-border" : "bg-primary group-hover:bg-primary/80"}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                            <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors group/card">
                                <div className="flex items-center gap-2 mb-2 text-muted-foreground text-xs font-bold uppercase tracking-wider group-hover/card:text-foreground transition-colors">
                                <Shield className="w-4 h-4" /> Stake At Risk
                                </div>
                                <div className="text-xl sm:text-2xl font-bold text-foreground">{activeGoal.stats.stake}</div>
                                <div className="text-xs text-muted-foreground mt-1">If you quit today</div>
                            </div>
                            <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors group/card">
                                <div className="flex items-center gap-2 mb-2 text-muted-foreground text-xs font-bold uppercase tracking-wider group-hover/card:text-foreground transition-colors">
                                <TrendingUp className="w-4 h-4" /> Accountability Partner
                                </div>
                                <div className="text-xl sm:text-2xl font-bold text-foreground truncate" title={activeGoal.stats.partner}>{activeGoal.stats.partner}</div>
                                <div className="text-xs text-muted-foreground mt-1">Verifies your progress</div>
                            </div>
                            <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors group/card">
                                <div className="flex items-center gap-2 mb-2 text-muted-foreground text-xs font-bold uppercase tracking-wider group-hover/card:text-foreground transition-colors">
                                <Target className="w-4 h-4" /> Next Checkpoint
                                </div>
                                <div className="text-xl sm:text-2xl font-bold text-foreground truncate" title={activeGoal.stats.checkpoint}>{activeGoal.stats.checkpoint}</div>
                                <div className="text-xs text-muted-foreground mt-1">Due in 2 days</div>
                            </div>
                        </div>
                    </motion.div>
                  </AnimatePresence>
              </div>

              {/* Floating Notifications - Animated Transition */}
              <AnimatePresence mode="wait">
                <motion.div 
                    key={activeGoal.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute top-[20%] right-[5%] bg-popover p-4 rounded-xl shadow-2xl border border-border w-auto z-20 hidden md:block"
                >
                    <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground shrink-0">
                            <activeGoal.notifications.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-foreground text-sm font-bold">{activeGoal.notifications.title}</div>
                            <div className="text-muted-foreground text-xs">{activeGoal.notifications.subtitle}</div>
                        </div>
                    </div>
                </motion.div>
              </AnimatePresence>
           </div>
        </motion.div>
      </div>
    </AuroraBackground>
  )
}
