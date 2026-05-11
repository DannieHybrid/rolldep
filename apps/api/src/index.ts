import Fastify from "fastify";
import { deploymentQueue } from "./queue";
import { db } from "./db";
import { randomUUID } from "crypto";

const app = Fastify();

app.get("/health", async () => {
  return { status: "ok" };
});

app.post("/deploy", async () => {
  const id = randomUUID();

  db.prepare(
    `
    INSERT INTO rollups (id, name, type, status, rpc, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `
  ).run(
    id,
    "test-rollup",
    "OP_STACK",
    "queued",
    null,
    new Date().toISOString()
  );

  await deploymentQueue.add("deploy-rollup", {
    id,
    name: "test-rollup",
    type: "OP_STACK",
  });

  return {
    rollupId: id,
    status: "queued",
  };
});

app.get("/rollup/:id", async (req: any) => {
  const rollup = db
    .prepare("SELECT * FROM rollups WHERE id = ?")
    .get(req.params.id);

  return rollup;
});

app.get("/rollups", async () => {
  const all = db.prepare("SELECT * FROM rollups").all();
  return all;
});

app.listen({ port: 3000 }).then(() => {
  console.log("API running on 3000");
});
