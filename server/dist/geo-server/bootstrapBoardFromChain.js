import { readSettledBoard } from "../settlement/index.js";
import { backfillBoardFromChain } from "./backfillBoardFromChain.js";
// Continue from whatever was last settled on CKB: the chain is the source of
// truth between sessions, so a new game (on any machine) picks up where the
// previous settlement left off.
export function bootstrapBoardFromChain() {
    void readSettledBoard()
        .then((state) => {
        if (!state)
            return console.log("[boot] no settled board on CKB yet — starting empty");
        backfillBoardFromChain(state);
    })
        .catch((err) => {
        console.log(`[boot] could not read settled board: ${err instanceof Error ? err.message : String(err)}`);
    });
}
