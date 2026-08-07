import React from "react";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import TransferRow from "./TransferRow";

interface TransferSectionProps {
  heading: string;
  headingClassName: string;
  listClassName: string;
  wrapperClassName?: string;
  keyPrefix: string;
  transfers: FundFlowTransfer[];
  useCkb: boolean;
}

/** Shared by FundFlowPanel and FundFlowConfirmModal — filters were already applied by the caller; this only renders. */
const TransferSection: React.FC<TransferSectionProps> = ({ heading, headingClassName, listClassName, wrapperClassName, keyPrefix, transfers, useCkb }) => {
  if (transfers.length === 0) return null;
  return (
    <div className={wrapperClassName}>
      <div className={headingClassName}>{heading}</div>
      <div className={listClassName}>{transfers.map((t, i) => <TransferRow key={`${keyPrefix}-${i}`} transfer={t} useCkb={useCkb} />)}</div>
    </div>
  );
};

export default TransferSection;
