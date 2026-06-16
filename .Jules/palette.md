## 2024-06-16 - Accessible Animations with Framer Motion
**Learning:** Using `useReducedMotion` from framer-motion is an excellent pattern for accessibility. It allows keeping semantic structure while respecting user preferences for reduced motion. Fallbacks to simple opacity transitions or no transition work best for reduced motion.
**Action:** Always wrap framer-motion variants with a check for `prefersReducedMotion` to ensure compliance.
