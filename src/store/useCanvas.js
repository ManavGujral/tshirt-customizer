import { create } from "zustand";
import * as fabric from "fabric";

export const useCanvas = create((set, get) => ({
  canvas: null,
  setCanvas: (c) => set({ canvas: c }),
  
  activeObject: null,
  setActiveObject: (obj) => set({ activeObject: obj }),
  
  objects: [],
  setObjects: (objs) => set({ objects: objs }),

  // Bulletproof T-Shirt Color Changer
  changeShirtColor: (hexColor) => {
    const canvas = get().canvas;
    if (!canvas) return;

    // Find or create a color backing layer right behind the shirt
    let colorLayer = canvas.getObjects().find(o => o.id === 'shirt-color-layer');

    if (!colorLayer) {
      colorLayer = new fabric.Rect({
        id: 'shirt-color-layer',
        width: 380,
        height: 480,
        fill: hexColor,
        selectable: false,
        evented: false,
        originX: 'center',
        originY: 'center',
        left: canvas.width / 2,
        top: canvas.height / 2
      });
      canvas.add(colorLayer);
    } else {
      colorLayer.set('fill', hexColor);
    }

    // Ensure proper stacking order
    const shirt = canvas.getObjects().find(o => o.id === 'bg-shirt');
    if (shirt) {
      canvas.sendObjectToBack(colorLayer);
      canvas.bringObjectForward(shirt);
    }

    canvas.renderAll();
  }
}));