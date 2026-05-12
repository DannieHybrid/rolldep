export async function deployOPStack(name: string) {
  console.log("⚡ Deploying OP Stack chain:", name);

  await new Promise((r) => setTimeout(r, 1000));

  return {
    rpc: "http://localhost:8545",
  };
}
