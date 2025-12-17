"use client";
import { motion } from "framer-motion";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

const testimonials = [
  // Tech & Engineering
  {
    task: "Completed CS50 Harvard Course",
    time: "in 12 weeks",
    name: "Arjun M.",
    role: "Backend Engineer",
    stakeType: "💰 Money Stakes",
    stakeValue: "₹8,000",
  },
  {
    task: "Built and shipped my SaaS MVP",
    time: "in 30 days",
    name: "Priya S.",
    role: "Solo Founder",
    stakeType: "😈 Rival Stakes",
    stakeValue: "vs. Ex-cofounder",
  },
  {
    task: "Passed AWS Solutions Architect",
    time: "in 45 days",
    name: "Rahul K.",
    role: "DevOps Engineer",
    stakeType: "👥 Friend Accountability",
    stakeValue: "Manager verifies",
  },
  // Creative & Content
  {
    task: "Launched YouTube, hit 10K subs",
    time: "in 8 months",
    name: "Meera J.",
    role: "Content Creator",
    stakeType: "🎲 1v1 Competitive",
    stakeValue: "vs. Best friend",
  },
  {
    task: "Wrote and published my first novel",
    time: "in 6 months",
    name: "Kavya M.",
    role: "Copywriter",
    stakeType: "⏰ Future-Self",
    stakeValue: "Letter to myself",
  },
  {
    task: "Completed 365 days of photography",
    time: "1 photo daily",
    name: "Rohan L.",
    role: "Graphic Designer",
    stakeType: "📢 Social Stakes",
    stakeValue: "Instagram public",
  },
  // Health & Fitness
  {
    task: "Ran my first full marathon",
    time: "in 6 months",
    name: "Vikram T.",
    role: "Investment Banker",
    stakeType: "📈 Progressive Stakes",
    stakeValue: "₹500 → ₹12,000",
  },
  {
    task: "Lost 20kg, transformed my body",
    time: "in 8 months",
    name: "Amit S.",
    role: "Chartered Accountant",
    stakeType: "👊 Squad Stakes",
    stakeValue: "5 friends together",
  },
  {
    task: "Quit smoking after 10 years",
    time: "1 year clean now",
    name: "Karthik V.",
    role: "Sales Director",
    stakeType: "👨‍👩‍👦 Parents Hold Money",
    stakeValue: "Dad's ₹20,000",
  },
  // Education & Career
  {
    task: "Cleared CA Final on first attempt",
    time: "in 18 months",
    name: "Sneha P.",
    role: "CA Student",
    stakeType: "🎓 Mentor Stakes",
    stakeValue: "Sir watches progress",
  },
  {
    task: "Got into IIM Ahmedabad",
    time: "CAT prep in 8 months",
    name: "Varun N.",
    role: "IT Consultant",
    stakeType: "💰 Money Stakes",
    stakeValue: "₹25,000",
  },
  {
    task: "Completed UPSC Prelims",
    time: "in 14 months",
    name: "Ananya R.",
    role: "UPSC Aspirant",
    stakeType: "👥 Study Group",
    stakeValue: "4 aspirants together",
  },
  // Business & Entrepreneurship
  {
    task: "First ₹1 Lakh month freelancing",
    time: "in 6 months",
    name: "Ishaan K.",
    role: "UI/UX Designer",
    stakeType: "🎁 Reward a Friend",
    stakeValue: "Friend gets ₹10k",
  },
  {
    task: "Launched D2C brand, 500 orders",
    time: "in 4 months",
    name: "Tanvi R.",
    role: "MBA Graduate",
    stakeType: "😈 Rival Stakes",
    stakeValue: "vs. Batchmate",
  },
  // Personal Development
  {
    task: "Read 52 books in a year",
    time: "1 book per week",
    name: "Dev P.",
    role: "Product Manager",
    stakeType: "📢 Social Stakes",
    stakeValue: "Goodreads public",
  },
  {
    task: "Learned Spanish to B2 level",
    time: "in 10 months",
    name: "Nisha K.",
    role: "HR Manager",
    stakeType: "🎲 1v1 Competitive",
    stakeValue: "vs. Husband",
  },
];

const stats = [
  { value: "78%", label: "Checkpoint Completion Rate" },
  { value: "4.2x", label: "Higher Motivation after Week 2" },
  { value: "40%", label: "Goal Completion (vs 8% avg)" },
  { value: "92%", label: "Said 'First time I finished'" }
];


export const Results = () => {
  // Split testimonials into two rows
  const row1Items = testimonials.slice(0, 8);
  const row2Items = testimonials.slice(8, 16);

  return (
    <section id="results" className="py-16 md:py-24 bg-neutral-950 text-white relative overflow-hidden min-h-[700px] md:min-h-[800px]">
      {/* 3D Marquee Background - Finished Goals */}
      <ThreeDMarquee />
      
      {/* Dark overlay to make content readable */}
      <div className="absolute inset-0 bg-neutral-950/70" />
      
      {/* Gradient overlays for fade effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/50 to-neutral-950" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-xs font-mono tracking-[0.3em] text-white/50 uppercase mb-4">Real Results In Offline Mode</h2>
          <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">What People Actually Finished</h3>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto">
            Not promises. Not plans. Actual completed goals from real users.
          </p>
        </motion.div>

        {/* Testimonial Marquee */}
        <div className="relative mb-16 md:mb-20 overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-neutral-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-neutral-950 to-transparent z-10" />
          
          {/* Row 1 - CSS animation for smooth infinite scroll */}
          <div className="flex mb-6 animate-marquee-left">
            <div className="flex gap-6 shrink-0">
              {row1Items.map((item, i) => (
                <TestimonialCard key={`r1a-${i}`} {...item} />
              ))}
            </div>
            <div className="flex gap-6 shrink-0 ml-6">
              {row1Items.map((item, i) => (
                <TestimonialCard key={`r1b-${i}`} {...item} />
              ))}
            </div>
          </div>
          
          {/* Row 2 - CSS animation for smooth infinite scroll (reverse) */}
          <div className="flex animate-marquee-right">
            <div className="flex gap-6 shrink-0">
              {row2Items.map((item, i) => (
                <TestimonialCard key={`r2a-${i}`} {...item} />
              ))}
            </div>
            <div className="flex gap-6 shrink-0 ml-6">
              {row2Items.map((item, i) => (
                <TestimonialCard key={`r2b-${i}`} {...item} />
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/60 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ task, time, name, role, stakeType, stakeValue }: {
  task: string;
  time: string;
  name: string;
  role: string;
  stakeType: string;
  stakeValue: string;
}) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[320px] p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
      {/* Completed badge */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-emerald-600 text-base">✓</span>
        <span className="text-xs font-medium uppercase tracking-wider text-emerald-600/80">Completed</span>
      </div>
      
      {/* Task */}
      <h4 className="text-lg font-bold text-white mb-1">{task}</h4>
      <p className="text-white/60 text-sm mb-4">{time}</p>
      
      {/* User & Stake */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div>
          <p className="text-sm font-medium text-white">{name}</p>
          <p className="text-xs text-white/50">{role}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-white/50">{stakeType}</p>
          <p className="text-sm font-medium text-white/80">{stakeValue}</p>
        </div>
      </div>
    </div>
  );
};

