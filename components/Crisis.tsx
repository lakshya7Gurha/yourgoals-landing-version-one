"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});

// Premium Red & White globe configuration - Dramatic Crisis theme
const globeConfig = {
  pointSize: 4,
  globeColor: "#0a0a0a",
  showAtmosphere: true,
  atmosphereColor: "#dc2626",
  atmosphereAltitude: 0.35,
  emissive: "#450a0a",
  emissiveIntensity: 0.15,
  shininess: 0.95,
  polygonColor: "rgba(255, 255, 255, 0.85)",
  ambientLight: "#ffffff",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#fecaca",
  pointLight: "#ef4444",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 22.3193, lng: 114.1694 },
  autoRotate: true,
  autoRotateSpeed: 0.5,
};

const sampleArcs = [
  { order: 1, startLat: -19.885592, startLng: -43.951191, endLat: -22.9068, endLng: -43.1729, arcAlt: 0.1, color: "#ef4444" },
  { order: 1, startLat: 28.6139, startLng: 77.209, endLat: 3.139, endLng: 101.6869, arcAlt: 0.2, color: "#dc2626" },
  { order: 1, startLat: -19.885592, startLng: -43.951191, endLat: -1.303396, endLng: 36.852443, arcAlt: 0.5, color: "#f87171" },
  { order: 2, startLat: 1.3521, startLng: 103.8198, endLat: 35.6762, endLng: 139.6503, arcAlt: 0.2, color: "#ef4444" },
  { order: 2, startLat: 51.5072, startLng: -0.1276, endLat: 3.139, endLng: 101.6869, arcAlt: 0.3, color: "#dc2626" },
  { order: 2, startLat: -15.785493, startLng: -47.909029, endLat: 36.162809, endLng: -115.119411, arcAlt: 0.3, color: "#f87171" },
  { order: 3, startLat: -33.8688, startLng: 151.2093, endLat: 22.3193, endLng: 114.1694, arcAlt: 0.3, color: "#ef4444" },
  { order: 3, startLat: 21.3099, startLng: -157.8581, endLat: 40.7128, endLng: -74.006, arcAlt: 0.3, color: "#dc2626" },
  { order: 3, startLat: -6.2088, startLng: 106.8456, endLat: 51.5072, endLng: -0.1276, arcAlt: 0.3, color: "#f87171" },
  { order: 4, startLat: 11.986597, startLng: 8.571831, endLat: -15.595412, endLng: -56.05918, arcAlt: 0.5, color: "#ef4444" },
  { order: 4, startLat: -34.6037, startLng: -58.3816, endLat: 22.3193, endLng: 114.1694, arcAlt: 0.7, color: "#dc2626" },
  { order: 4, startLat: 51.5072, startLng: -0.1276, endLat: 48.8566, endLng: -2.3522, arcAlt: 0.1, color: "#f87171" },
  { order: 5, startLat: 14.5995, startLng: 120.9842, endLat: 51.5072, endLng: -0.1276, arcAlt: 0.3, color: "#ef4444" },
  { order: 5, startLat: 1.3521, startLng: 103.8198, endLat: -33.8688, endLng: 151.2093, arcAlt: 0.2, color: "#dc2626" },
  { order: 5, startLat: 34.0522, startLng: -118.2437, endLat: 48.8566, endLng: -2.3522, arcAlt: 0.2, color: "#f87171" },
  { order: 6, startLat: -15.432563, startLng: 28.315853, endLat: 1.094136, endLng: -63.34546, arcAlt: 0.7, color: "#ef4444" },
  { order: 6, startLat: 37.5665, startLng: 126.978, endLat: 35.6762, endLng: 139.6503, arcAlt: 0.1, color: "#dc2626" },
  { order: 6, startLat: 22.3193, startLng: 114.1694, endLat: 51.5072, endLng: -0.1276, arcAlt: 0.3, color: "#f87171" },
  { order: 7, startLat: -19.885592, startLng: -43.951191, endLat: -15.595412, endLng: -56.05918, arcAlt: 0.1, color: "#ef4444" },
  { order: 7, startLat: 48.8566, startLng: -2.3522, endLat: 52.52, endLng: 13.405, arcAlt: 0.1, color: "#dc2626" },
  { order: 7, startLat: 52.52, startLng: 13.405, endLat: 34.0522, endLng: -118.2437, arcAlt: 0.2, color: "#f87171" },
  { order: 8, startLat: -8.833221, startLng: 13.264837, endLat: -33.936138, endLng: 18.436529, arcAlt: 0.2, color: "#ef4444" },
  { order: 8, startLat: 49.2827, startLng: -123.1207, endLat: 52.3676, endLng: 4.9041, arcAlt: 0.2, color: "#dc2626" },
  { order: 8, startLat: 1.3521, startLng: 103.8198, endLat: 40.7128, endLng: -74.006, arcAlt: 0.5, color: "#f87171" },
  { order: 9, startLat: 51.5072, startLng: -0.1276, endLat: 34.0522, endLng: -118.2437, arcAlt: 0.2, color: "#ef4444" },
  { order: 9, startLat: 22.3193, startLng: 114.1694, endLat: -22.9068, endLng: -43.1729, arcAlt: 0.7, color: "#dc2626" },
  { order: 9, startLat: 1.3521, startLng: 103.8198, endLat: -34.6037, endLng: -58.3816, arcAlt: 0.5, color: "#f87171" },
  { order: 10, startLat: -22.9068, startLng: -43.1729, endLat: 28.6139, endLng: 77.209, arcAlt: 0.7, color: "#ef4444" },
  { order: 10, startLat: 34.0522, startLng: -118.2437, endLat: 31.2304, endLng: 121.4737, arcAlt: 0.3, color: "#dc2626" },
  { order: 10, startLat: -6.2088, startLng: 106.8456, endLat: 52.3676, endLng: 4.9041, arcAlt: 0.3, color: "#f87171" },
];

export const Crisis = () => {
  return (
    <section id="crisis" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-red-500 uppercase mb-4"
          >
            The Crisis
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight"
          >
            Why 4.2 Billion People Fail Their Goals
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            Most people fail because they have <span className="font-bold text-foreground">no structured plan</span>, <span className="font-bold text-foreground">nothing at risk if they quit </span>, and <span className="font-bold text-foreground">no one holding them accountable</span>.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center relative">
          {/* Massive Background Glow - Spans entire section */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/2 w-[120%] h-[150%] pointer-events-none">
            <div className="absolute inset-0 bg-red-600/20 blur-[150px] rounded-full" />
            <div className="absolute inset-[10%] bg-red-500/15 blur-[100px] rounded-full" />
            <div className="absolute inset-[25%] bg-white/5 blur-[80px] rounded-full" />
          </div>
          
          <div className="order-2 md:order-1 space-y-6 md:space-y-8 overflow-visible relative z-10">
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg sm:text-2xl md:text-3xl font-bold mb-6 md:mb-12"
            >
              And the results are
            </motion.h4>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {[
                { num: "95", unit: "%", text: "of world's population earns less than 10Lakhs per year" },
                { num: "90", unit: "%", text: "of startups fail within 3 years" },
                { num: "80", unit: "Days", text: "avg. quit time for hustles" },
                { num: "70", unit: "%", text: "of courses never completed" },
                { num: "60", unit: "%", text: "of students procrastinate" },
{ num: "1", unit: "%", text: "owns ~40% of the world’s wealth" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all group"
                >
                  {/* Big Number - contained inside card */}
                  <div className="flex items-baseline gap-1 mb-3 sm:mb-4">
                    <span className="text-4xl sm:text-6xl md:text-7xl font-black text-primary leading-none group-hover:scale-105 transition-transform origin-bottom-left">{item.num}</span>
                    <span className="text-base sm:text-xl md:text-2xl font-bold text-muted-foreground">{item.unit}</span>
                  </div>
                  
                  {/* Description Text */}
                  <p className="text-xs sm:text-base font-medium text-muted-foreground leading-snug">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center items-center relative z-10">
             {/* 3D Interactive Globe */}
             <div className="relative w-full h-[360px] sm:h-[420px] md:h-[500px]">
                {/* Globe Container */}
                <div className="absolute inset-0 z-10">
                  <World data={sampleArcs} globeConfig={globeConfig} />
                </div>
                
                {/* Subtle Inner Glow Ring */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-[230px] h-[230px] sm:w-[280px] sm:h-[280px] md:w-[360px] md:h-[360px] rounded-full" 
                       style={{ boxShadow: "0 0 80px rgba(220, 38, 38, 0.5), 0 0 120px rgba(220, 38, 38, 0.3), inset 0 0 60px rgba(255, 255, 255, 0.05)" }} 
                  />
                </div>
                
                {/* Label */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center whitespace-nowrap z-20"
                >
                  <div className="text-xs font-bold uppercase tracking-widest text-red-400">Live Global Failure Rate</div>
                </motion.div>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}

