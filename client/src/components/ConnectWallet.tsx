/* eslint-disable*/
import React, { useEffect, useState } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { truncateAddress } from "../utils/stringUtils";

const ConnectWallet: React.FC = () => {
    const { open, wallet } = ccc.useCcc();
    const [balance, setBalance] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const signer = ccc.useSigner();

    useEffect(() => {
        if (!signer) {
            return;
          }
      
          (async () => {
            const addr = await signer.getRecommendedAddress();
            setAddress(addr);
          })();

          (async () => {
            const capacity = await signer.getBalance();
            setBalance(ccc.fixedPointToString(capacity));
          })();

        return () => {
            
        };
    }, [signer]);

    const renderConnectWalletBtn = () => {
        return (
            <button
                type="button"
                className="cursor-pointer rounded-lg border border-emerald-500/50 transition-colors flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white gap-2 text-sm font-bold h-10 px-4 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                onClick={open}
            >
                Connect JoyID
            </button>
        );
    };

    const renderConnectedWalletInfo = () => {
        return (
            <button
                type="button"
                className="cursor-pointer rounded-lg border border-slate-600 transition-colors flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-white gap-2 text-sm h-10 px-4"
                onClick={open}
            >
                <div className="rounded-full">
                    {wallet && (
                        <img src={wallet.icon} alt="avatar" className="w-6 h-6" />
                    )}
                </div>
                <div className="text-left">
                    <div className="text-sm font-semibold font-mono">
                        {balance} CKB
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                        {truncateAddress(address, 10, 6)}
                    </div>
                </div>
            </button>
        );
    };

    return (
        <div className="flex">
            {wallet ? renderConnectedWalletInfo() : renderConnectWalletBtn()}
        </div>
    );
};

export default ConnectWallet;