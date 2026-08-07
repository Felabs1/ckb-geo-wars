import React from "react";

const RankBadge: React.FC<{ rank: number }> = ({ rank }) => (
  <span className="absolute top-1 right-1 text-[8px] bg-amber-500 text-black font-bold w-4 h-4 flex items-center justify-center rounded-full">
    {rank + 1}
  </span>
);

export default RankBadge;
