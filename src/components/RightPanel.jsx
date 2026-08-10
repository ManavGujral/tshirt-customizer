import { useCanvas } from "../store/useCanvas";
import { 
  Move, Maximize2, RotateCw, FlipHorizontal, 
  Eye, EyeOff, GripVertical, ArrowUp, ArrowDown, Trash2, Trash,
  Type, Image as ImageIcon, Bold, Italic, Underline 
} from "lucide-react";

const textColors = [
  "#FFFFFF", "#000000", "#555555", "#E53935", "#1E88E5", 
  "#43A047", "#FFB300", "#8E24AA", "#D81B60", "#00BCD4"
];

const fonts = [
  "Arial", "Impact", "Georgia", "Courier New", "Verdana", "Trebuchet MS", "Comic Sans MS"
];

export default function RightPanel() {
  const { canvas, activeObject, objects, setObjects } = useCanvas();

  const isText = activeObject && (activeObject.type === 'i-text' || activeObject.type === 'textbox');

  const handleEdit = (action) => {
    if (!activeObject || !canvas) return;
    switch(action) {
      case 'scale': activeObject.scale(activeObject.scaleX + 0.1); break;
      case 'rotate': activeObject.rotate(activeObject.angle + 15); break;
      case 'flip': activeObject.set("flipX", !activeObject.flipX); break;
      case 'moveUp': activeObject.set('top', activeObject.top - 10); break;
    }
    canvas.renderAll();
  };

  const applyTextColor = (c) => {
    if (!activeObject || !canvas) return;
    if (isText) {
      activeObject.set("fill", c);
      canvas.renderAll();
    }
  };

  const toggleBold = () => {
    if (!isText) return;
    activeObject.set("fontWeight", activeObject.fontWeight === 'bold' ? 'normal' : 'bold');
    canvas.renderAll();
  };

  const toggleItalic = () => {
    if (!isText) return;
    activeObject.set("fontStyle", activeObject.fontStyle === 'italic' ? 'normal' : 'italic');
    canvas.renderAll();
  };

  const toggleUnderline = () => {
    if (!isText) return;
    activeObject.set("underline", !activeObject.underline);
    canvas.renderAll();
  };

  const changeFont = (e) => {
    if (!isText) return;
    activeObject.set("fontFamily", e.target.value);
    canvas.renderAll();
  };

  const updateLayers = () => setObjects([...canvas.getObjects()]);
  
  const bringForward = () => { if (activeObject) { canvas.bringForward(activeObject); updateLayers(); }};
  const sendBackwards = () => { if (activeObject) { canvas.sendBackwards(activeObject); updateLayers(); }};
  
  // Deletes only the currently selected single layer/object
  const deleteSelected = () => { 
    if (activeObject) {
      canvas.remove(activeObject);
      canvas.discardActiveObject();
      canvas.renderAll();
      updateLayers();
    } 
  };

  // Deletes all user designs (keeps background shirt & color layer intact)
  const deleteAllLayers = () => {
    if (!canvas) return;
    const userObjects = canvas.getObjects().filter(
      o => o.id !== 'bg-shirt' && o.id !== 'shirt-color-layer'
    );
    canvas.remove(...userObjects);
    canvas.discardActiveObject();
    canvas.renderAll();
    updateLayers();
  };
  
  const toggleVisibility = (obj) => {
    obj.set('visible', !obj.visible);
    canvas.renderAll();
    updateLayers();
  };

  return (
    <div className="w-[320px] bg-[#222222] flex flex-col border-l border-[#333] shadow-xl relative z-10">
      <div className="p-5 flex-1 overflow-y-auto flex flex-col gap-8 no-scrollbar">
        
        {/* EDIT TOOLS */}
        <div>
          <h3 className="text-sm font-semibold mb-3 text-white">Edit Selected Element</h3>
          <div className="grid grid-cols-4 gap-2">
            <button onClick={() => handleEdit('moveUp')} title="Move Up" className="flex flex-col items-center justify-center gap-1 bg-[#1A1A1A] border border-[#333] hover:border-gray-500 rounded p-2 transition">
              <Move size={18} className="text-gray-400" />
            </button>
            <button onClick={() => handleEdit('scale')} title="Scale" className="flex flex-col items-center justify-center gap-1 bg-[#1A1A1A] border border-[#333] hover:border-gray-500 rounded p-2 transition">
              <Maximize2 size={18} className="text-gray-400" />
            </button>
            <button onClick={() => handleEdit('rotate')} title="Rotate" className="flex flex-col items-center justify-center gap-1 bg-[#1A1A1A] border border-[#333] hover:border-gray-500 rounded p-2 transition">
              <RotateCw size={18} className="text-gray-400" />
            </button>
            <button onClick={() => handleEdit('flip')} title="Flip" className="flex flex-col items-center justify-center gap-1 bg-[#1A1A1A] border border-[#333] hover:border-gray-500 rounded p-2 transition">
              <FlipHorizontal size={18} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* TEXT STYLES */}
        {isText && (
          <div className="bg-[#1A1A1A] p-3 rounded-lg border border-[#333]">
            <h3 className="text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">Text Properties</h3>
            
            <select 
              onChange={changeFont} 
              value={activeObject?.fontFamily || "Arial"} 
              className="w-full bg-[#2A2A2A] border border-[#444] text-white text-xs rounded p-2 mb-3 outline-none"
            >
              {fonts.map(f => <option key={f} value={f}>{f}</option>)}
            </select>

            <div className="flex gap-2">
              <button onClick={toggleBold} className={`flex-1 p-1.5 rounded border text-xs flex justify-center items-center ${activeObject?.fontWeight === 'bold' ? 'bg-white text-black font-bold' : 'bg-[#2A2A2A] border-[#444] text-gray-300'}`}>
                <Bold size={14} />
              </button>
              <button onClick={toggleItalic} className={`flex-1 p-1.5 rounded border text-xs flex justify-center items-center ${activeObject?.fontStyle === 'italic' ? 'bg-white text-black' : 'bg-[#2A2A2A] border-[#444] text-gray-300'}`}>
                <Italic size={14} />
              </button>
              <button onClick={toggleUnderline} className={`flex-1 p-1.5 rounded border text-xs flex justify-center items-center ${activeObject?.underline ? 'bg-white text-black' : 'bg-[#2A2A2A] border-[#444] text-gray-300'}`}>
                <Underline size={14} />
              </button>
            </div>
          </div>
        )}

        {/* ELEMENT COLOR */}
        <div>
          <h3 className="text-sm font-semibold mb-3 text-white">Element Color</h3>
          <div className="flex gap-2 flex-wrap">
            {textColors.map((c, i) => (
              <button
                key={i}
                onClick={() => applyTextColor(c)}
                className={`w-7 h-7 rounded-full cursor-pointer border-2 transition shadow-inner ${
                  activeObject?.fill === c ? "border-white scale-110" : "border-[#444] hover:scale-110"
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
        </div>

        {/* LAYERS PANEL */}
        <div>
          <h3 className="text-sm font-semibold mb-3 text-white">Layers ({objects.filter(o => o.id !== 'bg-shirt' && o.id !== 'shirt-color-layer').length})</h3>
          <div className="flex flex-col gap-2">
            {[...objects].reverse().map((obj, i) => {
              if (obj.id === 'bg-shirt' || obj.id === 'shirt-color-layer') return null; 
              const isSelected = activeObject === obj;
              return (
                <div 
                  key={i} 
                  onClick={() => canvas.setActiveObject(obj).renderAll()}
                  className={`flex items-center gap-3 bg-[#1A1A1A] p-2 rounded border cursor-pointer transition ${
                    isSelected ? "border-blue-500" : "border-[#333] hover:border-gray-500"
                  }`}
                >
                  <div className="bg-white text-black w-8 h-8 rounded flex items-center justify-center font-serif text-lg overflow-hidden p-1">
                    {obj.type === 'image' ? <ImageIcon size={18}/> : <Type size={18} />}
                  </div>
                  <span className="text-xs flex-1 text-white truncate">
                     {obj.type === 'i-text' || obj.type === 'textbox' ? obj.text.substring(0, 15) : 'Graphic Art'}
                  </span>
                  
                  <button onClick={(e) => { e.stopPropagation(); toggleVisibility(obj); }}>
                    {obj.visible ? <Eye size={16} className="text-gray-400 hover:text-white" /> : <EyeOff size={16} className="text-red-400" />}
                  </button>
                  <GripVertical size={16} className="text-gray-600" />
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* FOOTER ACTIONS */}
      <div className="bg-[#1A1A1A] border-t border-[#333] p-4 flex justify-between items-center text-gray-400">
        <button onClick={bringForward} title="Bring Forward" className="hover:text-white transition"><ArrowUp size={20} /></button>
        <button onClick={sendBackwards} title="Send Backward" className="hover:text-white transition"><ArrowDown size={20} /></button>
        <button onClick={deleteSelected} title="Delete Selected Layer" className="hover:text-red-400 transition"><Trash2 size={20} /></button>
        <button onClick={deleteAllLayers} title="Delete All Layers" className="flex items-center gap-1 text-xs bg-red-950/40 text-red-400 border border-red-900/50 hover:bg-red-900/40 px-2.5 py-1.5 rounded transition">
          <Trash size={14} /> Delete All
        </button>
      </div>
    </div>
  );
}