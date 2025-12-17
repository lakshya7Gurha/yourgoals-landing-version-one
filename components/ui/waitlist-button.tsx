"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";

interface WaitlistButtonProps {
  variant?: "primary" | "secondary" | "amber";
  size?: "sm" | "md" | "lg";
  className?: string;
  showCounter?: boolean;
  showTimer?: boolean;
  count?: number;
  launchDate?: Date;
}

// Minimalist avatars (using hosted SVGs)
const avatars = [
  { initials: "JD", url: "https://api.dicebear.com/8.x/thumbs/svg?seed=JD&backgroundColor=b6e3f4" },
  { initials: "SM", url: "https://api.dicebear.com/8.x/thumbs/svg?seed=SM&backgroundColor=c0aede" },
  { initials: "AK", url: "https://api.dicebear.com/8.x/thumbs/svg?seed=AK&backgroundColor=d1d4f9" },
  { initials: "RL", url: "https://api.dicebear.com/8.x/thumbs/svg?seed=RL&backgroundColor=f8e8a0" },
  { initials: "MJ", url: "https://api.dicebear.com/8.x/thumbs/svg?seed=MJ&backgroundColor=ffd5dc" },
];

// Default launch date - created outside component to prevent re-creation
const DEFAULT_LAUNCH_DATE = new Date("2026-01-01T00:00:00");

export const WaitlistButton = ({
  variant = "primary",
  size = "lg",
  className = "",
  showCounter = true,
  showTimer = true,
  count = 112,
  launchDate,
}: WaitlistButtonProps) => {
  const [open, setOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    profile: "",
    platform: "LinkedIn",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const WEBHOOK =
    process.env.NEXT_PUBLIC_WAITLIST_WEBHOOK ||
    "https://script.google.com/macros/s/AKfycbz_RbL09dX5us3OeiNTh8t88PI2q9hcLclDIiBWgQlrH4d2AljcIYgdWsbANAzljdxwgg/exec";

  useEffect(() => {
    setMounted(true);
  }, []);

  // Memoize launch date to prevent re-creation on every render
  const targetDate = useMemo(() => {
    return launchDate || DEFAULT_LAUNCH_DATE;
  }, [launchDate]);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Only run timer if showTimer is true
    if (!showTimer) return;

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const launch = targetDate.getTime();
      const difference = launch - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        // If countdown has ended, set to zeros
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate, showTimer]);

  const variantStyles = {
    primary: "bg-foreground hover:bg-foreground/90 text-background",
    secondary: "bg-secondary hover:bg-secondary/80 text-secondary-foreground",
    amber: "bg-foreground hover:bg-foreground/90 text-background",
  };

  const sizeStyles = {
    sm: "text-xs sm:text-sm px-5 py-2.5",
    md: "text-sm sm:text-base px-6 py-3",
    lg: "text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4",
  };

  const primaryLabel = joined ? "Thank you for joining 😊" : showTimer ? "Join to become your best version" : "Join Waitlist";

  const fireConfetti = () => {
    if (typeof window === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.zIndex = "9999";
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      r: Math.random() * 6 + 2,
      c: `hsl(${Math.random() * 360},90%,60%)`,
      s: Math.random() * 3 + 2,
      w: Math.random() * 6 - 3,
    }));

    const start = performance.now();
    const draw = () => {
      const elapsed = performance.now() - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confetti.forEach((p) => {
        p.y += p.s;
        p.x += p.w;
        if (p.y > canvas.height) p.y = -10;
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
      });
      if (elapsed < 5000) {
        requestAnimationFrame(draw);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(draw);
  };

  return (
    <>
      <div className="flex flex-col items-center gap-3">
        {/* Countdown Timer - only show if showTimer is true */}
        {showTimer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-1"
          >
            <span className="font-medium">Launching in</span>
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <span>{timeLeft.days}</span>
              <span className="text-muted-foreground font-normal">days</span>
              <span>{timeLeft.hours}</span>
              <span className="text-muted-foreground font-normal">hr</span>
              <span>{timeLeft.minutes}</span>
              <span className="text-muted-foreground font-normal">min</span>
              <span>{timeLeft.seconds}</span>
              <span className="text-muted-foreground font-normal">sec</span>
            </div>
          </motion.div>
        )}

        <Button
          size={size}
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
          className={`${variantStyles[variant]} ${sizeStyles[size]} ${className} rounded-full font-semibold border border-foreground transition-all hover:scale-[1.02] active:scale-[0.98] group`}
        >
          <span className="flex items-center gap-2">
            {primaryLabel}
            {!joined && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
          </span>
        </Button>

        {showCounter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mt-1 px-1"
          >
            {/* Minimalist profile icons */}
            <div className="flex items-center -space-x-2">
              {avatars.map((avatar, i) => (
                <div
                  key={avatar.initials}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-background shadow-sm"
                  style={{ zIndex: avatars.length - i }}
                >
                  <img
                    src={avatar.url}
                    alt={avatar.initials}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            
            <span className="text-xs sm:text-sm text-muted-foreground leading-tight">
              <span className="font-semibold text-foreground">{count}</span> are about to become their best version
            </span>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-1">Join the waitlist</p>
                <h3 className="text-xl font-bold text-foreground leading-snug">Finishers only. No procrastinators.</h3>
                <p className="text-sm text-muted-foreground mt-1">“Small commitments. Big consequences. We’ll keep you honest.”</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form
              className="space-y-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setSubmitError(null);
                setSubmitting(true);
                try {
                  await fetch(WEBHOOK, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "text/plain" },
                    body: JSON.stringify({
                      name: formState.name.trim(),
                      email: formState.email.trim(),
                      profile: formState.profile.trim(),
                      platform: formState.platform,
                      source: "waitlist-popup",
                    }),
                  });
                  setSubmitted(true);
                  setJoined(true);
                  fireConfetti();
                  setTimeout(() => {
                    setOpen(false);
                    setSubmitted(false);
                    setFormState({ name: "", email: "", profile: "", platform: "LinkedIn" });
                  }, 5000);
                } catch (err) {
                  setSubmitError("Could not submit. Please try again.");
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {!submitted ? (
                <>
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wide text-muted-foreground">Name</label>
                    <input
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="Alex Chen"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wide text-muted-foreground">Email</label>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wide text-muted-foreground">Public profile link</label>
                    <input
                      required
                      value={formState.profile}
                      onChange={(e) => setFormState({ ...formState, profile: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="e.g. LinkedIn, X/Twitter, Instagram, WhatsApp No., Telegram, etc."
                    />
                  </div>

                  <div className="rounded-lg border border-border/60 bg-secondary/30 px-3 py-2 text-xs text-muted-foreground">
                    “We only accept people serious about finishing. Add a real profile so you will be our first priority.”
                  </div>

                  {submitError && (
                    <div className="text-xs text-red-400">{submitError}</div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-primary text-primary-foreground font-semibold py-3 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Submitting..." : "Join Waitlist"}
                  </button>
                </>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/10 p-5 text-center">
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="animate-pulse opacity-70 blur-3xl absolute -inset-10 bg-gradient-to-br from-primary/30 via-primary/10 to-primary/20" />
                  </div>
                  <div className="relative space-y-2">
                    <div className="text-sm font-semibold text-primary">You’re in!</div>
                    <div className="text-xs text-muted-foreground">We’ll email you once your spot is ready.</div>
                    <div className="flex justify-center gap-2 text-lg">
                      <span>🎉</span><span>✨</span><span>🚀</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        setSubmitted(false);
                        setFormState({ name: "", email: "", profile: "", platform: "LinkedIn" });
                      }}
                      className="mt-2 w-full rounded-full bg-primary text-primary-foreground font-semibold py-2.5 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
