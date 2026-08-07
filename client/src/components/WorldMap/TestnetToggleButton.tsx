import React from "react";

interface TestnetToggleButtonProps {
  isSimulating: boolean;
  onToggle: () => void;
}

const TestnetToggleButton: React.FC<TestnetToggleButtonProps> = ({ isSimulating, onToggle }) => (
  <div className="absolute top-4 right-4 z-10">
    <button type="button" onClick={onToggle} className={`${isSimulating ? "bg-red-600 hover:bg-red-500 border-red-400" : "bg-amber-600 hover:bg-amber-500 border-amber-400 animate-pulse"} border text-white px-4 py-2 rounded font-bold shadow-[0_0_15px_rgba(217,119,6,0.5)] transition text-sm flex items-center gap-2`}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      {isSimulating ? "DISABLE TESTNET MODE" : "ENGAGE TESTNET (L1)"}
    </button>
  </div>
);

export default TestnetToggleButton;
