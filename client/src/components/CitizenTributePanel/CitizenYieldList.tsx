import React from "react";
import type { CitizenYieldRow } from "../../game/types";
import CitizenYieldRowItem from "./CitizenYieldRowItem";

const CitizenYieldList: React.FC<{ rows: CitizenYieldRow[] }> = ({ rows }) => (
  <div className="max-h-36 overflow-y-auto custom-scrollbar space-y-1 font-mono text-[10px]">
    {rows.map((row) => (
      <CitizenYieldRowItem key={row.citizenId} row={row} />
    ))}
  </div>
);

export default CitizenYieldList;
