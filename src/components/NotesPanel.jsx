import { useStore } from "../store/useStore";
import ReactMarkdown from "react-markdown";
import { format, parseISO, isSameMonth } from "date-fns";
import { motion } from "framer-motion";

export default function NotesPanel() {
  const { notes, theme, currentDate, deleteNote } = useStore();
  const isDark = theme?.mode === "dark";

  const filteredAndSorted = [...notes]
    .filter(note => isSameMonth(parseISO(note.date), currentDate))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="p-4 space-y-4 h-full overflow-y-auto custom-scrollbar select-none">
      <h2 className="text-lg font-bold flex items-center gap-2 mb-2">
        <span></span> This Month
      </h2>

      {filteredAndSorted.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-gray-400 opacity-60">
          <span className="text-3xl mb-1"></span>
          <p className="text-xs">No notes for {format(currentDate, "MMMM")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAndSorted.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className={`group relative p-3 pt-6 rounded-sm backdrop-blur-sm border transition-all duration-300 shadow-sm hover:shadow-md ${
                isDark 
                ? "bg-transparent border-white/10 hover:bg-white/5" 
                : "bg-white/40 border-white/50 hover:bg-white/60"
              }`}
              style={{
                boxShadow: isDark ? "none" : "2px 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              {/* TAPE EFFECT */}
              <div 
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-4 opacity-40 ${isDark ? "bg-white/10" : "bg-gray-400/20"}`}
                style={{ clipPath: "polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)" }}
              />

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

              <div
                className="absolute left-0 top-3 bottom-3 w-0.5 rounded-r-full"
                style={{ background: note.color || theme?.primary || "#3B82F6" }}
              />

              <div className="pl-2">
                <h3 className={`font-bold text-xs mb-0.5 transition-colors ${isDark ? "text-white" : "text-gray-800"}`}>
                  {note.title}
                </h3>

                <ReactMarkdown
                  components={{
                    p: ({ node, ...props }) => (
                      <p {...props} className={`text-[11px] leading-tight ${isDark ? "text-gray-300" : "text-gray-600"}`} />
                    ),
                    ul: ({ node, ...props }) => (
                      <ul {...props} className={`list-disc list-inside text-[11px] mt-0.5 ${isDark ? "text-gray-300" : "text-gray-600"}`} />
                    ),
                  }}
                >
                  {note.desc}
                </ReactMarkdown>

                {/* Tag at right bottom */}
                <div className="flex justify-end items-center gap-2 mt-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    {format(parseISO(note.date), "MMM d")}
                    {note.endDate && ` - ${format(parseISO(note.endDate), "MMM d")}`}
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase"
                    style={{
                      background: (note.color || theme?.primary || "#3B82F6") + (isDark ? "30" : "20"),
                      color: isDark ? theme?.accent || "#90E0EF" : (note.color || theme?.primary || "#3B82F6"),
                    }}
                  >
                    {note.type}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}