import React from "react";

const InsufficientBalanceWarning: React.FC<{ fee: number; wallet: number }> = ({ fee, wallet }) => (
  <p className="text-red-400 text-xs mb-4">
    Insufficient balance. You need ${fee.toFixed(3)} but have ${wallet.toFixed(3)}.
  </p>
);

export default InsufficientBalanceWarning;
