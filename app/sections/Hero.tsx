"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  // Animation variants
  const imageVariants = {
    hidden: { scale: prefersReducedMotion ? 1 : 0.97, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1.0, ease: "easeOut" as const }
    }
  };

  const cubicBezierEase = [0.22, 1, 0.36, 1] as const;

  const textVariantsLeft = {
    hidden: { x: prefersReducedMotion ? 0 : -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.9, delay: 0.2, ease: cubicBezierEase }
    }
  };

  const textVariantsRight = {
    hidden: { x: prefersReducedMotion ? 0 : 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.9, delay: 0.2, ease: cubicBezierEase }
    }
  };

  const taglineVariants = {
    hidden: { y: prefersReducedMotion ? 0 : 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, delay: 0.5 }
    }
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden flex flex-col justify-center items-center pt-24 pb-12" id="main-content">
      {/* Decorative text */}
      <div className="absolute top-32 w-full flex justify-between px-8 z-10 pointer-events-none">
        <span className="uppercase tracking-widest text-[var(--color-muted)] text-xs font-semibold">
          Crafting award-winning digital solutions
        </span>
        <span className="uppercase tracking-widest text-[var(--color-muted)] text-xs font-semibold hidden md:block">
          Award winning agency
        </span>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 flex flex-col items-center flex-grow justify-center">

        {/* Main Hero Image Area */}
        <div className="relative w-full max-w-[860px] flex flex-col items-center">
          <motion.div
            className="w-full aspect-video rounded-b-[24px] overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-300 shadow-2xl z-10 relative"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
            role="img"
            aria-label="AuraDevs digital showcase placeholder"
          >
            {/* Placeholder for actual image - using a subtle pattern/gradient for now */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>
          </motion.div>

          {/* Large Background Text */}
          <div className="absolute -bottom-16 md:-bottom-24 w-full flex justify-between items-end px-4 md:px-0 z-0 pointer-events-none select-none">
            <motion.h1
              className="font-display font-black text-neutral-900 text-[clamp(80px,12vw,160px)] tracking-[-0.03em] leading-[0.85] m-0"
              initial="hidden"
              animate="visible"
              variants={textVariantsLeft}
              aria-hidden="true"
            >
              AURA
            </motion.h1>
            <motion.h1
              className="font-display font-black text-neutral-900 text-[clamp(80px,12vw,160px)] tracking-[-0.03em] leading-[0.85] m-0 text-right"
              initial="hidden"
              animate="visible"
              variants={textVariantsRight}
              aria-hidden="true"
            >
              DEVS
            </motion.h1>
          </div>
        </div>

        {/* Tagline */}
        <motion.div
          className="mt-24 md:mt-32 text-center z-20 px-4"
          initial="hidden"
          animate="visible"
          variants={taglineVariants}
        >
          <h2 className="text-2xl md:text-4xl lg:text-5xl text-neutral-900">
            <span className="font-sans font-medium block md:inline">Where Strategy Meets </span>
            <span className="font-serif italic text-[var(--color-brand-orange)] block md:inline mt-2 md:mt-0">Aesthetics.</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
