"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollAssembleText } from "@/components/ui/text-scroll-animation";

const subscribeWidth = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const getIsSmall = () => window.innerWidth < 640;
const getIsSmallServer = () => false;

export function SaleScroll() {
  const target = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const small = useSyncExternalStore(subscribeWidth, getIsSmall, getIsSmallServer);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });

  // Letters land one line after another, then the details fade up.
  const spread = small ? 22 : 50;
  // Function form keeps this on the JS side. The array form gets handed to the
  // browser's native ScrollTimeline, which tracks the whole page, not this section.
  const reveal = (v: number) => Math.min(1, Math.max(0, (v - 0.5) / 0.15));
  const detailsOpacity = useTransform(scrollYProgress, (v) => reveal(v));
  const detailsY = useTransform(scrollYProgress, (v) => (1 - reveal(v)) * 24);
  const done = useTransform(scrollYProgress, () => 1);
  const progress = reduce ? done : scrollYProgress;

  return (
    <section ref={target} className="merch-sale relative w-full" style={{ height: reduce ? "auto" : "240vh", background: "#0A0A0A", color: "#F2EFE7" }}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-center px-6">
        <div className="w-full max-w-[1400px] mx-auto">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.3em] mb-6" style={{ color: "#FF5A1F" }}>Nov 27 to Dec 1</p>
          <ScrollAssembleText text="Black Friday" progress={progress} range={[0, 0.3]} spread={spread} className="merch-sale-word font-extrabold leading-[0.85] tracking-tighter" style={{ color: "#F2EFE7" }} />
          <ScrollAssembleText text="Cyber Monday" progress={progress} range={[0.08, 0.4]} spread={spread} className="merch-sale-word font-extrabold leading-[0.85] tracking-tighter" style={{ color: "#FF5A1F" }} />
          <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <ScrollAssembleText as="p" text="Up to 33% off" progress={progress} range={[0.18, 0.5]} spread={spread} className="merch-sale-off font-extrabold leading-none tracking-tighter" style={{ color: "#F2EFE7" }} />
            <motion.div className="flex flex-col gap-4 sm:items-end sm:text-right" style={reduce ? undefined : { opacity: detailsOpacity, y: detailsY }}>
              <p className="text-lg leading-8 max-w-sm" style={{ color: "rgba(242,239,231,.75)" }}>Shorts 33% off. Beanies 27% off. Hoodies 25% off. Snapbacks 20% off. Prices already marked down, no code needed.</p>
              <a href="#rail" className="inline-flex items-center gap-2 self-start sm:self-end rounded-full px-7 py-3.5 text-sm font-bold" style={{ background: "#FF5A1F", color: "#0A0A0A" }}>Shop the sale <ArrowRight className="w-4 h-4" /></a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SaleScroll;
