import React from "react";

interface RegisterButtonProps {
  tileName: string;
  chainPending: boolean;
  onClick: () => void;
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ tileName, chainPending, onClick }) => (
  <button type="button" onClick={onClick} disabled={chainPending} className="w-full font-bold py-3 rounded-lg border border-sky-500/60 bg-sky-900/30 hover:bg-sky-900/50 text-sky-200 transition disabled:opacity-50">{chainPending ? "SUBMITTING…" : `REGISTER ${tileName.toUpperCase()} ON CHAIN`}</button>
);

export default RegisterButton;
