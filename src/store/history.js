import { create } from 'zustand';

export const useHistory = create((set, get) => ({
  history: [],
  currentIndex: -1,
  
  save: async (canvas) => {
    if (!canvas) return;
    // Isolate only user design objects (exclude background shirt & color layer)
    const userObjects = canvas.getObjects().filter(
      o => o.id !== 'bg-shirt' && o.id !== 'shirt-color-layer'
    );
    
    // Clone each object for a clean snapshot
    const clonedObjects = await Promise.all(userObjects.map(o => o.clone()));
    
    const { history, currentIndex } = get();
    const newHistory = history.slice(0, currentIndex + 1);
    set({
      history: [...newHistory, clonedObjects],
      currentIndex: newHistory.length
    });
  },

  undo: async (canvas) => {
    const { history, currentIndex } = get();
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      set({ currentIndex: newIndex });
      await applyState(canvas, history[newIndex]);
    }
  },

  redo: async (canvas) => {
    const { history, currentIndex } = get();
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      set({ currentIndex: newIndex });
      await applyState(canvas, history[newIndex]);
    }
  }
}));

// Helper to apply history states while keeping background shirt intact
const applyState = async (canvas, storedObjects) => {
  if (!canvas) return;

  // 1. Remove current user objects only
  const userObjects = canvas.getObjects().filter(
    o => o.id !== 'bg-shirt' && o.id !== 'shirt-color-layer'
  );
  canvas.remove(...userObjects);

  // 2. Clone and add the historical snapshot objects back onto the canvas
  if (storedObjects && storedObjects.length > 0) {
    const objectsToAdd = await Promise.all(storedObjects.map(o => o.clone()));
    objectsToAdd.forEach(o => canvas.add(o));
  }

  canvas.renderAll();
};