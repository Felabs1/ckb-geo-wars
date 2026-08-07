import React from "react";

interface ZoomControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({ onZoomIn, onZoomOut }) => (
  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
    <button type="button" onClick={onZoomIn} className="w-10 h-10 bg-slate-900/80 hover:bg-slate-700 border border-slate-600 rounded text-white font-bold backdrop-blur shadow-lg transition">+</button>
    <button type="button" onClick={onZoomOut} className="w-10 h-10 bg-slate-900/80 hover:bg-slate-700 border border-slate-600 rounded text-white font-bold backdrop-blur shadow-lg transition">−</button>
  </div>
);

export default ZoomControls;
