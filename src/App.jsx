import { useStore } from "./store/useStore";
import { themes } from "./theme/themes";

import Hero from "./components/Hero";
import CalendarGrid from "./components/CalendarGrid";
import NotesPanel from "./components/NotesPanel";
import AddModal from "./components/AddModal";
import FlipWrapper from "./components/FlipWrapper";

import { addMonths, subMonths, format, parseISO } from "date-fns";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";

import { useRef , useState, useEffect} from "react";

export default function App() {
  const { currentDate, setCurrentDate, theme, setThemeByIndex, themeIndex, notes, deleteNote } = useStore();

  // Safe fallback (prevents crash forever)
  const safeTheme = theme || themes[0];

  useEffect(() => {
    if (!theme) {
      setThemeByIndex(0);
    }
  }, [theme, setThemeByIndex]);

  const ref = useRef();
  const [direction, setDirection] = useState("next");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // MOUSE PARALLAX LOGIC
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [0, 800], [2, -2]), { stiffness: 50, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1200], [-2, 2]), { stiffness: 50, damping: 20 });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleGlobalClick = () => setDropdownOpen(false);
    if (dropdownOpen) {
      window.addEventListener("click", handleGlobalClick);
    }
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [dropdownOpen]);

  const nextMonth = () => {
    console.log("NEXT CLICKED");
    setDirection("next");
    setCurrentDate(addMonths(currentDate, 1));
  };

  const prevMonth = () => {
    setDirection("prev");
    setCurrentDate(subMonths(currentDate, 1));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-all duration-500 p-4 md:p-8 perspective-[1000px]"
      style={{
        background: `linear-gradient(135deg, ${safeTheme.bg}, ${safeTheme.secondary})`,
      }}
    >
      {/* ATMOSPHERIC PARTICLES (Dust Motes) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5 + 0.1
            }}
            animate={{ 
              y: [null, (Math.random() - 0.5) * 100 + "%"],
              x: [null, (Math.random() - 0.5) * 100 + "%"],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
          />
        ))}
      </div>
      {/* HAMBURGER BUTTON */}
      <div className="fixed top-6 left-6 z-[60] flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-3 rounded-2xl shadow-xl transition-all hover:scale-110 active:scale-90"
          style={{ background: safeTheme.card, color: safeTheme.primary }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="font-black text-lg tracking-tight drop-shadow-sm hidden md:block" style={{ color: safeTheme.text }}>
          Notes
        </span>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-80 z-[80] shadow-2xl p-6 overflow-y-auto custom-scrollbar"
              style={{ background: safeTheme.card, color: safeTheme.text }}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black tracking-tight">All Notes</h2>
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {notes.length === 0 ? (
                  <p className="text-center opacity-50 py-12">No notes yet</p>
                ) : (
                  [...notes]
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .map(note => {
                      const isDark = safeTheme.mode === "dark";
                      return (
                        <div 
                          key={note.id} 
                          className={`group relative p-4 rounded-2xl border transition-all duration-300 ${
                            isDark 
                            ? "bg-transparent border-white/10 hover:bg-white/5" 
                            : "bg-black/5 border-black/5 hover:bg-black/10"
                          }`}
                        >
                          {/* Delete Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNote(note.id);
                            }}
                            className="absolute top-2 right-2 p-1 rounded-lg bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>

                          <h3 className={`font-bold text-sm mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                            {note.title}
                          </h3>
                          <p className={`text-xs line-clamp-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                            {note.desc}
                          </p>

                          {/* Tag at right bottom */}
                          <div className="flex justify-end items-center gap-2 mt-3">
                            <span className={`text-[10px] font-bold opacity-50 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                              {format(parseISO(note.date), "MMM d, yyyy")}
                            </span>
                            <div 
                              className="w-2 h-2 rounded-full" 
                              style={{ 
                                background: isDark ? (safeTheme.accent || note.color) : note.color 
                              }} 
                            />
                          </div>
                        </div>
                      );
                    })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* THEME DROPDOWN - Custom Beautiful Menu */}
      <div className="fixed top-6 right-6 z-[100]">
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDropdownOpen(!dropdownOpen);
            }}
            className="flex items-center gap-2 pl-3 pr-2 py-2 md:pl-4 md:pr-3 md:py-3 rounded-2xl text-xs md:text-sm font-bold shadow-xl transition-all hover:scale-105 active:scale-95 min-w-[120px] md:min-w-[160px] justify-between border-2 border-white/10 "
            style={{
              background: safeTheme.card,
              color: safeTheme.text,
            }}
          >
            <span>{safeTheme.name}</span>
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-3 w-64 rounded-[2rem] shadow-2xl overflow-hidden p-2 backdrop-blur-xl border-2 border-white/20"
                style={{ background: safeTheme.card + "EE" }}
              >
                <div className="grid gap-1">
                  {themes.map((t, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setThemeByIndex(i);
                        setDropdownOpen(false);
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                        themeIndex === i ? "bg-black/5" : "hover:bg-black/5"
                      }`}
                      style={{ color: safeTheme.text }}
                    >
                      <span className={`text-sm ${themeIndex === i ? "font-bold" : "font-medium"}`}>
                        {t.name}
                      </span>
                      {themeIndex === i && (
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: safeTheme.primary }} />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          color: safeTheme.text,
        }}
        className="relative w-full max-w-4xl px-2 md:px-0 flex flex-col items-center pt-24 md:pt-20"
      >
        {/* HANGING PIN - Above the calendar */}
        <div 
          className="absolute top-4 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full z-[60] shadow-xl flex items-center justify-center border-2 border-white/20" 
          style={{ background: safeTheme.primary }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent pointer-events-none" />
          <div className="w-1.5 h-1.5 bg-white/50 rounded-full shadow-inner" />
        </div>

        {/* HANGING STRINGS - From Pin to Spirals */}
        <svg className="absolute top-7 left-0 w-full h-16 pointer-events-none z-[50]" overflow="visible">
          {/* Left String - Targeting the first spiral area */}
          <line x1="50%" y1="0" x2="8%" y2="100%" stroke="#111827" strokeWidth="1.5" />
          {/* Right String - Targeting the last spiral area */}
          <line x1="50%" y1="0" x2="92%" y2="100%" stroke="#111827" strokeWidth="1.5" />
        </svg>

        {/* PAPER */}
        <motion.div
          ref={ref}
          style={{ 
            background: safeTheme.card,
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
          className="relative rounded-[1.5rem] md:rounded-[2rem] paper-shadow border-t-[12px] border-black/5 w-full max-h-[85vh] md:max-h-none"
        >
          {/* SPIRAL - Realistic & Full Width */}
          <div className="absolute top-0 left-0 w-full flex justify-between px-4 md:px-6 z-40 -translate-y-3">
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -2, rotate: [0, -5, 5, 0] }}
                className="relative group cursor-pointer"
              >
                <div className="w-3 md:w-4 h-5 md:h-7 border-2 border-slate-400/60 rounded-full bg-slate-100 shadow-inner group-hover:border-slate-500 transition-colors" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 md:w-2.5 h-3 md:h-5 border border-slate-300/60 rounded-full" />
              </motion.div>
            ))}
          </div>

          {/* Holes in paper for spirals - Aligned with spirals above */}
          <div className="absolute top-0 left-0 w-full flex justify-between px-4 md:px-6 z-40">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex justify-center w-3 md:w-4">
                <div className="w-1.5 h-1.5 bg-black/20 rounded-full mt-1" />
              </div>
            ))}
          </div>

          <Hero
            date={currentDate}
            onNext={nextMonth}
            onPrev={prevMonth}
          />

          <FlipWrapper 
            flipKey={currentDate.getMonth()} 
            direction={direction}
            onNext={nextMonth}
            onPrev={prevMonth}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] items-stretch">

              {/* NOTES - Specific to month */}
              <div className="relative border-b lg:border-b-0 lg:border-r border-black/5 h-[280px] lg:h-auto overflow-hidden">
                <div className="absolute inset-0">
                  <NotesPanel />
                </div>
              </div>

              {/* CALENDAR */}
              <div style={{ background: safeTheme.muted + "20" }} className="overflow-x-auto">
                <CalendarGrid date={currentDate} />
              </div>

            </div>
          </FlipWrapper>
        </motion.div>

        <AddModal />
      </div>
    </div>
  );
}