import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { useCanvas } from "../store/useCanvas";
import { useHistory } from "../store/history";
import { Minus, Plus } from "lucide-react";

export default function Canvas() {
  const containerRef = useRef(null);
  
  // Store actual Fabric object arrays in memory for independent front/back states
  const canvasStates = useRef({ front: [], back: [] }); 
  
  const { setCanvas, setActiveObject, setObjects } = useCanvas();
  const save = useHistory((s) => s.save);
  
  const [view, setView] = useState("front");
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";
    const canvasEl = document.createElement("canvas");
    canvasEl.id = "canvas";
    containerRef.current.appendChild(canvasEl);

    const canvas = new fabric.Canvas(canvasEl, {
      width: 500,
      height: 650,
      preserveObjectStacking: true,
      backgroundColor: '#000000' 
    });
    
    setCanvas(canvas);
    loadShirt(canvas, "front", () => {
      // Save initial blank state to history once loaded
      save(canvas);
    });

    const updateUI = () => {
      setActiveObject(canvas.getActiveObject());
      setObjects([...canvas.getObjects()]);
    };

    canvas.on("selection:created", updateUI);
    canvas.on("selection:cleared", updateUI);
    canvas.on("selection:updated", updateUI);
    
    // Pass canvas instance directly to history save
    canvas.on("object:modified", () => { updateUI(); save(canvas); });
    canvas.on("object:added", () => { updateUI(); save(canvas); });
    canvas.on("object:removed", () => { updateUI(); save(canvas); });

    return () => canvas.dispose();
  }, []);

  const loadShirt = (canvasInstance, side, callback) => {
    const url = side === "front" ? "/front.png" : "/back.png";
    
    // Remove existing background elements if any
    const existingShirt = canvasInstance.getObjects().find(o => o.id === 'bg-shirt');
    if (existingShirt) canvasInstance.remove(existingShirt);

    const existingColorLayer = canvasInstance.getObjects().find(o => o.id === 'shirt-color-layer');
    if (existingColorLayer) canvasInstance.remove(existingColorLayer);

    // Create background color backing layer
    const colorLayer = new fabric.Rect({
      id: 'shirt-color-layer',
      width: 380,
      height: 480,
      fill: '#FFFFFF',
      selectable: false,
      evented: false,
      originX: 'center',
      originY: 'center',
      left: canvasInstance.width / 2,
      top: canvasInstance.height / 2
    });
    canvasInstance.add(colorLayer);

    const imgElement = new Image();
    imgElement.crossOrigin = "anonymous";
    imgElement.src = url;
    
    imgElement.onload = () => {
      const shirt = new fabric.Image(imgElement, {
        id: 'bg-shirt',
        selectable: false, 
        evented: false,    
        hasControls: false,
        originX: 'center', 
        originY: 'center',
        left: canvasInstance.width / 2,
        top: canvasInstance.height / 2
      });

      shirt.scaleToWidth(canvasInstance.width);
      canvasInstance.add(shirt);
      
      canvasInstance.sendObjectToBack(colorLayer);
      canvasInstance.bringObjectForward(shirt);

      canvasInstance.renderAll();
      
      if (callback) callback();
    };
  };

  const switchSide = async (newSide) => {
    if (newSide === view) return; 
    
    const canvas = useCanvas.getState().canvas;
    if (!canvas) return;

    // 1. Isolate user design objects (exclude background shirt and color layer)
    const userObjects = canvas.getObjects().filter(
      o => o.id !== 'bg-shirt' && o.id !== 'shirt-color-layer'
    );

    // 2. Clone and save current objects into memory for the current view
    const clonedCurrent = await Promise.all(userObjects.map(obj => obj.clone()));
    canvasStates.current[view] = clonedCurrent;

    // 3. Clear canvas completely
    canvas.clear();
    canvas.backgroundColor = '#000000';

    // 4. Update active view state
    setView(newSide);

    // 5. Load the shirt for the new side, then restore its saved user objects
    loadShirt(canvas, newSide, async () => {
      const savedObjects = canvasStates.current[newSide] || [];
      const clonedSaved = await Promise.all(savedObjects.map(obj => obj.clone()));
      
      clonedSaved.forEach(obj => canvas.add(obj));
      canvas.renderAll();
      
      setActiveObject(null);
      setObjects([...canvas.getObjects()]);
    });
  };

  const handleZoom = (amount) => {
    const canvas = useCanvas.getState().canvas;
    if (canvas) {
      let newZoom = Math.max(10, Math.min(300, zoom + amount));
      setZoom(newZoom);
      canvas.setZoom(newZoom / 100);
    }
  };

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-[#1A1A1A] drop-shadow-2xl overflow-hidden min-h-[500px] md:min-h-0">
      
      {/* Scaling Wrapper for Mobile */}
      <div className="transform scale-[0.6] sm:scale-75 md:scale-90 lg:scale-100 origin-center transition-transform">
        {/* Editor Box */}
        <div 
          ref={containerRef} 
          className="relative z-10 bg-black rounded-lg shadow-2xl overflow-hidden border border-[#333]" 
        />
      </div>

      {/* Floating View Controls */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 bg-[#333333]/90 text-white text-sm rounded-lg flex p-1 shadow-lg z-20">
        <button onClick={() => switchSide("front")} className={`px-4 md:px-5 py-1.5 rounded-md transition ${view === "front" ? "bg-white text-black font-bold" : "hover:bg-[#444] text-gray-300"}`}>
          Front
        </button>
        <button onClick={() => switchSide("back")} className={`px-4 md:px-5 py-1.5 rounded-md transition ${view === "back" ? "bg-white text-black font-bold" : "hover:bg-[#444] text-gray-300"}`}>
          Back
        </button>
      </div>

      {/* Floating Zoom Controls - Hidden on very small screens to save space */}
      <div className="hidden sm:flex absolute bottom-8 right-8 bg-[#333333]/90 text-white text-sm rounded-lg items-center gap-4 px-4 py-2 shadow-lg z-20">
        <Minus size={16} className="cursor-pointer hover:text-gray-300" onClick={() => handleZoom(-10)} />
        <span className="w-12 text-center font-medium">{zoom}%</span>
        <Plus size={16} className="cursor-pointer hover:text-gray-300" onClick={() => handleZoom(10)} />
      </div>
    </div>
  );
}