import React from "react";
import type { Tile } from "../../game/types";
import ConquerButton from "./ConquerButton";
import { computeConquerButtonClassName } from "./computeConquerButtonClassName";

interface TacticalPanelFooterProps {
  tile: Tile | null;
  liveSessionActive: boolean;
  chainPending: boolean;
  canConquer: boolean;
  canExecute: boolean;
  onConquer: () => void;
  label: string;
}

const TacticalPanelFooter: React.FC<TacticalPanelFooterProps> = (p) => {
  if (!p.tile) return null;
  const className = computeConquerButtonClassName(p.canExecute, p.canConquer);
  return (
    <div className="shrink-0 p-4 pt-2 border-t border-slate-700 bg-slate-800 space-y-2">
      <ConquerButton disabled={!p.canConquer} canExecute={p.canExecute} className={className} onClick={p.onConquer} label={p.label} />
    </div>
  );
};

export default TacticalPanelFooter;
