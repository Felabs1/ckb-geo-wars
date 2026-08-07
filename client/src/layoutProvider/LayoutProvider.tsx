import React from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { useDefaultClient } from "./useDefaultClient";
import { buildClientOptions } from "./buildClientOptions";
import { CONNECTOR_STYLE } from "./connectorStyle";

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const defaultClient = useDefaultClient();
  return (
    <ccc.Provider connectorProps={{ style: CONNECTOR_STYLE }} defaultClient={defaultClient} clientOptions={buildClientOptions()}>
      {children}
    </ccc.Provider>
  );
}
