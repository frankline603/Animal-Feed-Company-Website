import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

export function ScrollToTopButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Track scroll position to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 400px
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <div 
            className="flex flex-col items-center gap-1 cursor-pointer group"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
            }}
          >
            <div className="bg-[var(--farm-green)] hover:bg-[var(--farm-green-dark)] text-white rounded-full p-4 shadow-2xl transition-colors">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronUp className="w-6 h-6" />
              </motion.div>
            </div>
            <span className="text-xs font-medium text-[var(--farm-green)] bg-white px-3 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              Back to Top
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
