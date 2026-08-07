import React from "react";

interface ConnectButtonProps {
  busy: boolean;
  onConnect: () => void;
}

const ConnectButton: React.FC<ConnectButtonProps> = ({ busy, onConnect }) => (
  <div className="flex">
    <button type="button" disabled={busy} className="cursor-pointer rounded-lg border border-emerald-500/50 transition-colors flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white gap-2 text-sm font-bold h-10 px-4 shadow-[0_0_10px_rgba(16,185,129,0.3)]" onClick={onConnect}>{busy ? "Connecting…" : "Connect Fikey"}</button>
  </div>
);

export default ConnectButton;
