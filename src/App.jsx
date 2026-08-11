import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import RightPanel from "./components/RightPanel";
import { 
  Undo2, Redo2, ShoppingCart, Monitor, Share, Download, Edit3, 
  CheckCircle
} from "lucide-react";
import { useCanvas } from "./store/useCanvas";
import { useHistory } from "./store/history";
import { useCart } from "./store/useCart";

export default function App() {
  const canvas = useCanvas((s) => s.canvas);
  const undo = useHistory((s) => s.undo);
  const redo = useHistory((s) => s.redo);
  
  const cartItems = useCart((s) => s.cartItems);
  const addToCart = useCart((s) => s.addToCart);
  
  const [mode, setMode] = useState("design");
  // New state to manage mobile tabs
  const [mobileTab, setMobileTab] = useState("canvas"); 

  const togglePreview = () => {
    setMode("preview");
    if (canvas) {
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  };

  const handleDownloadImage = () => {
    if (!canvas) return;
    canvas.discardActiveObject(); 
    canvas.renderAll();
    
    const dataURL = canvas.toDataURL({ format: "png", quality: 1 });
    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "my-custom-tshirt.png";
    link.click();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out my custom T-Shirt!',
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert("Link copied to clipboard!");
    }
  };

  const handleAddToCart = () => {
    const newItem = {
      id: Date.now(),
      name: "Customized T-Shirt",
      timestamp: new Date().toLocaleTimeString(),
    };
    addToCart(newItem);
    alert("Custom T-shirt added to cart successfully!");
  };

  return (
    <div className="h-screen flex flex-col font-sans bg-[#1A1A1A] text-white overflow-hidden">
      
      {/* HEADER */}
      <div className="h-auto md:h-16 py-3 md:py-0 bg-[#111111] border-b border-[#333] flex flex-wrap items-center justify-between px-4 md:px-6 shrink-0 z-20 shadow-md gap-4">
        <h1 className="text-lg md:text-xl font-bold tracking-wider w-full md:w-auto text-center md:text-left">
          T-SHIRT CUSTOMIZER
        </h1>

        <div className="flex justify-center flex-wrap gap-4 md:gap-8 text-sm font-medium text-gray-300 w-full md:w-auto">
          <button 
            onClick={() => setMode("design")}
            className={`flex items-center gap-2 transition ${mode === "design" ? "text-white border-b-2 border-white pb-1" : "hover:text-white"}`}
          >
            <Edit3 size={16} /> <span className="hidden sm:inline">Design</span>
          </button>
          <button 
            onClick={togglePreview}
            className={`flex items-center gap-2 transition ${mode === "preview" ? "text-white border-b-2 border-white pb-1" : "hover:text-white"}`}
          >
            <Monitor size={16} /> <span className="hidden sm:inline">Preview</span>
          </button>
          <button onClick={handleDownloadImage} className="flex items-center gap-2 hover:text-white transition">
            <Download size={16} /> <span className="hidden sm:inline">Save</span>
          </button>
          <button onClick={handleShare} className="flex items-center gap-2 hover:text-white transition">
            <Share size={16} /> <span className="hidden sm:inline">Share</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 md:gap-6 w-full md:w-auto">
          <div className="flex gap-4 text-gray-400">
            <Undo2 onClick={() => undo(canvas)} className="cursor-pointer hover:text-white transition active:scale-95" size={20} />
            <Redo2 onClick={() => redo(canvas)} className="cursor-pointer hover:text-white transition active:scale-95" size={20} />
          </div>
          <button className="flex items-center gap-2 bg-[#2A2A2A] border border-gray-600 hover:border-white px-3 md:px-4 py-1.5 rounded text-sm transition">
            <ShoppingCart size={16} /> Cart ({cartItems.length})
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION TABS */}
      <div className="flex md:hidden bg-[#111111] border-b border-[#333] shrink-0 text-sm">
        <button 
          onClick={() => setMobileTab("tools")}
          className={`flex-1 py-3 font-semibold transition ${mobileTab === "tools" ? "bg-[#333] text-white" : "text-gray-400 hover:text-white"}`}
        >
          Artwork
        </button>
        <button 
          onClick={() => setMobileTab("canvas")}
          className={`flex-1 py-3 font-semibold transition ${mobileTab === "canvas" ? "bg-[#333] text-white" : "text-gray-400 hover:text-white"}`}
        >
          T-Shirt
        </button>
        <button 
          onClick={() => setMobileTab("edit")}
          className={`flex-1 py-3 font-semibold transition ${mobileTab === "edit" ? "bg-[#333] text-white" : "text-gray-400 hover:text-white"}`}
        >
          Layers
        </button>
      </div>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar - Shows conditionally on mobile, always on desktop */}
        <div className={`${mobileTab === 'tools' ? 'flex' : 'hidden'} md:flex w-full md:w-auto h-full overflow-y-auto bg-[#1A1A1A] z-10 md:static absolute inset-0`}>
          <Sidebar />
        </div>
        
        {/* Canvas - Shows conditionally on mobile, always on desktop */}
        <div className={`${mobileTab === 'canvas' ? 'flex' : 'hidden'} md:flex flex-1 bg-[#D4D4D4] relative items-center justify-center overflow-hidden`}>
          <Canvas />
        </div>
        
        {/* Right Panel - Shows conditionally on mobile, always on desktop */}
        {mode === "design" && (
          <div className={`${mobileTab === 'edit' ? 'flex' : 'hidden'} md:flex w-full md:w-auto h-full overflow-y-auto bg-[#1A1A1A] z-10 md:static absolute inset-0 right-0`}>
            <RightPanel />
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="h-auto md:h-24 bg-[#F8F8F8] text-gray-800 flex flex-col md:flex-row items-center justify-between p-4 md:px-10 shrink-0 border-t border-gray-300 z-20 gap-4">
        <div className="flex gap-12 hidden md:flex">
           <div className="flex items-center gap-3">
            <CheckCircle className="text-gray-600" size={32} />
            <div>
              <p className="font-bold text-sm">High Quality Prints</p>
              <p className="text-xs text-gray-500">Vibrant colors & long lasting prints</p>
            </div>
          </div>
        </div>
        <button 
          onClick={handleAddToCart}
          className="bg-[#1A1A1A] text-white px-6 md:px-8 py-3 rounded flex items-center gap-3 font-bold hover:bg-black transition shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full md:w-auto justify-center"
        >
          ADD TO CART <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
}