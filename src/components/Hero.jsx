import { useEffect, useRef, useState } from "react";
import { extractTheme } from "../theme/useThemeExtractor";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero({ date, onNext, onPrev }) {
  const imgRef = useRef();
  const [imgError, setImgError] = useState(false);

  // Specific beautiful photos for each month
  const monthPhotoIds = [
    "1446034295857-c39f8844fad4", // Jan
    "1483347756197-71ef80e95f73", // Feb
    "1472214103451-9374bd1c798e", // Mar
    "1441974231531-c6227db76b6e", // Apr
    "1507525428034-b723cf961d3e", // May
    "1500382017468-9049fed747ef", // Jun
    "1472214103451-9374bd1c798e", // Jul
    "1501785888041-af3ef285b470", // Aug
    "1470770841072-f978cf4d019e", // Sep
    "1446034295857-c39f8844fad4", // Oct
    "1439066615861-d1af74d74000", // Nov
    "1472214103451-9374bd1c798e"  // Dec
  ];
  
  const photoId = monthPhotoIds[date.getMonth()];
  const unsplashUrl = `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&h=600&q=80`;
  const fallbackUrl = "/nature.jpg"; // Local image from public folder

  useEffect(() => {
    setImgError(false);
  }, [date]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && !imgError) {
      extractTheme(imgRef.current);
    }
  }, [unsplashUrl, imgError]);

  return (
    <div className="relative h-40 md:h-48 overflow-hidden group select-none rounded-t-[1.5rem] md:rounded-t-[2rem]">
      <AnimatePresence mode="wait">
        <motion.img
          key={photoId + imgError}
          ref={imgRef}
          src={imgError ? fallbackUrl : unsplashUrl}
          initial={{ scale: 1.2, x: "-2%", y: "-2%" }}
          animate={{ 
            scale: 1, 
            x: "0%", 
            y: "0%",
            transition: { duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" }
          }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 w-full h-full object-cover rounded-t-[1.5rem] md:rounded-t-[2rem]"
          onLoad={() => {
            if (!imgError) extractTheme(imgRef.current);
          }}
          onError={() => setImgError(true)}
          crossOrigin="anonymous"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Navigation Controls */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white/40 active:scale-90 z-10"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white/40 active:scale-90 z-10"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
        <div>
          <p className="text-white/70 text-xs font-medium uppercase tracking-widest mb-0.5">
            {format(date, "yyyy")}
          </p>
          <h1 className="text-white text-4xl font-black tracking-tighter">
            {format(date, "MMMM")}
          </h1>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-white/60 text-[10px] italic">
            "Nature always wears the colors of the spirit."
          </p>
        </div>
      </div>
    </div>
  );
}