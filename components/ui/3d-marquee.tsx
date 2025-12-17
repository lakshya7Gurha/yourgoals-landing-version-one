"use client";

import { cn } from "@/lib/utils";

// Realistic finished goals across different domains
const finishedGoals = [
  // Tech & Learning
  { goal: "Completed CS50 Harvard Course", user: "Rahul K.", stake: "💰 ₹5,000" },
  { goal: "Built a full-stack app with Next.js", user: "Priya S.", stake: "😈 vs. Ex-cofounder" },
  { goal: "Passed AWS Solutions Architect exam", user: "Meera J.", stake: "👨‍👩‍👦 Dad's ₹10k" },
  { goal: "Finished 100 Days of Code challenge", user: "Sneha P.", stake: "📢 Twitter thread" },
  { goal: "Learned Python from scratch", user: "Arjun M.", stake: "🎲 1v1 bet" },
  { goal: "Mastered React and TypeScript", user: "Kunal S.", stake: "💰 ₹8,000" },
  
  // Fitness & Health
  { goal: "Ran my first half marathon", user: "Vikram T.", stake: "📈 ₹500→₹8,000" },
  { goal: "Lost 15kg in 6 months", user: "Amit S.", stake: "👊 Gym buddy group" },
  { goal: "75 Hard Challenge completed", user: "Pooja D.", stake: "👥 Coach verifies" },
  { goal: "Quit smoking after 8 years", user: "Karthik V.", stake: "💰 ₹15,000" },
  { goal: "Completed Couch to 5K program", user: "Neha G.", stake: "🎁 Friend gets ₹3k" },
  { goal: "Did 100 pushups daily for 30 days", user: "Sanjay M.", stake: "📢 Instagram story" },
  
  // Creative & Content
  { goal: "Wrote and published my first book", user: "Ananya R.", stake: "⏰ Future-self letter" },
  { goal: "Started YouTube channel, hit 10K subs", user: "Rohan L.", stake: "📢 LinkedIn post" },
  { goal: "Launched my podcast, 50 episodes", user: "Kavya M.", stake: "🎓 Mentor watches" },
  { goal: "Completed 30 days of journaling", user: "Ishaan K.", stake: "👥 Partner verifies" },
  { goal: "Drew something every day for 100 days", user: "Aisha T.", stake: "🎁 Art supplies fund" },
  { goal: "Learned guitar, played first song", user: "Nikhil P.", stake: "😈 vs. Roommate" },
  
  // Career & Business
  { goal: "Got promoted to Senior Engineer", user: "Tanvi R.", stake: "💰 ₹12,000" },
  { goal: "Launched my Shopify store", user: "Varun N.", stake: "😈 Prove family wrong" },
  { goal: "Completed MBA entrance prep", user: "Aditya B.", stake: "👊 Study group" },
  { goal: "Freelanced my first $1000 month", user: "Simran P.", stake: "🎁 Mom gets spa day" },
  { goal: "Cleared CA Final on first attempt", user: "Deepak J.", stake: "🎓 Sir's guidance" },
  { goal: "Got into IIM Bangalore", user: "Prateek S.", stake: "💰 ₹25,000" },
  
  // Habits & Lifestyle
  { goal: "30 days no social media", user: "Jay M.", stake: "📈 Progressive stakes" },
  { goal: "Woke up at 5AM for 60 days", user: "Dev P.", stake: "💰 ₹6,000" },
  { goal: "Meditated daily for 90 days", user: "Tara S.", stake: "👥 App tracks" },
  { goal: "Read 52 books in a year", user: "Ravi M.", stake: "📢 Goodreads public" },
  { goal: "Learned to cook 30 new recipes", user: "Nisha K.", stake: "🎁 Sister judges" },
  { goal: "Completed Duolingo Spanish tree", user: "Mohit R.", stake: "🎲 vs. Brother" },
];

export const ThreeDMarquee = ({
  className,
}: {
  images?: string[];
  className?: string;
}) => {
  // Split goals into 4 columns (8 items each for 32 total)
  const col1 = finishedGoals.slice(0, 8);
  const col2 = finishedGoals.slice(8, 16);
  const col3 = finishedGoals.slice(16, 24);
  const col4 = finishedGoals.slice(24, 32);

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="flex h-full w-full items-center justify-center">
        <div 
          className="shrink-0"
          style={{
            width: "2200px",
            height: "2200px",
            transform: "scale(0.55)",
          }}
        >
          <div
            style={{
              transform: "rotateX(55deg) rotateY(0deg) rotateZ(-45deg)",
              transformStyle: "preserve-3d",
            }}
            className="relative grid h-full w-full origin-center grid-cols-4 gap-6"
          >
            {/* Column 1 - moves up */}
            <div className="flex flex-col gap-6 animate-marquee-up">
              {col1.map((item, i) => <GoalCard key={`c1a-${i}`} {...item} />)}
              {col1.map((item, i) => <GoalCard key={`c1b-${i}`} {...item} />)}
            </div>
            
            {/* Column 2 - moves down */}
            <div className="flex flex-col gap-6 animate-marquee-down">
              {col2.map((item, i) => <GoalCard key={`c2a-${i}`} {...item} />)}
              {col2.map((item, i) => <GoalCard key={`c2b-${i}`} {...item} />)}
            </div>
            
            {/* Column 3 - moves up */}
            <div className="flex flex-col gap-6 animate-marquee-up" style={{ animationDuration: '35s' }}>
              {col3.map((item, i) => <GoalCard key={`c3a-${i}`} {...item} />)}
              {col3.map((item, i) => <GoalCard key={`c3b-${i}`} {...item} />)}
            </div>
            
            {/* Column 4 - moves down */}
            <div className="flex flex-col gap-6 animate-marquee-down" style={{ animationDuration: '40s' }}>
              {col4.map((item, i) => <GoalCard key={`c4a-${i}`} {...item} />)}
              {col4.map((item, i) => <GoalCard key={`c4b-${i}`} {...item} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GoalCard = ({ goal, user, stake }: {
  goal: string;
  user: string;
  stake: string;
}) => {
  return (
    <div 
      className="w-[320px] p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 shrink-0"
      style={{
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-emerald-600 text-sm">✓</span>
        <span className="text-xs font-medium uppercase tracking-wider text-emerald-600/80">Completed</span>
      </div>
      
      {/* Goal */}
      <h4 className="text-base font-semibold text-white leading-tight mb-4">{goal}</h4>
      
      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
        <span className="text-sm text-neutral-400">{user}</span>
        <span className="text-xs text-neutral-500">{stake}</span>
      </div>
    </div>
  );
};
