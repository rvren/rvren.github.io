import { AnimatePresence, motion } from "framer-motion";
import { calm } from "@/lib/go";
import { cn } from "@/lib/utils";

/** One line of text that rolls over from what it said to what it says. */
export function Say({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("grid", className)}>
      <AnimatePresence initial={false}>
        <motion.span
          key={children}
          initial={{ opacity: 0, y: "0.45em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-0.45em" }}
          transition={{ duration: calm() ? 0 : 0.34, ease: [0.2, 0.7, 0.1, 1] }}
          className="[grid-area:1/1]"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}
