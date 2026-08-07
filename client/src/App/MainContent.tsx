import React from "react";
import WorldMap from "../components/WorldMap";
import TacticalColumn from "./TacticalColumn";

const MainContent: React.FC = () => (
  <main className="flex-1 w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 h-full overflow-hidden">
    <WorldMap />
    <TacticalColumn />
  </main>
);

export default MainContent;
