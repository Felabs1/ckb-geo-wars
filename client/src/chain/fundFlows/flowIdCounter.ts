let flowIdCounter = 0;

export function nextFundFlowId(): string {
  flowIdCounter += 1;
  return `flow-${Date.now()}-${flowIdCounter}`;
}
