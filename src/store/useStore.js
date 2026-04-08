import { create } from "zustand";
import { themes } from "../theme/themes";

const getSafeIndex = () => {
  const stored = JSON.parse(localStorage.getItem("themeIndex"));
  if (stored === null || stored >= themes.length) return 0;
  return stored;
};

const initialIndex = getSafeIndex();

export const useStore = create((set, get) => ({
  themeIndex: initialIndex,
  theme: themes[initialIndex] || themes[0],

  setThemeByIndex: (index) => {
    const safeIndex = index < themes.length ? index : 0;

    localStorage.setItem("themeIndex", JSON.stringify(safeIndex));

    set({
      themeIndex: safeIndex,
      theme: themes[safeIndex],
    });
  },

  currentDate: new Date(),
  setCurrentDate: (date) => set({ currentDate: date }),

  notes: JSON.parse(localStorage.getItem("notes")) || [],

  addNote: (note) => {
    const updated = [...get().notes, note];
    localStorage.setItem("notes", JSON.stringify(updated));
    set({ notes: updated });
  },

  deleteNote: (id) => {
    const updated = get().notes.filter(n => n.id !== id);
    localStorage.setItem("notes", JSON.stringify(updated));
    set({ notes: updated });
  },

  selectedRange: { start: null, end: null },
  isDragging: false,
  modalOpen: false,
  setRange: (range) => set({ selectedRange: range }),
  setDragging: (isDragging) => set({ isDragging }),
  setModalOpen: (modalOpen) => set({ modalOpen }),
  clearRange: () => set({ selectedRange: { start: null, end: null }, isDragging: false, modalOpen: false }),
}));