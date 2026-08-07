import React from "react";
import type { Tile } from "../../game/types";
import RegisterButton from "./RegisterButton";
import ConquerButton from "./ConquerButton";
import { computeConquerButtonClassName } from "./computeConquerButtonClassName";

interface TacticalPanelFooterProps {
  tile: Tile | null;
  canRegister: boolean;
  liveSessionActive: boolean;
  chainPending: boolean;
  canConquer: boolean;
  canExecute: boolean;
  onRegister: () => void;
  onConquer: () => void;
  label: string;
}

const TacticalPanelFooter: React.FC<TacticalPanelFooterProps> = (p) => {
  if (!p.tile) return null;
  const className = computeConquerButtonClassName(p.canExecute, p.canConquer, p.canRegister);
  return (
    <div className="shrink-0 p-4 pt-2 border-t border-slate-700 bg-slate-800 space-y-2">
      {p.canRegister && !p.liveSessionActive && <RegisterButton tileName={p.tile.name} chainPending={p.chainPending} onClick={p.onRegister} />}<ConquerButton disabled={!p.canConquer && !p.canRegister} canExecute={p.canExecute} className={className} onClick={p.onConquer} label={p.label} />
    </div>
  );
};

export default TacticalPanelFooter;
