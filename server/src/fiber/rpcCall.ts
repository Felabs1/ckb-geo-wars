interface JsonRpcResponse<T> {
  result?: T;
  error?: { message: string };
}

/** One JSON-RPC round trip against a Fiber node (or the relay proxying one). */
export async function rpcCall<T>(url: string, method: string, params: unknown[]): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: Date.now(), jsonrpc: "2.0", method, params }),
  });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  const data = (await res.json()) as JsonRpcResponse<T>;
  if (data.error) throw new Error(`${method}: ${data.error.message}`);
  if (data.result === undefined) throw new Error(`${method}: empty result`);
  return data.result;
}
