// src/components/RouteWipe.tsx
import { AnimatePresence, motion } from "framer-motion";

export default function RouteWipe({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="route-wipe"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0, originX: 1 }}
          transition={{ duration: 0.45, ease: [0.85, 0, 0.15, 1] }}
        >
          {/* Optional inner shine/gradient to make it feel premium */}
          <motion.div
            className="route-wipe-shine"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
