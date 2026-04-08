import { useStore } from "../store/useStore";
import { useState, useEffect } from "react";
import { format, isSameDay, isBefore, isAfter } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function AddModal() {
  const { selectedRange, addNote, setRange, theme, modalOpen, setModalOpen } = useStore();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState("#3B82F6");

  useEffect(() => {
    if (theme?.primary) setColor(theme.primary);
  }, [theme]);

  if (!modalOpen || !selectedRange.start) return null;

  const isRange = selectedRange.end && !isSameDay(selectedRange.start, selectedRange.end);
  const type = isRange ? "range" : "date";

  const actualStart = isRange 
    ? (isBefore(selectedRange.start, selectedRange.end) ? selectedRange.start : selectedRange.end)
    : selectedRange.start;
  const actualEnd = isRange
    ? (isAfter(selectedRange.start, selectedRange.end) ? selectedRange.start : selectedRange.end)
    : selectedRange.start;

  const handleSave = () => {
    if (!title.trim()) return;
    addNote({
      id: Date.now(),
      type,
      date: format(actualStart, "yyyy-MM-dd"),
      endDate: isRange ? format(actualEnd, "yyyy-MM-dd") : null,
      title,
      desc,
      color,
    });
    setModalOpen(false);
    setRange({ start: null, end: null });
    setTitle("");
    setDesc("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
        onClick={() => setModalOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="p-6 text-white"
            style={{ background: theme?.primary || "#3B82F6" }}
          >
            <h2 className="text-xl font-bold">
              {isRange ? "Add Note on Range" : "Add Note"}
            </h2>
            <p className="text-white/80 text-sm">
              {isRange
                ? `${format(actualStart, "MMM d")} - ${format(actualEnd, "MMM d, yyyy")}`
                : format(actualStart, "MMMM d, yyyy")}
            </p>
          </div>

          <div className="p-6 space-y-4">
            <div className="space-y-3">
              <input
                autoFocus
                placeholder="Note Title"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                placeholder="Description (Markdown supported...)"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none text-slate-600"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>

            {/* Color Picker */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 font-medium">Color:</span>
              <div className="flex gap-2">
                {["#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-6 h-6 rounded-full transition-transform hover:scale-125 ${
                      color === c ? "ring-2 ring-offset-2 ring-gray-400 scale-110" : ""
                    }`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="flex-[2] px-4 py-3 rounded-xl font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-blue-500/40 active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:shadow-none"
                disabled={!title.trim()}
                style={{ background: theme?.primary || "#3B82F6" }}
                onClick={handleSave}
              >
                Save Note
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}