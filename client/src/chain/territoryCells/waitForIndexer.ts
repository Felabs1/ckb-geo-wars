import { sleep } from "./sleep";

export async function waitForIndexer(ms = 5000): Promise<void> {
  await sleep(ms);
}
