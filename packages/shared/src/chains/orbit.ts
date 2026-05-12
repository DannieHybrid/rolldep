export async function deployOrbit(name: string) {
  console.log("🌀 Deploying Orbit chain:", name);

  await new Promise((r) => setTimeout(r, 1000));

  return {
    rpc: "http://localhost:9545",
  };
}
