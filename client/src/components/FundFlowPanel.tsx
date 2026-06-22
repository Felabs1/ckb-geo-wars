import React from "react";
import type { FundFlowRecord, FundFlowTransfer } from "../game/fundFlowTypes";
import { TESTNET_EXPLORER_TX } from "../chain/config";
import { formatShannonsAsCkb } from "../chain/territoryData";
import { shortenLockHash } from "../chain/walletLabels";
import { truncateAddress } from "../utils/stringUtils";

function formatAmount(transfer: FundFlowTransfer, useCkb: boolean): string {
  if (useCkb) {
    if (transfer.kind === "on-chain") {
      return formatShannonsAsCkb(transfer.amountShannons);
    }
    return `${transfer.amountGame.toFixed(4)} CKB`;
  }
  return `$${transfer.amountGame.toFixed(4)}`;
}

function WalletBadge({
  wallet,
  highlight,
}: {
  wallet: FundFlowTransfer["from"];
  highlight?: boolean;
}) {
  const display =
    wallet.address != null && wallet.address.length > 0
      ? truncateAddress(wallet.address, 8, 6)
      : shortenLockHash(wallet.lockHash);

  return (
    <div
      className={`rounded border px-2 py-1 min-w-0 ${
        highlight
          ? "border-emerald-500/50 bg-emerald-950/40"
          : "border-slate-600 bg-slate-900"
      }`}
    >
      <div className="text-[9px] text-slate-400 truncate">{wallet.label}</div>
      <div className="text-[10px] font-mono text-slate-200 truncate">{display}</div>
    </div>
  );
}

function TransferRow({
  transfer,
  useCkb,
}: {
  transfer: FundFlowTransfer;
  useCkb: boolean;
}) {
  const isOnChain = transfer.kind === "on-chain";

  return (
    <div className="rounded border border-slate-700 bg-slate-900/60 p-2 space-y-1.5">
      <div className="flex items-center gap-1.5 flex-wrap">
        <WalletBadge wallet={transfer.from} highlight={transfer.from.label.includes("JoyID")} />
        <span className="text-slate-500 text-xs shrink-0">→</span>
        <WalletBadge wallet={transfer.to} />
        <span
          className={`ml-auto font-mono font-bold text-xs shrink-0 ${
            isOnChain ? "text-sky-300" : "text-amber-300"
          }`}
        >
          {formatAmount(transfer, useCkb)}
        </span>
      </div>
      <div className="flex items-center gap-2 text-[9px]">
        <span
          className={`uppercase tracking-wider px-1.5 py-0.5 rounded ${
            isOnChain
              ? "bg-sky-900/50 text-sky-300 border border-sky-700/50"
              : "bg-amber-900/40 text-amber-300 border border-amber-700/40"
          }`}
        >
          {isOnChain ? "On-chain CKB" : "Game ledger"}
        </span>
        {transfer.note && (
          <span className="text-slate-500 truncate">{transfer.note}</span>
        )}
      </div>
    </div>
  );
}

interface FundFlowPanelProps {
  record: FundFlowRecord | null;
  isSimulating: boolean;
}

const FundFlowPanel: React.FC<FundFlowPanelProps> = ({ record, isSimulating }) => {
  if (!record) {
    return (
      <div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono">
        <h3 className="text-[11px] uppercase text-slate-300 font-bold mb-2 tracking-wider">
          Fund Flow
        </h3>
        <p className="text-slate-500 italic">
          Register or conquer a territory to see wallet-to-wallet movements.
        </p>
      </div>
    );
  }

  const onChain = record.transfers.filter((t) => t.kind === "on-chain");
  const gameLedger = record.transfers.filter((t) => t.kind === "game-ledger");

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono">
      <div className="flex justify-between items-start gap-2 mb-2">
        <h3 className="text-[11px] uppercase text-slate-300 font-bold tracking-wider">
          Fund Flow
        </h3>
        {record.explorerUrl && (
          <a
            href={record.explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] text-sky-400 hover:text-sky-300 underline shrink-0"
          >
            Explorer ↗
          </a>
        )}
      </div>

      <div className="text-slate-400 mb-2">
        <span className="text-white font-bold">{record.title}</span>
        {record.txHash && (
          <span className="block text-[9px] text-slate-500 mt-0.5 truncate">
            {record.txHash}
          </span>
        )}
      </div>

      {onChain.length > 0 && (
        <div className="mb-2">
          <div className="text-[9px] uppercase text-sky-400 font-bold mb-1 tracking-wider">
            Real CKB (JoyID)
          </div>
          <div className="space-y-1.5">
            {onChain.map((t, i) => (
              <TransferRow key={`on-${i}`} transfer={t} useCkb={isSimulating} />
            ))}
          </div>
        </div>
      )}

      {gameLedger.length > 0 && (
        <div>
          <div className="text-[9px] uppercase text-amber-400 font-bold mb-1 tracking-wider">
            Conquest payment split
          </div>
          <div className="space-y-1.5">
            {gameLedger.map((t, i) => (
              <TransferRow key={`gl-${i}`} transfer={t} useCkb={isSimulating} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FundFlowPanel;

export { TransferRow, WalletBadge };

interface FundFlowConfirmModalProps {
  title: string;
  subtitle: string;
  transfers: FundFlowTransfer[];
  isSimulating: boolean;
  pending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const FundFlowConfirmModal: React.FC<FundFlowConfirmModalProps> = ({
  title,
  subtitle,
  transfers,
  isSimulating,
  pending,
  onConfirm,
  onCancel,
}) => {
  const onChain = transfers.filter((t) => t.kind === "on-chain");
  const gameLedger = transfers.filter((t) => t.kind === "game-ledger");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-slate-900 border border-slate-600 rounded-xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-700 shrink-0">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {onChain.length > 0 && (
            <div>
              <div className="text-[10px] uppercase text-sky-400 font-bold mb-2">
                Real CKB — from your JoyID
              </div>
              <div className="space-y-2">
                {onChain.map((t, i) => (
                  <TransferRow key={`c-on-${i}`} transfer={t} useCkb={isSimulating} />
                ))}
              </div>
            </div>
          )}

          {gameLedger.length > 0 && (
            <div>
              <div className="text-[10px] uppercase text-amber-400 font-bold mb-2">
                Payment split (game ledger)
              </div>
              <div className="space-y-2">
                {gameLedger.map((t, i) => (
                  <TransferRow key={`c-gl-${i}`} transfer={t} useCkb={isSimulating} />
                ))}
              </div>
            </div>
          )}

          {isSimulating && (
            <p className="text-[9px] text-slate-500 leading-relaxed border-t border-slate-800 pt-2">
              On-chain rows move real CKB via JoyID. Territory ownership is stored
              in cell data (not your JoyID lock on the cell). Game-ledger rows
              track protocol/tribute scoring.
            </p>
          )}
        </div>

        <div className="p-4 border-t border-slate-700 flex gap-2 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            disabled={pending}
            className="flex-1 py-2.5 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition disabled:opacity-50"
          >
            {pending ? "Signing…" : "Sign with JoyID"}
          </button>
        </div>
      </div>
    </div>
  );
};

export function explorerLinkForTx(txHash: string): string {
  return TESTNET_EXPLORER_TX(txHash);
}
