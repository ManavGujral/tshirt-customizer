import { create } from "zustand";

export const useHistory = create((set, get) => ({
  stack: [],
  index: -1,
  isTracking: true, // Flag to pause saving during undo/redo

  setTracking: (val) => set({ isTracking: val }),

  save: (json) => {
    const { isTracking, stack, index } = get();
    if (!isTracking) return; // Don't save if we are currently undoing/redoing

    const newStack = stack.slice(0, index + 1);
    newStack.push(json);

    set({
      stack: newStack,
      index: newStack.length - 1,
    });
  },

  undo: (canvas) => {
    const { stack, index, setTracking } = get();
    if (index <= 0 || !canvas) return;

    setTracking(false); // Pause tracking
    const newIndex = index - 1;
    
    canvas.loadFromJSON(stack[newIndex], () => {
      canvas.renderAll();
      setTracking(true); // Resume tracking after load
    });

    set({ index: newIndex });
  },

  redo: (canvas) => {
    const { stack, index, setTracking } = get();
    if (index >= stack.length - 1 || !canvas) return;

    setTracking(false); // Pause tracking
    const newIndex = index + 1;
    
    canvas.loadFromJSON(stack[newIndex], () => {
      canvas.renderAll();
      setTracking(true); // Resume tracking after load
    });

    set({ index: newIndex });
  },
}));