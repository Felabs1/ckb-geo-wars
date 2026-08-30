import React from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { useGame } from "../../game/GameContext";
import { useWakeServerEffect } from "./useWakeServerEffect";
import { useSettledBoardSyncEffect } from "./useSettledBoardSyncEffect";

/**
 * Reads settled board state from CKB into GameContext. Renders nothing.
 *
 * Play happens on Fiber against the authoritative game server; CKB holds only
 * the settled board. This bridge wakes that server on load and re-reads the
 * settled cell whenever a settlement lands.
 */
const ChainIntegration: React.FC = () => {
  const { client } = ccc.useCcc();
  const { gridReady, liveSessionActive, settlementTx, applySettledBoard } = useGame();

  useWakeServerEffect();
  useSettledBoardSyncEffect({ client, gridReady, liveSessionActive, settlementTx, applySettledBoard });

  return null;
};

export default ChainIntegration;
