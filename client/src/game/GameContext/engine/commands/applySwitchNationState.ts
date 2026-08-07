import { SwitchNationDeps } from "./SwitchNationDeps";

export function applySwitchNationState(nationName: string, color: string, fee: number, deps: SwitchNationDeps): void {
  deps.setWallet((w) => w - fee);
  deps.addToProtocol(fee);
  deps.setMyNation(nationName);
  deps.setMyNationColor(color);
  deps.myNationRef.current = nationName;
  deps.spawnCoCitizens(nationName, color);
  deps.setCitizenYields({});
}
