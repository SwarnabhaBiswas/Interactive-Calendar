import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useRef } from "react";
import { useStore } from "../store/useStore";

export default function FlipWrapper({ children, flipKey, direction, onNext, onPrev }) {
  const { theme } = useStore();
  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const [isFlipping, setIsFlipping] = useState(false);
  
  const isDark = theme.mode === "dark";
  const smoothX = useSpring(x, { stiffness: 100, damping: 20 });
  
  // 3D Tilt and Bend - top stays fixed
  const rotateY = useTransform(smoothX, [-300, 0, 300], [-40, 0, 40]);
  const skewX = useTransform(smoothX, [-300, 0, 300], [-10, 0, 10]);
  const scale = useTransform(smoothX, [-300, 0, 300], [0.9, 1, 0.9]);
  const shadowOpacity = useTransform(smoothX, [-300, 0, 300], [0.4, 0, 0.4]);

  const handlePanStart = (event, info) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeY = info.point.y - rect.top;
    const relativeX = info.point.x - rect.left;
    
    // Only activate if pan starts in the bottom 25% of the container
    // and within 25% of either the left or right edge
    const isInBottomZone = relativeY > rect.height * 0.75;
    const isInCornerZone = relativeX < rect.width * 0.25 || relativeX > rect.width * 0.75;

    if (isInBottomZone && isInCornerZone) {
      setIsFlipping(true);
    } else {
      setIsFlipping(false);
    }
  };

  const handlePan = (event, info) => {
    if (!isFlipping) return;
    // Limit drag to a certain extent
    const limit = 250;
    const boundedX = Math.max(-limit, Math.min(limit, info.offset.x));
    x.set(boundedX);
  };

  const handlePanEnd = (event, info) => {
    if (!isFlipping) return;
    if (info.offset.x < -120) {
      onNext();
    } else if (info.offset.x > 120) {
      onPrev();
    }
    x.set(0);
    setIsFlipping(false);
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-visible cursor-grab active:cursor-grabbing perspective-[2000px] ${isFlipping ? "select-none" : ""}`}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={flipKey}
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          style={{ 
            rotateY, 
            skewX,
            scale,
            transformStyle: "preserve-3d",
            transformOrigin: "top center", // STRICTLY FIXED TOP
          }}
          initial={{ 
            rotateX: direction === "next" ? 80 : -80,
            opacity: 0,
            transformOrigin: "top center",
            scale: 0.9
          }}
          animate={{ 
            rotateX: 0,
            opacity: 1,
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 1
            }
          }}
          exit={{ 
            rotateX: direction === "next" ? -100 : 100,
            opacity: 0,
            transformOrigin: "top center",
            scale: 0.9,
            transition: {
              duration: 0.4,
              ease: "easeIn"
            }
          }}
          className="w-full h-full relative z-20"
        >
          {/* Paper Shadow Overlay - Bends with the paper */}
          <motion.div 
            style={{ opacity: shadowOpacity }}
            className="absolute inset-0 bg-black/20 pointer-events-none z-10 rounded-[1.5rem] md:rounded-[2rem] blur-xl"
          />
          
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Visual Cue: Lifted Corner Trigger */}
      <div className="absolute bottom-0 right-0 w-12 h-12 md:w-16 md:h-16 pointer-events-none overflow-hidden rounded-br-[1.5rem] md:rounded-br-[2rem] z-30">
        <motion.div 
          animate={{ 
            rotate: [0, -8, 0],
            scale: [1, 1.05, 1],
            x: [0, -2, 0],
            y: [0, -2, 0]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className={`absolute -bottom-4 -right-4 md:-bottom-5 md:-right-5 w-10 h-10 md:w-14 md:h-14 shadow-[-10px_-10px_20px_rgba(0,0,0,0.1)] border-t border-l border-black/5 rotate-[-45deg] ${isDark ? "bg-slate-900/40 border-white/5" : "bg-white/40 border-black/5"}`}
          style={{ transformOrigin: "center" }}
        >
           <div className={`absolute inset-0 bg-gradient-to-tr ${isDark ? "from-white/5 to-transparent" : "from-black/5 to-transparent"}`} />
        </motion.div>
        <div className={`absolute bottom-1 right-2 md:bottom-2 md:right-4 text-[8px] md:text-[10px] font-bold select-none uppercase tracking-[0.1em] rotate-[-45deg] transition-colors duration-300 ${isDark ? "text-white/40" : "text-gray-700/60"}`}>
          Flip
        </div>
      </div>
    </div>
  );
}