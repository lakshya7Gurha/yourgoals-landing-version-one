"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "crisis", label: "Crisis" },
  { id: "features", label: "Features" },
  { id: "results", label: "Results" },
  { id: "how-it-works", label: "Process" },
  { id: "comparison", label: "Compare" },
  { id: "faq", label: "FAQ" },
  { id: "cta", label: "Join" },
];

export const MobileSectionNav = () => {
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root: null,
        threshold: [0.1, 0.25, 0.5],
        rootMargin: "0px 0px -30% 0px",
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentIndex = sections.findIndex((s) => s.id === activeId);
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const atEnd = safeIndex === sections.length - 1;
  const nextIndex = atEnd ? 0 : safeIndex + 1;
  const targetId = sections[nextIndex]?.id ?? sections[0].id;
  const targetLabel = atEnd ? "Back to top" : `Next: ${sections[nextIndex]?.label ?? sections[0].label}`;

  const handleClick = () => {
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Optimistically update label so it doesn't appear stuck mid-scroll
      setActiveId(targetId);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:hidden z-50">
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary text-primary-foreground",
          "shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-200",
          "px-4 py-3 text-sm font-semibold backdrop-blur"
        )}
        aria-label={atEnd ? "Back to top" : `Go to ${sections[currentIndex + 1]?.label ?? "next section"}`}
      >
        <span className="truncate max-w-[120px]">{targetLabel}</span>
        {atEnd ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
      </button>
    </div>
  );
};
