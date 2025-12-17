"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const TextHoverEffect = ({
  text,
  duration = 0.15,
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientRef = useRef<SVGRadialGradientElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  
  const cx = useMotionValue(50);
  const cy = useMotionValue(50);
  
  const springConfig = { damping: 50, stiffness: 300 };
  const cxSpring = useSpring(cx, springConfig);
  const cySpring = useSpring(cy, springConfig);

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      cx.set(cxPercentage);
      cy.set(cyPercentage);
    }
  }, [cursor, cx, cy]);

  useEffect(() => {
    if (gradientRef.current) {
      const unsubscribeCx = cxSpring.on("change", (latest) => {
        if (gradientRef.current) {
          gradientRef.current.setAttribute("cx", `${latest}%`);
        }
      });
      const unsubscribeCy = cySpring.on("change", (latest) => {
        if (gradientRef.current) {
          gradientRef.current.setAttribute("cy", `${latest}%`);
        }
      });
      return () => {
        unsubscribeCx();
        unsubscribeCy();
      };
    }
  }, [cxSpring, cySpring]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 1000 300"
      preserveAspectRatio="xMidYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#eab308" />
              <stop offset="25%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="75%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </>
          )}
        </linearGradient>

        <radialGradient
          ref={gradientRef}
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          cx="50%"
          cy="50%"
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>
      
      <text
        x="50%"
        y="98%"
        textAnchor="middle"
        dominantBaseline="alphabetic"
        strokeWidth="0.8"
        fontSize="200"
        className="fill-transparent stroke-foreground/20 font-[helvetica] font-bold dark:stroke-foreground/30"
        style={{ opacity: hovered ? 0.7 : 0 }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="98%"
        textAnchor="middle"
        dominantBaseline="alphabetic"
        strokeWidth="0.8"
        fontSize="200"
        className="fill-transparent stroke-foreground/20 font-[helvetica] font-bold dark:stroke-foreground/30"
        initial={{ strokeDashoffset: 2500, strokeDasharray: 2500 }}
        animate={{
          strokeDashoffset: 0,
          strokeDasharray: 2500,
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="98%"
        textAnchor="middle"
        dominantBaseline="alphabetic"
        stroke="url(#textGradient)"
        strokeWidth="0.8"
        fontSize="200"
        mask="url(#textMask)"
        className="fill-transparent font-[helvetica] font-bold"
      >
        {text}
      </text>
    </svg>
  );
};
