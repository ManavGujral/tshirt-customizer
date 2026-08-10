import { useCanvas } from "../store/useCanvas";
import * as fabric from "fabric";
import { 
  Type, ImageIcon, Smile, Shapes, UploadCloud, 
  Layers, HelpCircle, Search, ChevronLeft, ChevronRight 
} from "lucide-react";
import { useState } from "react";

// Converts our raw SVG strings into usable image URLs instantly
const generateSVGDataURI = (svgString) => `data:image/svg+xml;base64,${btoa(svgString)}`;

// Unique, professional printing templates matching modern streetwear/merch styles!
const templates = [
  // 1. Adventure Mountain Badge
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><circle cx="250" cy="250" r="230" fill="#FDE68A" stroke="#B45309" stroke-width="15"/><path d="M 50 300 L 170 120 L 280 250 L 370 140 L 450 300 Z" fill="#D97706"/><rect x="100" y="320" width="300" height="60" fill="#1F2937"/><text x="250" y="365" font-family="Arial" font-size="35" fill="white" font-weight="bold" text-anchor="middle">ADVENTURE AWAITS</text></svg>`),
  
  // 2. Old School Floral Skull Tattoo
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><circle cx="250" cy="250" r="230" fill="#1F2937" stroke="#374151" stroke-width="15"/><circle cx="250" cy="240" r="110" fill="#F3F4F6"/><path d="M 210 260 L 210 300 L 290 300 L 290 260 Z" fill="#111827"/><circle cx="215" cy="225" r="25" fill="#111827"/><circle cx="285" cy="225" r="25" fill="#111827"/><path d="M 250 250 L 240 280 L 260 280 Z" fill="#111827"/><circle cx="140" cy="140" r="45" fill="#EF4444"/><circle cx="360" cy="140" r="45" fill="#EF4444"/><text x="250" y="410" font-family="Georgia" font-size="30" fill="#FCD34D" font-weight="bold" text-anchor="middle">FOREVER FREE</text></svg>`),

  // 3. Skater Astronaut Streetwear
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" rx="60" fill="#111827"/><circle cx="250" cy="200" r="80" fill="#E5E7EB"/><path d="M 210 180 Q 250 140 290 180 Q 290 230 250 240 Q 210 230 210 180 Z" fill="#3B82F6"/><rect x="180" y="270" width="140" height="90" rx="20" fill="#EF4444"/><rect x="130" y="380" width="240" height="20" rx="10" fill="#9CA3AF"/><circle cx="170" cy="420" r="20" fill="#1F2937"/><circle cx="330" cy="420" r="20" fill="#1F2937"/><text x="250" y="470" font-family="Arial" font-size="30" fill="white" font-weight="900" text-anchor="middle">SPACE RIDER</text></svg>`),

  // 4. Summer Sunset Retro
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" rx="60" fill="#111827"/><circle cx="250" cy="250" r="180" fill="#EF4444"/><rect x="50" y="270" width="400" height="20" fill="#111827"/><rect x="80" y="320" width="340" height="20" fill="#111827"/><rect x="120" y="370" width="260" height="20" fill="#111827"/><path d="M 150 420 Q 250 200 350 420" fill="none" stroke="#10B981" stroke-width="20"/><text x="250" y="470" font-family="Georgia" font-size="50" fill="#FCD34D" text-anchor="middle">SUMMER</text></svg>`),

  // 5. Good Vibes Typography
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" fill="transparent"/><text x="250" y="160" font-family="Impact" font-size="65" fill="#111827" text-anchor="middle">GOOD</text><text x="250" y="260" font-family="Georgia" font-size="75" fill="#EF4444" font-style="italic" font-weight="bold" text-anchor="middle">Vibes</text><text x="250" y="350" font-family="Arial" font-size="45" fill="#111827" font-weight="900" text-anchor="middle">- ONLY -</text></svg>`),

  // 6. Cyberpunk Tiger
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" rx="60" fill="#000000"/><polygon points="250,80 380,180 320,380 180,380 120,180" fill="#F59E0B"/><polygon points="250,130 330,190 290,330 210,330 170,190" fill="#111827"/><polygon points="250,170 290,210 270,290 230,290 210,210" fill="#EF4444"/><text x="250" y="440" font-family="Impact" font-size="40" fill="#3B82F6" text-anchor="middle">CYBER TIGER</text></svg>`),
  
  // 7. Create Your Style Typography
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" fill="transparent"/><text x="250" y="200" font-family="Arial" font-size="70" fill="#000" font-weight="bold" text-anchor="middle">CREATE</text><text x="250" y="290" font-family="Arial" font-size="110" fill="#DC2626" font-weight="900" font-style="italic" text-anchor="middle">YOUR</text><text x="250" y="380" font-family="Arial" font-size="70" fill="#000" font-weight="bold" text-anchor="middle">STYLE</text></svg>`),
  
  // 8. Geometric Minimalist Badge
  generateSVGDataURI(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect x="150" y="150" width="200" height="200" fill="none" stroke="#2563EB" stroke-width="25" transform="rotate(45 250 250)"/><circle cx="250" cy="250" r="60" fill="#F59E0B"/><path d="M 250 50 L 250 450 M 50 250 L 450 250" stroke="#374151" stroke-width="15"/></svg>`)
];

export default function Sidebar() {
  const canvas = useCanvas((s) => s.canvas);
  const [activeMenu, setActiveMenu] = useState("Clipart");
  const [activeCategory, setActiveCategory] = useState("All");

  const addText = () => {
    if(!canvas) return;
    const text = new fabric.IText("CREATE YOUR", {
      left: canvas.width / 2 - 120, 
      top: canvas.height / 2 - 50, 
      fontSize: 36, 
      fill: "#000000", 
      fontFamily: "Impact, Arial Black, sans-serif", 
      fontWeight: "bold",
      editable: true
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  };

  const addGraphic = (url) => {
    if(!canvas) return;
    
    const imgObj = new Image();
    imgObj.src = url;
    
    imgObj.onload = () => {
      const img = new fabric.Image(imgObj);
      img.scaleToWidth(200); 
      img.set({
        left: canvas.width / 2 - (img.getScaledWidth() / 2),
        top: canvas.height / 2 - (img.getScaledHeight() / 2)
      });
      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
    };
  };

  const upload = (e) => {
    const file = e.target.files[0];
    if (!file || !canvas) return;
    const reader = new FileReader();
    reader.onload = () => addGraphic(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex h-full border-r border-[#333] z-10">
      
      {/* Outer Tool Menu */}
      <div className="w-24 bg-[#141414] flex flex-col items-center py-6 gap-6 text-xs text-gray-400">
        <button onClick={() => { setActiveMenu("Text"); addText(); }} className={`flex flex-col items-center gap-1 transition ${activeMenu === "Text" ? "text-white" : "hover:text-white"}`}>
          <Type size={24} /> <span>Add Text</span>
        </button>
        <button onClick={() => setActiveMenu("Image")} className={`flex flex-col items-center gap-1 transition ${activeMenu === "Image" ? "text-white" : "hover:text-white"}`}>
          <ImageIcon size={24} /> <span>Add Image</span>
        </button>
        <button onClick={() => setActiveMenu("Clipart")} className={`flex flex-col items-center gap-1 transition ${activeMenu === "Clipart" ? "text-white" : "hover:text-white"}`}>
          <Smile size={24} /> <span>Clipart</span>
        </button>
        <button onClick={() => setActiveMenu("Shapes")} className={`flex flex-col items-center gap-1 transition ${activeMenu === "Shapes" ? "text-white" : "hover:text-white"}`}>
          <Shapes size={24} /> <span>Shapes</span>
        </button>
        <label className={`flex flex-col items-center gap-1 cursor-pointer transition ${activeMenu === "Upload" ? "text-white" : "hover:text-white"}`}>
          <UploadCloud size={24} /> <span>Upload</span>
          <input type="file" accept="image/*" className="hidden" onChange={upload} />
        </label>
        <button className="flex flex-col items-center gap-1 hover:text-white transition">
          <Layers size={24} /> <span>Layers</span>
        </button>
        <div className="mt-auto">
          <button className="flex flex-col items-center gap-1 hover:text-white transition">
            <HelpCircle size={24} /> <span>Help</span>
          </button>
        </div>
      </div>

      {/* Inner Template Library */}
      <div className="w-[320px] bg-[#222222] p-4 flex flex-col relative shadow-xl">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <input type="text" placeholder="Search artwork..." className="w-full bg-[#1A1A1A] text-sm text-white rounded-md py-2 pl-9 pr-3 outline-none border border-[#333] focus:border-gray-500 transition" />
        </div>

        <div className="flex gap-2 text-xs mb-4 overflow-x-auto no-scrollbar">
          {["All", "Trending", "Typography", "Illustration"].map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full font-semibold transition ${activeCategory === cat ? "bg-white text-black" : "text-gray-300 hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 2-Column Template Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-3 pb-12 no-scrollbar">
          {templates.map((t, i) => (
            <div 
              key={i} 
              onClick={() => addGraphic(t)} 
              className="bg-white rounded aspect-square flex flex-col items-center justify-center p-2 cursor-pointer hover:ring-2 hover:ring-blue-500 transition shadow-inner relative group overflow-hidden"
            >
              <img 
                src={t} 
                alt="Template Design" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-[#222222] border-t border-[#333] p-3 flex justify-between items-center text-sm text-gray-400">
          <ChevronLeft size={20} className="cursor-pointer hover:text-white transition" />
          <span>Page 1 of 1</span>
          <ChevronRight size={20} className="cursor-pointer hover:text-white transition" />
        </div>
      </div>
    </div>
  );
}