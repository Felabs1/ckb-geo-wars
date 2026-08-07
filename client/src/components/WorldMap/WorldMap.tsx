import React from "react";
import { useGame } from "../../game/GameContext";
import { useMapRefs } from "./useMapRefs";
import { useWorldMapInitEffect } from "./useWorldMapInitEffect";
import { zoomIn } from "./zoomIn";
import { zoomOut } from "./zoomOut";
import ZoomControls from "./ZoomControls";
import TestnetToggleButton from "./TestnetToggleButton";

const WorldMap: React.FC = () => {
  const { initGrid, selectTerritory, registerTileVisualUpdate, syncAllTileVisuals, toggleSimulation, isSimulating } = useGame();
  const refs = useMapRefs();
  useWorldMapInitEffect({ refs, initGrid, syncAllTileVisuals, registerTileVisualUpdate, selectTerritory });
  return (<div className="lg:col-span-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black rounded-xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col relative h-full">
    <ZoomControls onZoomIn={() => zoomIn(refs.mapRef)} onZoomOut={() => zoomOut(refs.mapRef)} />
    <TestnetToggleButton isSimulating={isSimulating} onToggle={toggleSimulation} />
    <div ref={refs.containerRef} id="map-container" className="w-full h-full absolute inset-0 outline-none cursor-grab active:cursor-grabbing" />
  </div>);
};

export default WorldMap;
